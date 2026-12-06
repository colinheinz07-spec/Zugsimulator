'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process'),R=require('../engine.js');
const folders=process.argv.slice(2);if(folders.length!==2)throw Error('Usage: node tools/build-timetable.js <fernverkehr-dir> <regionalverkehr-dir>');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'rail-data-')),days={};try{
for(let d=6;d<=12;d++){const date='2026-12-'+String(d).padStart(2,'0'),trips=[];for(let i=0;i<folders.length;i++){const out=path.join(temp,i+'.json');execFileSync(process.execPath,[path.join(__dirname,'gtfs-convert.js'),folders[i],date,out],{stdio:'inherit',maxBuffer:1024*1024});const part=JSON.parse(fs.readFileSync(out,'utf8'));trips.push(...part.trips);}
const unique=[...new Map(trips.map(t=>[JSON.stringify([t.type,t.name,t.start,t.path,t.times]),t])).values()].sort((a,b)=>a.start-b.start);
const day={date,source:'gtfs.de / DELFI e.V., CC BY 4.0; gefiltert und interpoliert für Modellnetz',trips:unique};R.validateImport(day);if(unique.length<20)throw Error('Unzureichende Abdeckung: '+date);days[date]=day;console.log(date+': '+unique.length+' Fahrten');}
const payload={source:'https://www.gtfs.de/de/feeds/',license:'CC BY 4.0',days};fs.mkdirSync('data',{recursive:true});fs.writeFileSync('data/timetable.js','/* gtfs.de / DELFI e.V. CC BY 4.0; filtered and interpolated. */\nwindow.RAIL_TIMETABLES='+JSON.stringify(payload)+';\n');
}finally{fs.rmSync(temp,{recursive:true,force:true});}
