'use strict';
// Public passenger-facing platform codes only; no yard, signal or non-public track data.
const fs=require('node:fs'),path=require('node:path'),readline=require('node:readline'),{csv,station}=require('./gtfs-convert.js');
const R=require('../engine.js'),result={};
async function each(dir,file,fn){let header;for await(const line of readline.createInterface({input:fs.createReadStream(path.join(dir,file)),crlfDelay:Infinity})){if(!header){header=csv(line.replace(/^\uFEFF/,''));continue;}if(line){const a=csv(line);fn(Object.fromEntries(header.map((k,i)=>[k,a[i]??''])));}}}
function platform(r){const value=(r.platform_code||r.stop_name?.match(/\bGleis\s+(\d+[a-z]?)\s*$/i)?.[1]||'').trim();return /^\d{1,3}[a-z]?$/i.test(value)?value.toUpperCase():null;}
function add(id,label){const s=result[id]??={platforms:{}};return s.platforms[label]??={label,directions:{}};}
async function scan(dir){const stops=new Map(),parents=new Map(),known=new Map(),railRoutes=new Set(),railTrips=new Set(),last=new Map();
await each(dir,'stops.txt',r=>{parents.set(r.stop_id,r.parent_station);const name=r.stop_name||'';if(/Messe[ /-]*Deutz|Flughafen.*Regional|Hbf.*\(tief\)/i.test(name))return;const id=station(name.replace(/\s+Gleis\s+\d+[a-z]?\s*$/i,''));if(id)known.set(r.stop_id,id);const p=platform(r);if(p)stops.set(r.stop_id,p);});
await each(dir,'routes.txt',r=>{const n=Number(r.route_type);if(n===2||(n>=100&&n<=117))railRoutes.add(r.route_id);});
await each(dir,'trips.txt',r=>{if(railRoutes.has(r.route_id))railTrips.add(r.trip_id);});
await each(dir,'stop_times.txt',r=>{if(!railTrips.has(r.trip_id))return;const id=known.get(r.stop_id)||known.get(parents.get(r.stop_id)),p=stops.get(r.stop_id),previous=last.get(r.trip_id),seq=Number(r.stop_sequence);
if(id&&p)add(id,p);
if(previous&&seq>previous.seq&&id&&previous.id&&id!==previous.id&&previous.p){const d=add(previous.id,previous.p).directions;d[id]=(d[id]||0)+1;}
last.set(r.trip_id,{id,p,seq});});}
(async()=>{for(const dir of process.argv.slice(2))await scan(dir);const stations={};for(const [id,s] of Object.entries(result)){const platforms=Object.values(s.platforms).sort((a,b)=>a.label.localeCompare(b.label,'de',{numeric:true}));if(platforms.length)stations[id]={coverage:'observed-partial',platforms};}if(!Object.keys(stations).length)throw Error('Keine öffentlich gekennzeichneten Bahnsteiggleise im Feed; bestehende Datei bleibt erhalten');// A partial feed is not authoritative for deletion. Preserve existing documented labels.
const previousText=fs.readFileSync('data/platforms.js','utf8');const previous=JSON.parse(previousText.slice(previousText.indexOf('window.RAIL_PLATFORMS=')+'window.RAIL_PLATFORMS='.length).trim().replace(/;$/,''));
for(const [id,prior] of Object.entries(previous.stations||{})){const fresh=stations[id];if(!fresh){stations[id]=prior;continue;}const merged=new Map(prior.platforms.map(p=>[p.label,p]));for(const p of fresh.platforms){const old=merged.get(p.label);merged.set(p.label,old?{...old,directions:{...old.directions,...p.directions}}:p);}stations[id]={...prior,platforms:[...merged.values()].sort((a,b)=>a.label.localeCompare(b.label,'de',{numeric:true})),coverage:prior.coverage||'observed-partial'};}
const payload={source:'gtfs.de / DELFI e.V.',license:'CC BY 4.0',method:'Observed passenger platform codes and following published stop, not infrastructure routing',stations};fs.writeFileSync('data/platforms.js','/* Public passenger platform observations from GTFS, CC BY 4.0 */\nwindow.RAIL_PLATFORMS='+JSON.stringify(payload)+';\n');console.log(Object.keys(stations).length+' of '+Object.keys(R.stations).length+' model stations with observed platform codes');})().catch(e=>{console.error(e);process.exitCode=1;});
