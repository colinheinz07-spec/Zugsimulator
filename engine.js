/* Zug Simulator 0.1 – fictional timetable and abstract operational model. */
(function(root){
'use strict';
const stations={K:'Köln Hbf',S:'Siegburg/Bonn',M:'Montabaur',L:'Limburg Süd',A:'Frankfurt Flughafen',F:'Frankfurt Hbf',BR:'Brühl',B:'Bonn Hbf',BG:'Bonn-Bad Godesberg',R:'Remagen',SI:'Sinzig',AN:'Andernach',KO:'Koblenz Hbf',BO:'Boppard Hbf',GO:'St. Goar',OW:'Oberwesel',BA:'Bacharach',BI:'Bingen Hbf',I:'Ingelheim',MA:'Mainz Hbf',RU:'Rüsselsheim'};
const fast=['K','S','M','L','A','F'],rhine=['K','BR','B','BG','R','SI','AN','KO','BO','GO','OW','BA','BI','I','MA','RU','A','F'];
const key=(a,b)=>[a,b].sort().join(':');
const segments={};
function corridor(path,minutes,type){path.slice(1).forEach((b,i)=>{const a=path[i],id=key(a,b);if(!segments[id])segments[id]={id,a,b,minutes:minutes[i],type};});}
corridor(fast,[15,16,10,19,12],'Schnellfahrstrecke');corridor(rhine,[10,9,7,10,5,12,12,12,14,6,6,11,9,11,13,11,12],'Rheinkorridor');
const reasons=['Technische Störung am Zug','Türstörung am Zug','Verspätete Bereitstellung des Zuges','Verspätung aus vorheriger Fahrt','Vorfahrt eines anderen Zuges','Verspätung eines vorausfahrenden Zuges','Reparatur an der Strecke','Reparatur an der Weiche','Reparatur an der Oberleitung','Signalstörung','Reparatur am Signal','Defekte Weiche','Stellwerksstörung','Bauarbeiten','Witterungsbedingte Beeinträchtigung','Unwetter','Umgestürzter Baum','Polizeieinsatz','Behördliche Maßnahme','Notarzteinsatz','Personen im Gleisbereich','Personenunfall','Vandalismus','Defekter Bahnübergang','Unfall am Bahnübergang','Beschädigte Brücke','Streckenüberlastung','Hohes Fahrgastaufkommen','Verlängerte Ein- und Ausstiegszeiten','Warten auf Anschlusszug','Erkranktes Personal','Verspätetes Personal','Oberleitungsstörung','Störung der Stromversorgung'];
function makePlan(path,stops,type,start){let t=start;return path.map((id,i)=>{if(i)t+=travel(path[i-1],id,type);const arr=t;const stop=stops.includes(id)||i===0||i===path.length-1;t+=i>0&&i<path.length-1&&stop?(type==='ICE'?2:1):0;return {id,arr,dep:t,stop};});}
function travel(a,b,type){let s=segments[key(a,b)];if(!s)throw Error('Keine Verbindung');return Math.max(2,Math.ceil(s.minutes*(s.type==='Schnellfahrstrecke'?1:(['ICE','IC','EC','NJ','FLX'].includes(type)?0.85:type==='RE'?0.95:1.05))));}
const templates=[];
function service(type,line,path,stops,first,last,every,offset=0){for(let d=0;d<2;d++){for(let t=first+d*offset;t<=last;t+=every){const p=d?[...path].reverse():[...path];templates.push({type,line,path:p,stops:[...stops],start:t});}}}
service('ICE','ICE',fast,['K','A','F'],325,1380,60,14);
service('ICE','ICE',fast,fast,355,1350,60,8);
service('IC','IC',rhine,['K','B','KO','MA','F'],345,1260,120,23);
service('RE','RE 5',rhine.slice(0,8),['K','BR','B','BG','R','SI','AN','KO'],300,1380,60,25);
service('RB','RB 26',rhine.slice(0,15),rhine.slice(0,15),315,1395,60,18);
service('RE','RE 2',rhine.slice(7),['KO','BO','BI','I','MA','A','F'],310,1350,120,35);
service('S','S 8',rhine.slice(14),rhine.slice(14),290,1410,30,12);
service('NJ','NJ Demo',rhine,['K','B','KO','MA','F'],15,15,1440,0);
service('NJ','NJ Demo',rhine,['K','B','KO','MA','F'],1385,1385,1440,0);
const fmt=t=>{if(!Number.isFinite(t))return '–';const n=((Math.floor(t)%1440)+1440)%1440;return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')+(t>=1440?' +'+Math.floor(t/1440)+'T':'');};
class Engine{
 constructor(custom=null){this.time=-241;this.trains=[];this.events=[];this.log=[];this.lastEntry={};this.spawned=new Set();this.templates=custom||templates;while(this.time<360)this.step();this.log=[];}
 note(msg){this.log.unshift({time:this.time,msg});this.log=this.log.slice(0,100);}
 spawn(){const day=Math.floor(this.time/1440);for(let i=0;i<this.templates.length;i++){const p=this.templates[i];const start=day*1440+p.start;const id='D'+day+'-'+i;if(start!==this.time||this.spawned.has(id))continue;this.spawned.add(id);const plan=makePlan(p.path,p.stops,p.type,start);this.trains.push({id,name:p.line+' '+String(1000+i),type:p.type,plan,original:plan.map(x=>({...x})),idx:0,station:p.path[0],phase:'station',ready:start,arrival:start,delay:0,reason:'',causes:[],start,origin:p.path[0],destination:p.path.at(-1),rerouted:false});}}
 incident(id,reason,kind,duration){if(!segments[id]||!['closed','limited','slow'].includes(kind)||!Number.isFinite(duration)||duration<1)throw Error('Ungültige Störung');const ev={id:'E'+(this.events.length+1),segment:id,reason,kind,start:this.time,end:this.time+Math.round(duration)};this.events.push(ev);this.note('Störung: '+reason+' (simulierter Abschnitt)');return ev;}
 active(id){return this.events.filter(e=>e.segment===id&&e.start<=this.time&&e.end>this.time);}
 clear(id){const e=this.events.find(e=>e.id===id);if(e&&e.end>this.time){e.end=this.time;this.note('Störung aufgehoben: '+e.reason);}}
 cause(t,r){t.reason=r;if(!t.causes.includes(r))t.causes.push(r);}
 delay(t){if(t.phase==='finished'||t.phase==='cancelled')return;const p=t.plan[t.idx];if(t.phase==='moving')t.delay=Math.max(0,t.depart-p.dep);else t.delay=Math.max(0,t.arrival-p.arr,this.time-p.dep);}
 step(){this.time++;this.spawn();for(const e of this.events)if(e.end===this.time)this.note('Störung beendet: '+e.reason);
 for(const t of this.trains){if(t.phase!=='moving')continue;const a=this.active(t.seg);const factor=a.some(e=>e.kind==='slow')?0.55:1;t.progress=Math.min(1,t.progress+factor/t.runtime);if(factor<1)this.cause(t,a.find(e=>e.kind==='slow').reason);if(t.progress>=1-1e-8){t.idx++;t.station=t.plan[t.idx].id;t.arrival=this.time;t.seg=null;t.phase='station';const p=t.plan[t.idx];t.delay=Math.max(0,this.time-p.arr);if(t.idx===t.plan.length-1){t.phase='finished';t.finished=this.time;if(t.delay>=5)this.note(t.name+' angekommen: +'+t.delay+' min');continue;}t.ready=Math.max(p.dep,this.time+(p.stop?(t.type==='ICE'?2:1):0));}}
 const waiting=this.trains.filter(t=>t.phase==='station').sort((a,b)=>a.ready-b.ready||a.start-b.start||a.id.localeCompare(b.id));
 for(const t of waiting){if(t.ready>this.time){this.delay(t);continue;}const a=t.plan[t.idx].id,b=t.plan[t.idx+1]?.id;if(!b){t.phase='finished';t.finished=this.time;continue;}const id=key(a,b),ev=this.active(id),dir=a+'>'+b;const others=this.trains.filter(q=>q.phase==='moving'&&q.seg===id);const same=others.filter(q=>q.from===a);const limit=ev.some(e=>e.kind==='limited');const closed=ev.find(e=>e.kind==='closed');const gap=limit?5:3;
 if(closed){this.cause(t,closed.reason);this.delay(t);continue;}
 if((limit&&others.length>0)||same.length>=3||this.time-(this.lastEntry[dir]??-99999)<gap){this.cause(t,limit?(ev.find(e=>e.kind==='limited')?.reason||'Eingeschränkte Kapazität'):'Verspätung eines vorausfahrenden Zuges');this.delay(t);continue;}
 t.phase='moving';t.from=a;t.to=b;t.seg=id;t.progress=0;t.depart=this.time;t.runtime=travel(a,b,t.type);this.lastEntry[dir]=this.time;this.delay(t);}
 this.trains=this.trains.filter(t=>!['finished','cancelled'].includes(t.phase)||this.time-(t.finished??this.time)<240);}
 advance(n){for(let i=0;i<n;i++)this.step();}
 cancel(t){if(t.phase!=='station')return false;t.phase='cancelled';t.finished=this.time;this.note(t.name+' endet vorzeitig in '+stations[t.station]);return true;}
 reroute(t){if(t.phase!=='station'||t.rerouted||!['ICE','IC','EC','NJ','FLX'].includes(t.type))return false;const a=t.station,b=t.destination;if(!((a==='K'&&b==='F')||(a==='F'&&b==='K')))return false;const orig=t.plan.map(p=>p.id);const path=orig.includes('M')?rhine:fast;const p=a==='K'?[...path]:[...path].reverse();const next=makePlan(p,[a,b],t.type,Math.max(this.time,t.ready));const target=t.original.at(-1).arr;const natural=next.at(-1).arr;for(const x of next){x.arr+=target-natural;x.dep+=target-natural;}t.skipped=t.original.filter(x=>x.stop&&!p.includes(x.id)).map(x=>x.id);t.plan=next;t.idx=0;t.ready=Math.max(t.ready,this.time);t.rerouted=true;this.cause(t,'Umleitung des Zuges');this.note(t.name+' wird auf den anderen Modellkorridor umgeleitet');return true;}
 get activeTrains(){return this.trains.filter(t=>t.phase==='moving'||t.phase==='station');}
}
const api={Engine,stations,segments,fast,rhine,reasons,templates,fmt,key,makePlan};if(typeof module!=='undefined')module.exports=api;else root.Rail=api;
})(globalThis);