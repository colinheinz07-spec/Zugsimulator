/* Build geographic display data from the same public GTFS feeds as the timetable.
 * No operational track or signal data. Coordinates are public passenger stops.
 */
'use strict';
const fs=require('node:fs'),path=require('node:path'),readline=require('node:readline'),R=require('../engine.js'),{csv,station}=require('./gtfs-convert.js');
async function each(dir,file,fn){const p=path.join(dir,file);if(!fs.existsSync(p))return false;let head;for await(const line of readline.createInterface({input:fs.createReadStream(p),crlfDelay:Infinity})){if(!head){head=csv(line.replace(/^\uFEFF/,''));continue;}if(!line)continue;const a=csv(line);fn(Object.fromEntries(head.map((k,i)=>[k,a[i]??''])));}return true;}
const norm=s=>String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]/g,'');
const close=(a,b)=>Math.hypot((a[0]-b[0])*111.2,(a[1]-b[1])*111.2*Math.cos((a[0]+b[0])*Math.PI/360));
async function build(dirs,out){const all=new Map();for(const dir of dirs){await each(dir,'stops.txt',r=>{const id=station(r.stop_name),lat=Number(r.stop_lat),lon=Number(r.stop_lon);if(!id||!r.stop_lat||!r.stop_lon||!Number.isFinite(lat)||!Number.isFinite(lon)||lat<47||lat>52||lon<5||lon>10)return;const exact=norm(r.stop_name)===norm(R.stations[id]),main=r.location_type==='1',rail=r.stop_id;const score=(exact?5:0)+(main?2:0);if(!all.has(id))all.set(id,[]);all.get(id).push({point:[lat,lon],score,name:r.stop_name});});}
const stations={},matches={};for(const [id,list] of all){list.sort((a,b)=>b.score-a.score);const best=list[0];const group=list.filter(x=>x.score===best.score&&close(x.point,best.point)<0.6);const n=group.length;stations[id]=[0,1].map(i=>Number((group.reduce((s,x)=>s+x.point[i],0)/n).toFixed(5)));matches[id]=best.name;}
if(Object.keys(stations).length<80||!['K','KO','TR','SB','MH','F','WB'].every(x=>stations[x]))throw Error('Insufficient coordinate coverage: '+Object.keys(stations).length);
const data={source:'gtfs.de / DELFI e.V., CC BY 4.0',stations,matches};fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,'/* Public passenger station coordinates from GTFS; display geometry only. */\nwindow.RAIL_GEO='+JSON.stringify(data)+';\n');console.log(JSON.stringify({stations:Object.keys(stations).length,missing:Object.keys(R.stations).filter(id=>!stations[id])}));}
if(require.main===module)build(process.argv.slice(2,-1),process.argv.at(-1)).catch(e=>{console.error(e.message);process.exitCode=1;});
