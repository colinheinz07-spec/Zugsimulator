/* Geographic passenger simulation map. Reuses the Stau-Simulator Web Mercator
 * projection and visible OSM tile approach, adapted for passenger train markers.
 * Source: colinheinz07-spec/Stau-Simulator-Deutschland/web/legacy-canvas.js.
 * Display links are simplified, not surveyed railway infrastructure.
 */
(function(root){
'use strict';
const RAD=Math.PI/180,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const merc=point=>{const lat=clamp(point[0],-85,85)*RAD;return [(point[1]+180)*256/360,(1-Math.log(Math.tan(Math.PI/4+lat/2))/Math.PI)*128];};
const inverse=p=>[Math.atan(Math.sinh(Math.PI*(1-2*p[1]/256)))/RAD,p[0]/256*360-180];
const GERMANY=[[47.1,5.65],[55.15,15.35]];
const fallback={K:[50.943,6.958],S:[50.793,7.203],M:[50.444,7.825],L:[50.372,8.096],A:[50.052,8.571],F:[50.107,8.663],B:[50.732,7.097],BG:[50.684,7.158],R:[50.579,7.231],AN:[50.432,7.406],KO:[50.350,7.588],BO:[50.230,7.590],GO:[50.151,7.711],OW:[50.104,7.731],BA:[50.057,7.768],BI:[49.967,7.884],I:[49.976,8.055],MA:[50.002,8.259],RU:[49.994,8.413],CO:[50.152,7.167],BU:[50.056,7.133],WT:[49.962,6.914],SW:[49.823,6.736],QU:[49.824,6.67],TH:[49.797,6.69],TR:[49.756,6.652],KH:[49.708,6.593],IG:[49.710,6.554],WB:[49.713,6.498],TW:[49.751,6.626],SG:[49.609,6.556],MR:[49.442,6.637],SL:[49.326,6.750],SB:[49.241,6.990],HO:[49.329,7.337],KLH:[49.436,7.769],NW:[49.350,8.139],LU:[49.477,8.437],MH:[49.479,8.469],WO:[49.634,8.356],FT:[49.535,8.350]};
function coordinates(R,geo){const measured=geo?.stations||{},points={},known=new Set();for(const id of Object.keys(R.stations)){const p=measured[id];if(Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)){points[id]=p;known.add(id);}else if(fallback[id])points[id]=fallback[id];}
for(const path of [R.fast,R.rhine,R.mosel,R.saar,R.pfalz,R.lux,R.west,R.southRhine]){let prev=-1;for(let i=0;i<path.length;i++){if(!points[path[i]])continue;if(prev>=0){const a=points[path[prev]],b=points[path[i]];for(let j=prev+1;j<i;j++){const v=(j-prev)/(i-prev);points[path[j]]=[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v];}}prev=i;}}
return {points,known};}
function fit(bounds,w,h,pad=30){const a=merc(bounds[0]),b=merc(bounds[1]);return {center:[(a[0]+b[0])/2,(a[1]+b[1])/2],scale:Math.min((w-pad*2)/Math.max(.001,Math.abs(a[0]-b[0])),(h-pad*2)/Math.max(.001,Math.abs(a[1]-b[1])))};}
function create(canvas,R,callbacks={},geo=root.RAIL_GEO){
const ctx=canvas.getContext('2d');const {points,known}=coordinates(R,geo);const world={};for(const [id,p] of Object.entries(points))world[id]=merc(p);
const segments=Object.values(R.segments).filter(s=>world[s.a]&&world[s.b]);
let width=0,height=0,ratio=1,center=[0,0],scale=1,snapshot=null,frame=0,initialized=false,hit=[],mode='germany',dragged=false,gesture=null;
const tiles=new Map(),pointers=new Map(),major=new Set(['K','B','KO','F','MA','TR','SB','MH','WB','M','L','S','A','CO','WT','BU','SG','KLH','NW','WO','BI','HO','SL','MR','TW']);
const color=t=>R.delayColor(t.delay);
let showModel=false;
const project=p=>[width/2+(p[0]-center[0])*scale,height/2+(p[1]-center[1])*scale];
const unproject=(x,y)=>[center[0]+(x-width/2)/scale,center[1]+(y-height/2)/scale];
function setView(which){mode=which;let bounds=GERMANY;if(which==='network'){const vals=Object.values(points);bounds=[[Math.min(...vals.map(p=>p[0])),Math.min(...vals.map(p=>p[1]))],[Math.max(...vals.map(p=>p[0])),Math.max(...vals.map(p=>p[1]))]];}const v=fit(bounds,width,height,36);center=v.center;scale=clamp(v.scale,16,2**17);requestDraw();}
function resize(){const rect=canvas.getBoundingClientRect();const w=Math.max(1,rect.width),h=Math.max(1,rect.height),d=Math.min(root.devicePixelRatio||1,2);if(width===w&&height===h&&ratio===d&&initialized)return;width=w;height=h;ratio=d;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);if(!initialized){initialized=true;setView(mode);}requestDraw();}
function requestDraw(){if(!frame)frame=root.requestAnimationFrame(()=>{frame=0;draw();});}
function tileImage(z,x,y,layer='base'){const n=2**z;if(y<0||y>=n)return null;x=((x%n)+n)%n;const path=z+'/'+x+'/'+y,key=layer+'/'+path;if(tiles.has(key)){const t=tiles.get(key);tiles.delete(key);tiles.set(key,t);return t;}while(tiles.size>=160){const k=tiles.keys().next().value,item=tiles.get(k);item.image.onload=item.image.onerror=null;tiles.delete(k);}const image=new Image(),t={image,ready:false};tiles.set(key,t);image.onload=()=>{if(tiles.get(key)===t){t.ready=true;requestDraw();}};image.onerror=()=>{t.error=true;};image.src=(layer==='rail'?'https://tiles.openrailwaymap.org/standard/':'https://tile.openstreetmap.org/')+path+'.png';return t;}
function drawTiles(layer='base'){const z=clamp(Math.round(Math.log2(scale)),2,layer==='rail'?12:17),tw=256/2**z,sz=tw*scale,x0=Math.floor((center[0]-width/(2*scale))/tw),x1=Math.floor((center[0]+width/(2*scale))/tw),y0=Math.floor((center[1]-height/(2*scale))/tw),y1=Math.floor((center[1]+height/(2*scale))/tw);let ready=0;for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const t=tileImage(z,x,y,layer);if(!t?.ready)continue;const [px,py]=project([x*tw,y*tw]);ctx.drawImage(t.image,Math.floor(px),Math.floor(py),Math.ceil(sz)+1,Math.ceil(sz)+1);ready++;}return ready;}
function strokeLine(a,b,c,w,dash=[]){ctx.beginPath();ctx.setLineDash(dash);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();ctx.setLineDash([]);}
function textLabel(str,x,y,fill='#142332',size=11){ctx.font='600 '+size+'px system-ui,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='rgba(255,255,255,.94)';ctx.strokeText(str,x,y);ctx.fillStyle=fill;ctx.fillText(str,x,y);}
function draw(){if(!initialized)return;ctx.setTransform(ratio,0,0,ratio,0,0);ctx.fillStyle='#e8eee8';ctx.fillRect(0,0,width,height);const n=drawTiles(),railReady=drawTiles('rail');hit=[];const sim=snapshot?.sim,selected=snapshot?.selected;
for(const s of segments){const a=project(world[s.a]),b=project(world[s.b]);const ev=sim?.active(s.id)||[];const c=ev.some(e=>e.kind==='closed')?'#c83245':ev.length?'#d88120':s.type==='Schnellfahrstrecke'?'#225ed0':'#355671';if(showModel||!railReady){strokeLine(a,b,'rgba(255,255,255,.65)',4.5);strokeLine(a,b,c,ev.length?3.5:2,[2,6]);hit.push({kind:'segment',id:s.id,a,b});}}
const zoom=Math.log2(scale);for(const [id,p] of Object.entries(world)){const [x,y]=project(p);if(x<-30||y<-20||x>width+30||y>height+20)continue;const big=major.has(id);if(!big&&zoom<9)continue;ctx.beginPath();ctx.arc(x,y,big?3.5:2.5,0,2*Math.PI);ctx.fillStyle=known.has(id)?'#fff':'#fff1c8';ctx.fill();ctx.strokeStyle='#314a65';ctx.lineWidth=1.3;ctx.stroke();if((big&&zoom>=6)||zoom>=11)textLabel(R.stations[id],x+6,y-5,'#24394d',big?10:9);hit.push({kind:'station',id,x,y});}
const visible=[...(sim?.activeTrains||[])].sort((a,b)=>(a.id===selected?1:0)-(b.id===selected?1:0)||a.delay-b.delay);for(const t of visible){let p;if(t.phase==='moving'&&world[t.from]&&world[t.to]){const a=world[t.from],b=world[t.to],v=clamp(t.progress,0,1);p=[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v];}else p=world[t.station];if(!p)continue;const [x,y]=project(p);if(x<-20||y<-20||x>width+20||y>height+20)continue;const r=t.id===selected?8:t.coupledPartner?6.5:5.5;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=color(t);ctx.fill();ctx.strokeStyle='#152238';ctx.lineWidth=t.id===selected?3:2;ctx.stroke();ctx.beginPath();ctx.arc(x,y,r+1.5,0,2*Math.PI);ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();if(t.id===selected)textLabel((t.coupledPartner?'RE1 + RE11':t.name)+(t.delay?' +'+t.delay:''),x+10,y-9,'#182c43',12);hit.push({kind:'train',id:t.id,x,y});}
if(!railReady){ctx.fillStyle='#36495c';ctx.font='12px system-ui';ctx.fillText('Schienenkarte lädt / nicht verfügbar · gepunktetes Modellnetz',10,20);}
}
function zoomAt(x,y,v){const anchor=unproject(x,y);scale=clamp(scale*v,16,2**17);center=[anchor[0]-(x-width/2)/scale,anchor[1]-(y-height/2)/scale];requestDraw();}
function xy(e){const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];}
function pick(x,y){const nearest=kind=>[...hit].reverse().filter(h=>h.kind===kind).map(h=>({h,d:Math.hypot(x-h.x,y-h.y)})).filter(a=>a.d<=12).sort((a,b)=>a.d-b.d)[0]?.h;const target=nearest('train')||nearest('station');if(target){callbacks[target.kind]?.(target.id);return;}let best=null,min=10;for(const h of hit){if(h.kind!=='segment')continue;const dx=h.b[0]-h.a[0],dy=h.b[1]-h.a[1],v=clamp(((x-h.a[0])*dx+(y-h.a[1])*dy)/Math.max(1,dx*dx+dy*dy),0,1),d=Math.hypot(x-h.a[0]-v*dx,y-h.a[1]-v*dy);if(d<min){min=d;best=h;}}if(best)callbacks.segment?.(best.id);}
canvas.addEventListener('wheel',e=>{e.preventDefault();zoomAt(...xy(e),Math.exp(clamp(-e.deltaY*.002,-.5,.5)));},{passive:false});
canvas.addEventListener('dblclick',e=>zoomAt(...xy(e),2));
canvas.addEventListener('pointerdown',e=>{const p=xy(e);if(!pointers.size)dragged=false;pointers.set(e.pointerId,p);try{canvas.setPointerCapture(e.pointerId);}catch(_){}if(pointers.size===2){const [a,b]=[...pointers.values()];const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];gesture={distance:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),scale,anchor:unproject(...m)};dragged=true;}});
canvas.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;const old=pointers.get(e.pointerId),p=xy(e);pointers.set(e.pointerId,p);if(pointers.size===2&&gesture){const [a,b]=[...pointers.values()],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];scale=clamp(gesture.scale*Math.hypot(a[0]-b[0],a[1]-b[1])/gesture.distance,16,2**17);center=[gesture.anchor[0]-(m[0]-width/2)/scale,gesture.anchor[1]-(m[1]-height/2)/scale];requestDraw();}else if(pointers.size===1){const dx=p[0]-old[0],dy=p[1]-old[1];if(Math.abs(dx)+Math.abs(dy)>2)dragged=true;center=[center[0]-dx/scale,center[1]-dy/scale];requestDraw();}});
function end(e){const p=xy(e),tap=pointers.size===1&&!dragged&&e.type==='pointerup';pointers.delete(e.pointerId);if(pointers.size<2)gesture=null;if(tap)pick(...p);}
canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
if(root.ResizeObserver)new root.ResizeObserver(resize).observe(canvas);else root.addEventListener('resize',resize);
resize();
return {render(sim,selected){snapshot={sim,selected};requestDraw();},setView,setModelVisible(v){showModel=!!v;requestDraw();},zoomBy(v){zoomAt(width/2,height/2,v);},stats:{known:known.size,total:Object.keys(R.stations).length,positioned:Object.keys(points).length,segments:segments.length}};
}
const api={merc,inverse,coordinates,fit,create};if(typeof module!=='undefined')module.exports=api;else root.RailGeoMap=api;
})(globalThis);
