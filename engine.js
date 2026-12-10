/* Zug Simulator 0.5 – fictional timetable and abstract operational model. */
(function(root){
'use strict';
const stations={K:'Köln Hbf',S:'Siegburg/Bonn',M:'Montabaur',L:'Limburg Süd',A:'Frankfurt Flughafen',F:'Frankfurt Hbf',BR:'Brühl',B:'Bonn Hbf',BG:'Bonn-Bad Godesberg',R:'Remagen',SI:'Sinzig',AN:'Andernach',KO:'Koblenz Hbf',BO:'Boppard Hbf',GO:'St. Goar',OW:'Oberwesel',BA:'Bacharach',BI:'Bingen Hbf',I:'Ingelheim',MA:'Mainz Hbf',RU:'Rüsselsheim'};
Object.assign(stations,{"KM":"Koblenz-Moselweiß","KG":"Koblenz-Güls","WI":"Winningen (Mosel)","KGD":"Kobern-Gondorf","LE":"Lehmen","KA":"Kattenes","LF":"Löf","HA":"Hatzenport","MK":"Moselkern","MU":"Müden (Mosel)","TK":"Treis-Karden","PO":"Pommern (Mosel)","KL":"Klotten","CO":"Cochem (Mosel)","EE":"Ediger-Eller","NE":"Neef","BU":"Bullay (DB)","BE":"Bengel","UZ":"Ürzig (DB)","WT":"Wittlich Hbf","ST":"Salmtal","SE":"Sehlem (Kr Wittlich)","HE":"Hetzerath","FO":"Föhren","SW":"Schweich (DB)","QU":"Quint","TH":"Trier Hafenstraße","PF":"Pfalzel","TR":"Trier Hbf","TS":"Trier Süd","KH":"Karthaus","KZ":"Konz","KZ2":"Kanzem","WS":"Wiltingen (Saar)","SO":"Schoden-Ockfen","SG":"Saarburg (Bz Trier)","SR":"Serrig","TA":"Taben","SH":"Saarhölzbach","ME":"Mettlach","BS":"Besseringen","MZ":"Merzig (Saar) Stadtmitte","MR":"Merzig (Saar)","FR":"Fremersdorf","BK":"Beckingen (Saar)","DI":"Dillingen (Saar)","SL":"Saarlouis Hbf","ES":"Ensdorf (Saar)","BSR":"Bous (Saar)","VK":"Völklingen","LT":"Luisenthal (Saar)","BM":"Saarbrücken-Burbach Mitte","BB":"Saarbrücken-Burbach","SB":"Saarbrücken Hbf","SBO":"Saarbrücken Ost","SF":"Schafbrücke","SD":"Scheidt (Saar)","RT":"Rentrisch","IGB":"St. Ingbert","RO":"Rohrbach (Saar)","KW":"Kirkel","HO":"Homburg (Saar) Hbf","BC":"Bruchmühlbach-Miesau","HT":"Hauptstuhl","LS":"Landstuhl","KS":"Kindsbach","EL":"Einsiedlerhof","VG":"Vogelweh","KLH":"Kaiserslautern Hbf","HF":"Hochspeyer","FW":"Frankenstein (Pfalz)","WW":"Weidenthal","NB":"Neidenfels","LB":"Lambrecht (Pfalz)","NW":"Neustadt (Weinstr) Hbf","NWB":"Neustadt-Böbig","HB":"Haßloch (Pfalz)","BIH":"Böhl-Iggelheim","SIF":"Schifferstadt","LUR":"Ludwigshafen-Rheingönheim","LUM":"Ludwigshafen-Mundenheim","LU":"Ludwigshafen (Rhein) Hbf","LUMI":"Ludwigshafen (Rhein) Mitte","MH":"Mannheim Hbf","KC":"Kreuz Konz","IG":"Igel","WB":"Wasserbillig","SC":"Sandweiler-Contern","LX":"Luxembourg","EO":"Ehrang Ort","TP":"Trier Pallien","TW":"Trier West","TE":"Trier-Euren","TZ":"Trier-Zewen","MRT":"Mainz Römisches Theater","ML":"Mainz-Laubenheim","BD":"Bodenheim","NA":"Nackenheim","NI":"Nierstein","OP":"Oppenheim","DN":"Dienheim","GU":"Guntersblum","AL":"Alsheim","MT":"Mettenheim","OS":"Osthofen","WO":"Worms Hbf","BN":"Bobenheim","FT":"Frankenthal Hbf","FS":"Frankenthal Süd","LOG":"Ludwigshafen-Oggersheim"});
Object.assign(stations,{"KD":"Köln Messe/Deutz","KP":"Köln-Porz","KWN":"Porz-Wahn","KAF":"Köln/Bonn Flughafen","TF":"Troisdorf","FWH":"Friedrich-Wilhelms-Hütte","MEN":"Menden (Rheinl)","BBE":"Bonn-Beuel","BOK":"Bonn-Oberkassel","NDD":"Niederdollendorf","KSW":"Königswinter","RHD":"Rhöndorf","BH":"Bad Honnef (Rhein)","UNK":"Unkel","ERP":"Erpel (Rhein)","LIN":"Linz (Rhein)","LEU":"Leubsdorf (Rhein)","BHG":"Bad Hönningen","RBR":"Rheinbrohl","LED":"Leutesdorf (Rhein)","NEU":"Neuwied","ENG":"Engers","VAL":"Vallendar","EHR":"Koblenz-Ehrenbreitstein","HOR":"Koblenz-Horchheim (Modellabzweig)","URB":"Urmitz Rheinbrücke","KLT":"Koblenz-Lützel","KSM":"Koblenz Stadtmitte","NLA":"Niederlahnstein","OLA":"Oberlahnstein","BRA":"Braubach","OSP":"Osterspai","FIL":"Filsen","KBO":"Kamp-Bornhofen","KES":"Kestert","SGH":"St. Goarshausen","KAU":"Kaub","LHA":"Lorchhausen","LOR":"Lorch (Rhein)","ASS":"Assmannshausen","RUE":"Rüdesheim (Rhein)","GEI":"Geisenheim","OWI":"Oestrich-Winkel","HAT":"Hattenheim","ERB":"Erbach (Rheingau)","ELT":"Eltville","NWA":"Niederwalluf","WSC":"Wiesbaden-Schierstein","WBI":"Wiesbaden-Biebrich","WIE":"Wiesbaden Hbf","WOS":"Wiesbaden Ost","MKA":"Mainz-Kastel","FHO":"Frankfurt-Höchst"});
stations.MNO='Mainz Nord';
const fast=['K','S','M','L','A','F'],rhine=['K','BR','B','BG','R','SI','AN','KO','BO','GO','OW','BA','BI','I','MA','RU','A','F'];
const key=(a,b)=>[a,b].sort().join(':');
const segments={};
function corridor(path,minutes,type){path.slice(1).forEach((b,i)=>{const a=path[i],id=key(a,b);if(!segments[id])segments[id]={id,a,b,minutes:minutes[i],type};});}
corridor(fast,[15,16,10,19,12],'Schnellfahrstrecke');corridor(rhine,[10,9,7,10,5,12,12,12,14,6,6,11,9,11,13,11,12],'Rheinkorridor');
const mosel=["KO","KM","KG","WI","KGD","LE","KA","LF","HA","MK","MU","TK","PO","KL","CO","EE","NE","BU","BE","UZ","WT","ST","SE","HE","FO","SW","QU","EO","TH","PF","TR"];corridor(mosel,Array(mosel.length-1).fill(4),"Moselstrecke");
const saar=["TR","TS","KH","KZ","KZ2","WS","SO","SG","SR","TA","SH","ME","BS","MZ","MR","FR","BK","DI","SL","ES","BSR","VK","LT","BM","BB","SB"];corridor(saar,Array(saar.length-1).fill(4),"Saarstrecke");
const pfalz=["SB","SBO","SF","SD","RT","IGB","RO","KW","HO","BC","HT","LS","KS","EL","VG","KLH","HF","FW","WW","NB","LB","NW","NWB","HB","BIH","SIF","LUR","LUM","LU","LUMI","MH"];corridor(pfalz,Array(pfalz.length-1).fill(4),"Pfalzstrecke");
const lux=["KH","KC","IG","WB","SC","LX"];corridor(lux,[6,6,5,22,8],"Luxemburg-Korridor");
const west=["QU","EO","TH","TP","TW","TE","TZ","IG"];corridor(west,Array(west.length-1).fill(5),"Trierer Weststrecke");
const southRhine=["MA","MRT","ML","BD","NA","NI","OP","DN","GU","AL","MT","OS","WO","BN","FT","FS","LOG","LU","LUMI","MH"];corridor(southRhine,Array(southRhine.length-1).fill(4),"Rheinkorridor Süd");

const rightNorth='K KD KP KWN TF FWH MEN BBE BOK NDD KSW RHD BH UNK ERP LIN LEU BHG RBR LED NEU ENG VAL EHR HOR'.split(' ');
const rightAirport=['K','KD','KAF','TF',...rightNorth.slice(rightNorth.indexOf('TF')+1)];
const rightSouth='HOR NLA OLA BRA OSP FIL KBO KES SGH KAU LHA LOR ASS RUE GEI OWI HAT ERB ELT NWA WSC WBI WIE MKA FHO F'.split(' ');
const rightBridge=['NEU','URB','KLT','KSM','KO'],horchheimLink=['HOR','KO'],southBridge=['KO','HOR','NLA'],wiesbadenBypass=['WBI','WOS','MKA','FHO','F'];
corridor(rightNorth,[5,8,4,5,3,3,7,5,3,3,4,4,5,3,4,4,5,4,5,5,6,5,5,4],'Rechte Rheinstrecke Nord');
corridor(rightAirport.slice(0,4),[5,12,10],'Rechte Rheinstrecke Nord');
corridor(rightSouth,[3,3,4,5,3,3,5,6,8,4,3,5,5,4,4,4,3,4,4,4,4,5,8,15,10],'Rechte Rheinstrecke Süd');
corridor(rightBridge,[5,7,3,3],'Rheinquerung Urmitz');
corridor(horchheimLink,[6],'Rheinquerung Horchheim');
corridor(wiesbadenBypass,[3,6,15,10],'Rechte Rheinstrecke Süd');
const join=(...ps)=>ps.flatMap((p,i)=>i?p.slice(1):p);
const nMosel=join(rhine.slice(0,rhine.indexOf('KO')+1),mosel),koFrank=rhine.slice(rhine.indexOf('KO')),trLux=join(saar.slice(0,saar.indexOf('KH')+1),lux),moselWest=join(mosel.slice(0,mosel.indexOf('QU')+1),west,['IG','WB']),trSaar=join(saar,pfalz);
const originalRoutes=[fast,rhine,mosel,saar,pfalz,lux,west,southRhine,trSaar,trLux,moselWest,join(mosel,trSaar),join(nMosel,trSaar),join(nMosel,trLux),join(mosel,trLux),join(rhine.slice(0,rhine.indexOf('KO')+1),moselWest),join(rhine.slice(0,rhine.indexOf('MA')+1),southRhine),join(rhine.slice(rhine.indexOf('MA')).reverse(),southRhine),join(koFrank.slice().reverse(),mosel,trSaar),join(koFrank.slice().reverse(),mosel,trLux)];
const rightViaBridge=join(rightNorth.slice(0,rightNorth.indexOf('NEU')+1),rightBridge),rightViaHorchheim=join(rightNorth,horchheimLink),rightViaAirportBridge=join(rightAirport.slice(0,rightAirport.indexOf('NEU')+1),rightBridge),rightViaAirportHorchheim=join(rightAirport,horchheimLink);
const rb10Path=join(rightBridge,southBridge,rightSouth.slice(1)),rightThrough=join(rightNorth,rightSouth),rightThroughAirport=join(rightAirport,rightSouth),rightBypass=join(rightNorth,rightSouth.slice(0,rightSouth.indexOf('WBI')+1),wiesbadenBypass),re9Path=join(['KO','HOR'],rightSouth.slice(0,rightSouth.indexOf('WBI')+1),wiesbadenBypass);
const rightRoutes=[rightNorth,rightAirport,rightSouth,rightBridge,horchheimLink,southBridge,wiesbadenBypass,rightViaBridge,rightViaHorchheim,rightViaAirportBridge,rightViaAirportHorchheim,rb10Path,rightThrough,rightThroughAirport,rightBypass,re9Path,join(['KO','HOR'],rightSouth),join(rightViaBridge,mosel),join(rightViaHorchheim,mosel)];
// Passenger-route model, not an actual track or signalling plan.
const mainzWiesbaden=['WIE','WOS','MNO','MA','MRT','RU','A','F'];
corridor(['WIE','WOS','MNO','MA'],[4,4,4],'Mainz–Wiesbaden');
corridor(['MRT','RU'],[12],'Rheinkorridor');
const routes=[...originalRoutes,...rightRoutes,mainzWiesbaden,join(rhine.slice(0,rhine.indexOf('MA')+1),['MA','MNO','WOS','WIE'])];
const forcedClosureReasons=new Set(['Betriebseinstellung','Streckensperrung','Feuerwehreinsatz an der Strecke','Brand an der Strecke','Personen im Gleisbereich','Personenunfall','Notarzteinsatz auf der Strecke']);
const limitedOrClosedReasons=new Set(['Oberleitungsstörung','Reparatur an der Oberleitung','Reparatur an der Strecke','Reparatur an der Weiche']);
const canonicalReason=r=>/^(Notarzteinsatz (am Zug|an der Strecke|auf der Strecke)|Notfalleinsatz am Zug)$/i.test(String(r).trim())?'Notarzteinsatz auf der Strecke':r;
 const incidentKind=(reason,kind)=>forcedClosureReasons.has(canonicalReason(reason))?'closed':limitedOrClosedReasons.has(reason)&&kind==='slow'?'limited':kind;
const reasons=['Technische Störung am Zug','Türstörung am Zug','Verspätete Bereitstellung des Zuges','Verspätung aus vorheriger Fahrt','Verspätung eines vorausfahrenden Zuges','Technische Störung an einem anderen Zug','Reparatur an der Strecke','Reparatur an der Weiche','Reparatur an der Oberleitung','Signalstörung','Reparatur am Signal','Defekte Weiche','Stellwerksstörung','Bauarbeiten','Witterungsbedingte Beeinträchtigung','Unwetter','Umgestürzter Baum','Schneefall','Schneebruch','Vereiste Weiche','Polizeieinsatz','Behördliche Maßnahme','Betriebseinstellung','Streckensperrung','Feuerwehreinsatz an der Strecke','Brand an der Strecke','Personen im Gleisbereich','Personenunfall','Notarzteinsatz auf der Strecke','Vandalismus','Defekter Bahnübergang','Unfall am Bahnübergang','Beschädigte Brücke','Streckenüberlastung','Hohes Fahrgastaufkommen','Verlängerte Ein- und Ausstiegszeiten','Warten auf Anschlusszug','Erkranktes Personal','Verspätetes Personal','Oberleitungsstörung','Störung der Stromversorgung'];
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
service('S','S 8',mainzWiesbaden,mainzWiesbaden,290,1410,30,12);
service('NJ','NJ Demo',rhine,['K','B','KO','MA','F'],15,15,1440,0);
service('NJ','NJ Demo',rhine,['K','B','KO','MA','F'],1385,1385,1440,0);
// Explicitly fictional demonstration trains, never mixed with imported calendars.
const rightDemoTemplates=[];
function rightService(type,line,path,stops,first,last,every,offset=0){for(let d=0;d<2;d++)for(let t=first+d*offset;t<=last;t+=every)rightDemoTemplates.push({type,line,path:d?[...path].reverse():[...path],stops:[...stops],start:t});}
rightService('RE','RE 8',rightViaBridge,'K KD KP TF BBE KSW BH UNK LIN BHG NEU KSM KO'.split(' '),310,1370,60,22);
rightService('RB','RB 27',rightViaAirportHorchheim,rightViaAirportHorchheim.filter(x=>x!=='HOR'&&x!=='BOK'),335,1390,60,18);
rightService('RB','RB 10',rb10Path,rb10Path.filter(x=>!['HOR','URB','KLT'].includes(x)),300,1380,60,25);
rightService('RE','RE 19',join(['KO','HOR'],rightSouth),'KO NLA SGH RUE GEI ELT WIE MKA FHO F'.split(' '),360,1260,120,30);
const fmt=t=>{if(!Number.isFinite(t))return '–';const n=((Math.floor(t)%1440)+1440)%1440;return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')+(t>=1440?' +'+Math.floor(t/1440)+'T':'');};
const TURN=10;
function planFor(p,start){return p.times?p.times.map((x,i)=>({id:p.path[i],arr:start+x[0],dep:start+x[1],stop:p.stops.includes(p.path[i])})):makePlan(p.path,p.stops,p.type,start);}
function nameFor(p,i){return p.name||p.line+' '+(1000+i);}
// Display-only timetable supplement. German source records are retained unchanged on disk.
// Restore the public passenger service sequence when the old bundle clipped S8 at MRT.
function restoreMainzS8(p){
 if(p.line.replace(/\s/g,'')!=='S8'||!p.times||p.path.includes('MNO')||!p.path.includes('MRT')||!p.path.includes('RU'))return p;
 const forward=p.path[0]==='MRT'&&p.fullOrigin==='Wiesbaden Hbf',backward=p.path.at(-1)==='MRT'&&p.fullDestination==='Wiesbaden Hbf';
 if(!forward&&!backward)return p;
 const old=p.path,keep=old.map((id,i)=>({id,i})).filter(({id})=>id!=='MA'||p.stops.includes(id));
 if(keep.some(x=>x.id==='MA')||keep.length<2)return p;
 const prefix=['WIE','WOS','MNO','MA'],first=p.start,last=p.start+p.times.at(-1)[1];
 const duration=forward?first-p.fullStart:p.fullEnd-last;
 if(!Number.isInteger(duration)||duration<8||duration>60||forward&&p.fullStart<0)return p;
 const newStart=forward?p.fullStart:first;
 const times=keep.map(({i})=>p.times[i].map(v=>v+first-newStart));
 const added=prefix.map((id,i)=>{const a=Math.floor(duration*i/4);return [a,i===0?a:a+1];});
 if(!forward){for(let i=0;i<4;i++){const a=last-newStart+Math.floor(duration*(i+1)/4);added[i]=[a,i===3?a:a+1];}}
 const path=forward?[...prefix,...keep.map(x=>x.id)]:[...keep.map(x=>x.id),...prefix.slice().reverse()];
 const allTimes=forward?[...added,...times]:[...times,...added];
 const restored={...p,start:newStart,path,times:allTimes,stops:[...p.stops,...prefix],routeEstimated:true,mainzSupplement:true,unmodeledStart:forward?false:p.unmodeledStart,unmodeledEnd:backward?false:p.unmodeledEnd,extraStops:(p.extraStops||[]).map(x=>({...x,arr:x.arr+first-newStart,dep:x.dep+first-newStart}))};
 return restored;
}
function normalizeTrip(p){p=restoreMainzS8(p);let q=p.path.includes('EH')?{...p,path:p.path.map(x=>x==='EH'?'EO':x),stops:p.stops.map(x=>x==='EH'?'EO':x)}:p;
if(!q.times||!['RE11','RE1'].includes(q.line.replaceAll(' ','')))return q;
const n=q.path.length,from=q.path[0]==='IG',to=q.path[n-1]==='IG';if(!from&&!to)return q;
// Regular passenger stops from published CFL schedule; individual foreign times are model offsets, not imported GTFS.
if(from&&q.start<38)return q;
const p2={...q,sourceFullOrigin:q.fullOrigin,sourceFullDestination:q.fullDestination,routeEstimated:true,foreignSupplement:true};
if(to){const at=q.times[n-1][1];p2.path=[...q.path,'WB','SC','LX'];p2.stops=[...q.stops,'WB','SC','LX'];p2.times=[...q.times,[at+5,at+6],[at+27,at+28],[at+34,at+34]];p2.fullDestination='Luxembourg';p2.headsign='Luxembourg';p2.fullEnd=q.start+at+34;p2.unmodeledEnd=false;}
else{p2.start=q.start-38;p2.path=['LX','SC','WB',...q.path];p2.stops=['LX','SC','WB',...q.stops];p2.times=[[0,0],[9,10],[34,35],...q.times.map(([x,y])=>[x+38,y+38])];p2.extraStops=(q.extraStops||[]).map(x=>({...x,arr:x.arr+38,dep:x.dep+38}));p2.fullOrigin='Luxembourg';p2.fullStart=p2.start;p2.unmodeledStart=false;}
return p2;}
function validateImport(data){if(!data||!Array.isArray(data.trips)||!data.trips.length||data.trips.length>10000||!/^2026-\d\d-\d\d$/.test(data.date))throw Error('Fahrplandatei ungültig (2026)');for(const raw of data.trips){if(!raw||!Array.isArray(raw.path)||!Array.isArray(raw.stops)||typeof raw.line!=='string')throw Error('Ungültige Fahrt');const p=normalizeTrip(raw);if(!p||typeof p.line!=='string'||typeof p.name!=='string'||!['ICE','IC','EC','NJ','EN','RE','RB','S','FLX'].includes(p.type)||!Number.isInteger(p.start)||p.start<0||p.start>=2880||!Array.isArray(p.path)||p.path.length<2||new Set(p.path).size!==p.path.length||!Array.isArray(p.stops)||!p.stops.includes(p.path[0])||!p.stops.includes(p.path.at(-1))||p.stops.some(x=>!p.path.includes(x))||!Array.isArray(p.times)||p.times.length!==p.path.length)throw Error('Ungültige Fahrt');for(let i=0;i<p.path.length;i++){const x=p.times[i];if(!stations[p.path[i]]||!Array.isArray(x)||x.length!==2||!x.every(Number.isFinite)||!x.every(Number.isInteger)||x[0]<0||x[1]<x[0]||x[1]>2880||(!i&&x[0]!==0)||(i&&(!segments[key(p.path[i-1],p.path[i])]||x[0]<=p.times[i-1][1])))throw Error('Ungültiger Fahrtverlauf');}}return data.trips;}
function linkTrips(ts){const prev={},next={};const plans=ts.map(p=>planFor(p,p.start)),roles=ts.map(wingRole);const order=ts.map((p,i)=>i).sort((a,b)=>ts[a].start-ts[b].start);const norm=p=>p.line.replace(/\s/g,'').toUpperCase();for(const i of order){const p=ts[i],w=roles[i];if(p.times&&!p.block&&!['RE','RB','S'].includes(p.type))continue;const candidates=order.filter(j=>{const q=ts[j],v=roles[j],gap=p.start-plans[j].at(-1).arr;if(j===i||next[j]!==undefined||norm(q)!==norm(p)||q.type!==p.type||q.path.at(-1)!==p.path[0]||q.path[0]!==p.path.at(-1)||gap<TURN||gap>180)return false;return (w&&v&&w.role===v.role&&w.south!==v.south&&gap<=20)||!p.block||q.block===p.block;});candidates.sort((a,b)=>{const pa=ts[a],pb=ts[b],ga=p.start-plans[a].at(-1).arr,gb=p.start-plans[b].at(-1).arr;return ((p.block&&pb.block===p.block?1000:0)+(w&&gb===TURN?100:0)-gb)-((p.block&&pa.block===p.block?1000:0)+(w&&ga===TURN?100:0)-ga);});if(candidates.length){prev[i]=candidates[0];next[candidates[0]]=i;}}
 // Model-only stock assignment at common terminal: branch termini and line labels need not match.
 const arrivals=order.filter(i=>roles[i]&&!roles[i].south&&ts[i].path.at(-1)==='KO');
 const departures=order.filter(i=>roles[i]?.south&&ts[i].path[0]==='KO');
 for(const i of departures){const j=prev[i];if(j!==undefined){delete next[j];delete prev[i];}}
 for(const i of departures){const w=roles[i],c=arrivals.filter(j=>next[j]===undefined&&roles[j].role===w.role&&ts[i].start-plans[j].at(-1).arr>=TURN&&ts[i].start-plans[j].at(-1).arr<=180).sort((a,b)=>plans[b].at(-1).arr-plans[a].at(-1).arr);if(c.length){prev[i]=c[0];next[c[0]]=i;}}
 return {prev,next};}
/* Flügelzüge: Paarung ausschließlich nach übereinstimmendem Sollfahrplan. */
function wingRole(p){
 const line=p.line.replace(/\s/g,'');if(!['RE1','RE11'].includes(line))return null;
 const i=p.path.indexOf('TR'),k=p.path.indexOf('KO');if(i<0||k<0)return null;
 const south=k<i,branch=south?p.path.slice(i+1):p.path.slice(0,i);
 const role=branch.some(x=>['KC','IG','WB'].includes(x))?'lux':branch.some(x=>['KZ','SG','SB','MH'].includes(x))?'saar':branch.length===0?(line==='RE11'?'lux':'saar'):null;
 if(!role)return null;
 const plan=planFor(p,p.start),shared=plan.slice(Math.min(i,k),Math.max(i,k)+1);
 return {role,south,gate:south?'KO':'TR',end:south?'TR':'KO',shared:shared.map(x=>x.id),sig:[south,shared[0].dep,shared.at(-1).arr,shared.map(x=>x.id).join(',')].join('|')};
}
function linkWings(trips){
 const pairs={},groups=new Map();
 trips.forEach((p,i)=>{const w=wingRole(p);if(!w)return;const g=groups.get(w.sig)||{saar:[],lux:[]};g[w.role].push({i,w});groups.set(w.sig,g);});
 for(const g of groups.values()){if(g.saar.length!==1||g.lux.length!==1)continue;const a=g.saar[0],b=g.lux[0];for(const [x,y] of [[a,b],[b,a]])pairs[x.i]={...x.w,partner:y.i,leader:a.i};}
 return pairs;
}
// A fresh run uses system entropy; fixed seeds are opt-in for reproducible tests.
function freshSimulationSeed(){if(typeof root.crypto?.getRandomValues==='function'){try{return root.crypto.getRandomValues(new Uint32Array(1))[0];}catch{}}return Math.floor(Math.random()*4294967296)>>>0;}
class Engine{
 constructor(custom=null,{seed}={}){this.time=-1441;this.trains=[];this.events=[];this.log=[];this.lastEntry={};this.spawned=new Set();this.calendar=custom&&!Array.isArray(custom)?custom:null;this.baseTemplates=Array.isArray(custom)?custom:templates;this.dayCache=new Map();this.registry=new Map();this.exhausted=false;this.releasedWings=new Set();this.shortWings=new Map();this.returnSerial=0;this.trackOverrides={};this.pendingCancellations=new Map();this.resumePrevious=new Map();this.replacementWings=new Map();if(this.calendar)this.seedCalendar(Number.isInteger(custom.startMinute)&&custom.startMinute>=0&&custom.startMinute<1440?custom.startMinute:360);else while(this.time<360)this.step();this.log=[];this.settings={automatic:true,traffic:'normal'};this.weather=null;this.randomState=Number.isInteger(seed)?seed>>>0:freshSimulationSeed();this.initialRandomSeed=this.randomState;}
 dateFor(day){if(!this.calendar)return null;return new Date(Date.parse(this.calendar.date+'T00:00:00Z')+day*86400000).toISOString().slice(0,10);}
 dayPlan(day){if(!this.dayCache.has(day)){const trips=this.calendar?((this.calendar.days[this.dateFor(day)]?.trips||[]).map(normalizeTrip)):this.baseTemplates;this.dayCache.set(day,{trips,links:linkTrips(trips),wings:linkWings(trips)});}return this.dayCache.get(day);}
 get templates(){return this.dayPlan(Math.floor(this.time/1440)).trips;}
 get links(){return this.dayPlan(Math.floor(this.time/1440)).links;}
 templateFor(id){const m=/^D(-?\d+)-(\d+)$/.exec(id||'');return m?this.dayPlan(Number(m[1])).trips[Number(m[2])]:null;}

 scheduledDispatch(id,minutes,reason='',cancel=false){
  if(minutes>0&&!cancel&&!String(reason).trim())reason='Verspätete Bereitstellung des Zuges';
  if(!cancel&&this.pendingCancellations.has(id)&&[...this.registry.values()].some(t=>t.replacementOf===id&&t.phase!=='cancelled'))return false;
  const m=/^D(-?\d+)-(\d+)$/.exec(id||''),p=this.templateFor(id);
  if(!m||!p||this.spawned.has(id)||Number(m[1])*1440+p.start<=this.time||!Number.isInteger(minutes)||minutes<0||minutes>1440||((minutes||cancel)&&!String(reason).trim()))return false;
  this.pendingDispatch??=new Map();const old=this.pendingDispatch.get(id);
  if(old?.cancel&&this.pendingCancellations.get(id)===old.reason)this.pendingCancellations.delete(id);
  if(!minutes&&!cancel){this.pendingDispatch.delete(id);return true;}
  reason=canonicalReason(String(reason).trim());this.pendingDispatch.set(id,{minutes,reason,cancel});
  if(cancel)this.pendingCancellations.set(id,reason);this.note(nameFor(p,Number(m[2]))+' · '+(cancel?'Vollausfall':('+'+minutes+' min Bereitstellung'))+' · '+reason);return true;
 }
 applyScheduledDispatch(t){const d=this.pendingDispatch?.get(t.id);if(!d||d.cancel)return;if(d.minutes){t.preparationUntil=t.start+d.minutes;t.preparationReason=d.reason;this.cause(t,d.reason);this.delay(t);}}
 displayReasons(t,station=null){const reasons=[];if(t.endReason)reasons.push(t.endReason);if(t.preparationUntil>this.time&&t.preparationReason)reasons.push(t.preparationReason);if(t.reason)reasons.push(t.reason);for(const p of t.plan||[]){if(p.userHold&&p.userHoldReason&&!Number.isFinite(t.actual?.[p.id]?.dep)&&(station===null||p.id===station))reasons.push(p.userHoldReason);}return [...new Set(reasons)].join(' · ');}
 upcoming(minutes=180){const d=Math.floor(this.time/1440),out=[];for(let day=d-1;day<=d+1;day++){this.dayPlan(day).trips.forEach((p,i)=>{const start=day*1440+p.start;if(start>this.time&&start<=this.time+minutes)out.push({p,i,day,start});});}return out;}
 note(msg){this.log.unshift({time:this.time,msg});this.log=this.log.slice(0,100);}
 makeTrip(day,i){const {trips,links}=this.dayPlan(day),p=trips[i],start=day*1440+p.start,id='D'+day+'-'+i;const plan=planFor(p,start);const previous=links.prev[i],following=links.next[i];const t={id,name:nameFor(p,i),type:p.type,line:p.line,plan,original:plan.map(x=>({...x})),idx:0,station:p.path[0],phase:previous===undefined?'station':'awaiting',ready:start,arrival:start,delay:0,reason:'',causes:[],start,origin:p.path[0],destination:p.path.at(-1),rerouted:false,sourceTripId:p.tripId||null,routeEstimated:!!p.routeEstimated,mainzSupplement:!!p.mainzSupplement,foreignSupplement:!!p.foreignSupplement,partial:!!p.partial,sourceBlock:p.block||null,headsign:p.headsign||null,fullOrigin:p.fullOrigin||null,fullDestination:p.fullDestination||null,extraStops:(p.extraStops||[]).map(x=>({...x,arr:start+x.arr,dep:start+x.dep})),previous:previous===undefined?null:'D'+day+'-'+previous,next:following===undefined?null:'D'+day+'-'+following,actual:{},cancelledStops:[],vehicle:previous===undefined?'Fzg '+id:null};const role=wingRole(p);if(role?.role==='lux'&&p.line.replace(/\s/g,'')==='RE1'){t.sourceLine=p.line;t.name='RE11';}const w=this.dayPlan(day).wings[i];if(w){t.wing=this.wingFor(id);t.name=w.role==='lux'?'RE11':'RE1';}if(this.shortWings.has(id)){t.wingShortAt=this.shortWings.get(id);t.wingDone=true;}if(t.wing&&this.releasedWings.has(t.wing.leaderId))t.wingDone=true;if(t.wing?.south&&!t.previous)t.vehicleState='Planmäßig bereitgestellt (Modell)';if(!t.previous)t.actual[t.station]={arr:start};this.registry.set(id,t);for(const [station,control] of this.pendingStopControls?.get(id)||[])this.applyStopControl(t,station,control.minutes,control.kind,control.reason);this.pendingStopControls?.delete(id);if(this.resumePrevious.has(id)){t.previous=this.resumePrevious.get(id);t.phase=t.previous?'awaiting':'station';}this.applyScheduledDispatch(t);if(this.pendingCancellations.has(id))this.markCancelled(t,this.pendingCancellations.get(id));return t;}
 spawn(){const current=Math.floor(this.time/1440);for(const day of [current-1,current]){const {trips}=this.dayPlan(day);for(let i=0;i<trips.length;i++){const start=day*1440+trips[i].start,id='D'+day+'-'+i;if(start!==this.time||this.spawned.has(id))continue;this.spawned.add(id);this.trains.push(this.makeTrip(day,i));}}}
 seedCalendar(at){this.time=at;const day=Math.floor(at/1440),entries=[];for(let d=day-2;d<=day;d++){const {trips}=this.dayPlan(d);trips.forEach((p,i)=>{const start=d*1440+p.start;if(start<=at)entries.push({d,i,start});});}entries.sort((a,b)=>a.start-b.start);for(const {d,i} of entries){const t=this.makeTrip(d,i);this.spawned.add(t.id);const prev=this.registry.get(t.previous);t.vehicle=prev?.vehicle||'Fzg '+t.id;t.actual={};const final=t.plan.at(-1);for(const p of t.plan){if(p.arr<=at)t.actual[p.id]={arr:p.arr,...(p.dep<=at?{dep:p.dep}:{})};}
 if(final.arr<=at){t.idx=t.plan.length-1;t.station=final.id;t.phase='finished';t.finished=final.arr;t.arrival=final.arr;continue;}
 const idx=t.plan.findLastIndex(p=>p.arr<=at);t.idx=Math.max(0,idx);const p=t.plan[t.idx],n=t.plan[t.idx+1];t.station=p.id;t.arrival=p.arr;t.ready=p.dep;t.delay=0;t.phase='station';
 if(n&&p.dep<at){t.phase='moving';t.from=p.id;t.to=n.id;t.seg=key(p.id,n.id);t.depart=p.dep;t.runtime=Math.max(1,n.arr-p.dep);t.progress=Math.max(0,Math.min(.999,(at-p.dep)/t.runtime));this.lastEntry[p.id+'>'+n.id]=Math.max(this.lastEntry[p.id+'>'+n.id]??-Infinity,p.dep);}
 const w=t.wing;if(w&&t.idx>=t.plan.findIndex(p=>p.id===w.end))t.wingDone=true;this.trains.push(t);}
 for(const t of this.trains){const w=t.wing;if(!w||t.id!==w.leaderId||t.wingDone)continue;const q=this.registry.get(w.partnerId);if(!q||q.wingDone||!this.trains.includes(q)||q.station!==t.station||q.phase!==t.phase)continue;const k=w.shared.indexOf(t.station);if(k<0||k===0&&t.phase==='station')continue;t.coupledPartner=q.id;q.coupledTo=t.id;t.wingOrder=q.wingOrder=w.south?['RE1','RE11']:['RE11','RE1'];}
 for(const t of this.trains)if(t.phase==='station'&&!t.coupledTo)this.assignTrack(t,t.station);this.prepareWings();this.syncWings();}
 wingFor(id){const m=/^D(-?\d+)-(\d+)$/.exec(id||'');if(!m)return null;const day=Number(m[1]),w=this.dayPlan(day).wings[Number(m[2])];return w?this.effectiveWing({...w,partnerId:'D'+day+'-'+w.partner,leaderId:'D'+day+'-'+w.leader}):null;}
 releaseWing(t){const w=t.wing;if(!w||t.coupledTo||t.coupledPartner||t.wingDone||t.phase!=='station'||t.station!==w.gate||this.releasedWings.has(w.leaderId))return false;
 this.releasedWings.add(w.leaderId);const other=this.registry.get(w.partnerId);for(const q of [t,other])if(q){q.coupleWait=false;q.wingDone=true;q.wingOrder=null;if(q.reason==='Warten auf Zugteil')q.reason='';}if(!w.south){this.shortWings.set(w.partnerId,w.gate);if(other){other.wingShortAt=w.gate;this.finishShortWing(other);}this.releaseReturnPair(w.partnerId);}
 this.note(t.name+' fährt im Modell ohne Zugvereinigung; der andere Zugteil bleibt eigenständig');return true;}
 releaseReturnPair(id){const m=/^D(-?\d+)-(\d+)$/.exec(id);if(!m)return;const next=this.dayPlan(Number(m[1])).links.next[Number(m[2])];if(next===undefined)return;const nextId='D'+m[1]+'-'+next,w=this.wingFor(nextId);if(!w)return;this.releasedWings.add(w.leaderId);for(const key of [nextId,w.partnerId]){const q=this.registry.get(key);if(q&&!q.coupledTo&&!q.coupledPartner){q.wingDone=true;q.coupleWait=false;q.wingOrder=null;if(q.reason==='Warten auf Zugteil')q.reason='';}}}
 finishShortWing(t){if(!t.wingShortAt||t.phase!=='station'||t.station!==t.wingShortAt||t.fault)return false;const i=t.idx;t.cancelledStops=t.original.slice(t.original.findIndex(p=>p.id===t.station)+1).filter(p=>p.stop).map(p=>p.id);t.plan=t.plan.slice(0,i+1);t.destination=t.station;t.fullDestination=null;t.headsign=null;t.track=null;t.coupleWait=false;t.wingDone=true;t.wingOrder=null;t.vehicleState='Abgestellt (Modell)';t.reason='Zugvereinigung aufgehoben';this.finish(t);this.note(t.name+' · Zugteil abgestellt (Modell)');return true;}
 rebaseShortReturn(t,prev){if(!prev?.wingShortAt||t.shortReturn)return;const i=t.plan.findIndex(p=>p.id===prev.wingShortAt);if(i<1)return;t.cancelledStops=t.original.slice(0,i).filter(p=>p.stop).map(p=>p.id);t.plan=t.plan.slice(i);t.origin=t.station=t.plan[0].id;t.shortReturn=true;t.wingDone=true;t.coupleWait=false;t.wingOrder=null;if(t.wing)this.releasedWings.add(t.wing.leaderId);this.note(t.name+' · verkürzte Folgefahrt aus vorhandenem Zugteil (Modell)');}
 prepareWings(){for(const t of this.trains){const w=t.wing;if(t.coupleWait&&(!w||w.south||t.station!=='TR'||t.wingDone)){t.coupleWait=false;if(t.reason==='Warten auf Zugteil')t.reason='';}if(!w||t.wingDone||t.coupledTo||t.coupledPartner||t.phase!=='station'||t.station!==w.gate)continue;
 if(this.releasedWings.has(w.leaderId)){t.wingDone=true;t.coupleWait=false;t.wingOrder=null;if(['Warten auf Zugteil','Bereitstellung des Zugverbands'].includes(t.reason))t.reason='';continue;}
 const q=this.registry.get(w.partnerId);
 // Confirmed partner cancellation must not strand the other independent service.
 if(this.pendingCancellations.has(w.partnerId)||(q&&!q.coupledTo&&!q.coupledPartner&&(['cancelled','finished'].includes(q.phase)||q.wingDone))){
  this.releasedWings.add(w.leaderId);t.wingDone=true;t.coupleWait=false;t.wingOrder=null;
  if(['Warten auf Zugteil','Bereitstellung des Zugverbands'].includes(t.reason))t.reason='';
  this.note(t.name+' · Zugteil nicht verfügbar, fährt ohne Vereinigung (Modell)');
  continue;
 }
 // Only the northbound Trier pair may wait; other coupling is opportunistic.
 const allowWait=!w.south&&w.gate==='TR'&&t.station===w.gate&&!t.replacementOf&&!q?.replacementOf; t.coupleWait=allowWait;
 if(w.south&&q&&q.phase==='awaiting'&&q.previous){const p=this.registry.get(q.previous);if(p&&p.phase==='finished'&&p.station===t.station&&!p.wingShortAt&&this.time>=Math.max(q.start,p.finished+TURN)&&Number.isInteger(t.track)){q.phase='station';q.vehicle=p.vehicle;q.arrival=this.time;q.ready=Math.max(q.start,p.finished+TURN)+(q.plan[q.idx].userHold||0);q.actual[q.station]={arr:this.time};q.track=null;}}
 if(!allowWait){
    const ready=x=>!!x&&x.phase==='station'&&x.station===t.station&&!x.wingDone&&!x.fault&&!(x.preparationUntil>this.time)&&x.ready<=this.time;
    if(!ready(t)||!ready(q)){
      if(ready(t)){
        this.releasedWings.add(w.leaderId);
        for(const x of [t,q])if(x&&!x.coupledTo&&!x.coupledPartner){x.wingDone=true;x.coupleWait=false;x.wingOrder=null;if(['Warten auf Zugteil','Bereitstellung des Zugverbands'].includes(x.reason))x.reason='';}
        this.note(t.name+' · fährt ohne nicht bereitstehenden Zugteil (Modell)');
      }
      continue;
    }
  }
  if(w.south&&q&&q.phase==='station'&&q.station===t.station&&!q.wingDone&&!q.fault&&!t.fault&&(Number.isInteger(t.track)||Number.isInteger(q.track))){const track=Number.isInteger(t.track)?t.track:q.track;t.track=q.track=track;t.trackWait=q.trackWait=false;}
 if(t.fault||t.preparationUntil>this.time||!Number.isInteger(t.track)||!q||q.fault||q.preparationUntil>this.time||!Number.isInteger(q.track)||q.phase!=='station'||q.station!==t.station||q.wingDone){


 // Northbound Trier requires an explicit dispatch decision.
   if(allowWait&&this.time>=t.ready)this.cause(t,'Warten auf Zugteil');continue;
 }
 const lead=t.id===w.leaderId?t:q,follow=lead===t?q:t;
 const prevLead=this.registry.get(lead.previous),prevFollow=this.registry.get(follow.previous);const order=w.south?(prevLead?.lastConsist&&prevLead.lastConsistPartner===prevFollow?.id?[...prevLead.lastConsist].reverse():['RE1','RE11']):(follow.arrival<=lead.arrival?['RE11','RE1']:['RE1','RE11']);
 const ready=Math.max(lead.ready,follow.ready,this.time,w.south?this.time:Math.max(lead.arrival,follow.arrival)+2);
 lead.ready=follow.ready=ready;lead.coupledPartner=follow.id;follow.coupledTo=lead.id;follow.track=null;lead.wingOrder=follow.wingOrder=order;
 lead.coupleWait=follow.coupleWait=false;lead.trackWait=follow.trackWait=false;for(const x of [lead,follow])if(['Warten auf Zugteil','Bereitstellung des Zugverbands','Warten auf freies Bahnhofsgleis'].includes(x.reason))x.reason='';
 this.note('RE1 + RE11 vereinigt (Modell): '+order.join(' / ')+' in '+stations[t.station]);
 }}
 syncWings(){for(const lead of this.trains){if(!lead.coupledPartner)continue;const q=this.registry.get(lead.coupledPartner);if(!q)continue;
 const oldStation=q.station,oldPhase=q.phase;const idx=q.plan.findIndex(p=>p.id===lead.station);if(idx<0)continue;
 q.idx=idx;q.station=lead.station;q.phase=lead.phase;q.ready=lead.ready;q.arrival=lead.arrival;q.delay=lead.delay;q.reason=lead.reason;
 for(const k of ['seg','from','to','progress','depart','runtime','finished'])q[k]=lead[k];
 if(oldStation!==q.station||oldPhase==='moving'&&q.phase!=='moving')q.actual[q.station]={...(q.actual[q.station]||{}),arr:lead.arrival};
 if(q.phase==='moving')q.actual[q.from]={...(q.actual[q.from]||{}),dep:lead.depart};
 if(lead.station===lead.wing.end&&lead.phase!=='moving'&&lead.turnAt!==lead.station){
 const splitOrder=lead.wingOrder||['RE1','RE11'];if(!lead.wing.south){lead.lastConsist=q.lastConsist=[...lead.wingOrder];lead.lastConsistPartner=q.id;q.lastConsistPartner=lead.id;}lead.coupledPartner=null;q.coupledTo=null;q.track=null;lead.wingDone=q.wingDone=true;lead.wingOrder=q.wingOrder=null;
 if(lead.wing.south){for(const x of [lead,q]){const p=x.plan[x.idx];x.ready=Math.max(p.dep,this.time+Math.max(0,p.dep-p.arr))+(p.userHold||0);x.delay=Math.max(0,this.time-p.arr);}const front=splitOrder[0]==='RE11'?q:lead,rear=front===lead?q:lead;rear.splitWaitFor=front.id;this.note('RE1 + RE11 in Trier getrennt (Modell): '+splitOrder.join(' / '));}
 }
 }}
 platformData(id){return root.RAIL_PLATFORMS?.stations?.[id]||null;}
 trackCapacity(id){return this.trackOverrides[id]||this.platformData(id)?.platforms?.length||(['K','F','KO','TR','SB','MH','MA','WIE','TF','KD'].includes(id)?6:['B','WT','HO','KLH','NW','LU','A'].includes(id)?4:2);}
 trackLabel(id,slot){return this.trackOverrides[id]?String(slot):this.platformData(id)?.platforms?.[slot-1]?.label||String(slot);}
 // Fictional capacity tokens for the game, not actual track or signal control.
 workSection(id){return this.active(id).some(e=>e.kind==='limited'&&!e.sourceTrainId);}
 workBoundary(id){return this.events.some(e=>e.kind==='limited'&&!e.sourceTrainId&&e.start<=this.time&&e.end>this.time&&(segments[e.segment]?.a===id||segments[e.segment]?.b===id));}
 arrivalRoom(t,id,from,entering=false){if(!this.workBoundary(id))return true;
 const cap=this.trackCapacity(id),cross=!!from&&this.workSection(key(from,id)),used=this.trackOccupants(id).filter(q=>q!==t).length;
 const incoming=this.trains.filter(q=>q!==t&&!q.coupledTo&&q.phase==='moving'&&q.to===id);
 const protectedIncoming=incoming.filter(q=>this.workSection(q.seg)).length;
 const reserved=entering?incoming.length:cross?0:protectedIncoming;
 const buffer=!cross&&cap>1&&protectedIncoming===0?1:0;
 return used+reserved+buffer<cap;}
 trackOccupants(id){return this.trains.filter(q=>q.phase==='station'&&!q.coupledTo&&q.station===id&&Number.isInteger(q.track));}
 assignTrack(t,id){if(t.phase==='station'&&t.station===id&&Number.isInteger(t.track))return true;if(!this.arrivalRoom(t,id,t.phase==='moving'?t.from:null)){t.trackWait=true;this.cause(t,'Warten auf freies Bahnhofsgleis');return false;}const cap=this.trackCapacity(id),used=new Set(this.trackOccupants(id).filter(q=>q!==t).map(q=>q.track));const pref=1+([...t.line].reduce((n,c)=>n+c.charCodeAt(0),0)+(t.plan[0].id<t.plan.at(-1).id?0:1))%cap;const data=this.trackOverrides[id]?null:this.platformData(id);const idx=t.plan.findIndex(p=>p.id===id),next=t.plan.slice(idx+1).find(p=>p.stop)?.id;const order=Array.from({length:cap},(_,i)=>i+1).sort((a,b)=>(data?.platforms?.[b-1]?.directions?.[next]||0)-(data?.platforms?.[a-1]?.directions?.[next]||0)||(a===pref?-1:b===pref?1:a-b));let track=order.find(x=>!used.has(x));if(!track){t.trackWait=true;this.cause(t,'Warten auf freies Bahnhofsgleis');return false;}if(t.trackWait||track!==pref)this.note(t.name+' · Simulationsgleis '+this.trackLabel(id,track)+' in '+stations[id]);t.trackWait=false;t.track=track;t.preferredTrack=pref;return true;}
 stopTargets(t){if(t?.coupledTo)t=this.registry.get(t.coupledTo);if(!t||!['moving','station','awaiting','awaitingReturn'].includes(t.phase))return [];return t.plan.filter((p,i)=>i>=t.idx+(t.phase==='moving'?1:0)&&i<t.plan.length-1&&!Number.isFinite(t.actual?.[p.id]?.dep)&&(!t.endAt||i<=t.plan.findIndex(x=>x.id===t.endAt))&&(!t.turnAt||i<=t.plan.findIndex(x=>x.id===t.turnAt)));}
 setStopControl(t,id,minutes,kind,reason=''){reason=String(reason||'').trim();if(kind==='hold'&&minutes>0&&!reason)return false;if(t?.coupledTo)t=this.registry.get(t.coupledTo);if(!Number.isInteger(minutes)||minutes<0||minutes>1440||!['extra','hold'].includes(kind))return false;const p=this.stopTargets(t).find(x=>x.id===id);if(!p||kind==='extra'&&(p.stop&&!p.extraCall||!minutes&&!p.userExtra)||kind==='hold'&&(!p.stop||p.extraCall))return false;
 const list=[t];if(kind==='extra'&&!minutes&&(t.endExtraAt===id||t.turnAt===id||t.endAt===id))return false;if(t.wing&&!t.wingDone&&t.wing.shared.includes(id)&&(t.coupledPartner||id!==t.wing.end)){const q=this.registry.get(t.coupledPartner||t.wing.partnerId);if(q&&this.stopTargets(q).some(x=>x.id===id))list.push(q);else if(!q){this.pendingStopControls??=new Map();const k=t.wing.partnerId;const m=this.pendingStopControls.get(k)||new Map();m.set(id,{minutes,kind,reason});this.pendingStopControls.set(k,m);}}
 for(const q of list)this.applyStopControl(q,id,minutes,kind,reason);
 this.note(t.name+' · '+(kind==='extra'?'Zusatzhalt':'Zusätzliche Wartezeit')+' '+stations[id]+' ('+minutes+' min)'+(reason?' · '+reason:''));return true;}
 applyStopControl(t,id,minutes,kind,reason=''){const p=t.plan.find(x=>x.id===id);if(!p)return;const old=kind==='extra'?(p.userExtra?p.extraDwell:0):(p.userHold||0),oldReason=p.userHoldReason;if(kind==='extra'){if(p.stop&&!p.extraCall)return;if(!minutes){if(!p.userExtra||t.endExtraAt===id||t.turnAt===id)return;p.stop=false;delete p.extraCall;delete p.extraDwell;delete p.userExtra;t.extraCalls=(t.extraCalls||[]).filter(x=>x!==id);}else{p.stop=true;p.extraCall=true;p.userExtra=true;p.extraDwell=minutes;t.extraCalls=[...new Set([...(t.extraCalls||[]),id])];}}else{if(!p.stop||p.extraCall)return;p.userHold=minutes;p.userHoldReason=minutes?canonicalReason(reason):'';if(!minutes&&t.reason===oldReason)t.reason='';}
 if(t.phase==='station'&&t.station===id){if(kind==='hold'&&minutes&&reason)this.cause(t,reason);const before=t.ready??this.time;t.ready=Math.max(this.time,p.dep,before-old+minutes,(t.arrival??this.time)+minutes);}else if(t.phase==='awaitingReturn'&&t.station===id)t.ready=Math.max(this.time,p.dep,t.ready-old+minutes);}
 addStop(t,id,minutes=2){return this.setStopControl(t,id,minutes,'extra');}
 setHold(t,id,minutes,reason=''){return this.setStopControl(t,id,minutes,'hold',reason);}
 replacementTargets(id){
 const t=this.registry.get(id),spec=this.templateFor(id),m=/^D(-?\d+)-(\d+)$/.exec(id||'');
 if(t?.replacementOf||[...this.registry.values()].some(q=>q.replacementOf===id&&q.phase!=='cancelled'))return [];
 if(t?.phase!=='cancelled'&&!t?.endAt&&!this.pendingCancellations.has(id))return [];
 const plan=t?.original||(spec&&m?planFor(spec,Number(m[1])*1440+spec.start):[]);
 if(plan.length<2)return [];
 const full=!t||t.fullCancellation,cut=full?0:plan.findIndex(p=>p.id===(t.endAt||t.station));
 if(cut<0)return [];
 return plan.slice(cut,-1).filter(p=>p.stop).map(p=>({...p}));
 }
 planReplacement(id,station,minutes,name=''){
 if(!Number.isInteger(minutes)||minutes<0||minutes>1440||!this.replacementTargets(id).some(p=>p.id===station))return false;
 const t=this.registry.get(id),spec=this.templateFor(id),m=/^D(-?\d+)-(\d+)$/.exec(id||'');
 const source=t?.original||planFor(spec,Number(m[1])*1440+spec.start),idx=source.findIndex(p=>p.id===station);
 const availableAt=this.time+minutes,start=source[idx].dep,ready=Math.max(availableAt,start);
 const plan=source.slice(idx).map(p=>({...p}));
 const eid='E'+(this.replacementSerial=(this.replacementSerial||0)+1),sourceName=t?.name||nameFor(spec,Number(m[2]));
 const late=Math.max(0,ready-start),reason=late?'Verspätete Bereitstellung des Zuges':'';
 const q={id:eid,name:String(name).trim().slice(0,60)||sourceName+' Ersatzfahrt',type:t?.type||spec.type,line:t?.line||spec.line,plan,original:plan.map(p=>({...p})),idx:0,station,phase:'awaitingReturn',ready,arrival:Math.max(plan[0].arr,availableAt),delay:late,reason,causes:reason?[reason]:[],start,availableAt,origin:station,destination:plan.at(-1).id,rerouted:false,previous:null,next:null,actual:{},cancelledStops:[],vehicle:'Ersatzfzg '+eid,wingDone:true,replacementOf:id};
 this.registry.set(eid,q);this.trains.push(q);
 // A substitute takes over the planned onward vehicle duty, not the failed vehicle's delay.
 const nextIndex=m?this.dayPlan(Number(m[1])).links.next[Number(m[2])]:undefined;
 const next=t?.next||(nextIndex===undefined?null:'D'+m[1]+'-'+nextIndex),live=next&&this.registry.get(next);
 if(next&&!t?.turned&&!t?.returnSynthetic&&(!live||live.phase==='awaiting')){q.next=next;this.resumePrevious.set(next,eid);if(live)live.previous=eid;}
 if(t&&t.phase!=='cancelled'){t.wingDone=true;t.coupleWait=false;t.replacementPlanned=eid;}
 this.attachReplacementWing(id,q,source,idx);
 this.note(q.name+' · Ersatzfahrt für '+sourceName+' ab '+stations[station]+' · Soll '+fmt(start)+' · bereit '+fmt(availableAt));return q;
 }
 stopRows(t){return t.original.filter(p=>p.stop||t.extraCalls?.includes(p.id)).map(p=>t.extraCalls?.includes(p.id)?{...p,stop:true,extraCall:true}:p).concat(t.plan.filter(p=>p.extraCall&&!t.original.some(x=>x.id===p.id)));}
 effectiveWing(w){const map=this.replacementWings;return {...w,partnerId:map?.get(w.partnerId)||w.partnerId,leaderId:map?.get(w.leaderId)||w.leaderId};}
 attachReplacementWing(id,q,source,idx){const w=this.wingFor(id);if(!w||w.south||idx>source.findIndex(p=>p.id===w.gate))return;
 const partner=this.registry.get(w.partnerId);
 if(partner&&(partner.coupledTo||partner.coupledPartner||['cancelled','finished'].includes(partner.phase)||Number.isFinite(partner.actual?.[w.gate]?.dep)||partner.plan.findIndex(p=>p.id===w.gate)<partner.idx))return;
 this.replacementWings.set(id,q.id);this.releasedWings.delete(w.leaderId);
 q.wing=this.effectiveWing(w);q.wingDone=false;this.releasedWings.delete(q.wing.leaderId);
 if(partner){partner.wing=this.effectiveWing(partner.wing||this.wingFor(partner.id));partner.wingDone=false;partner.coupleWait=false;partner.wingShortAt=null;}
 }
 endWithReplacement(t,station,minutes,name=''){if(!t||t.coupledTo||t.coupledPartner||t.replacementOf||t.replacementPlanned||!Number.isInteger(minutes)||minutes<0||minutes>1440||!this.endTargets(t).some(p=>p.id===station&&p.stop)||[...this.registry.values()].some(q=>q.replacementOf===t.id&&q.phase!=='cancelled'))return false;
 if(!this.planEnd(t,station,false,true))return false;return this.planReplacement(t.id,station,minutes,name);}
 cancelWithReplacement(id,minutes=10,reason='Fahrt fällt vollständig aus'){const t=this.registry.get(id),spec=this.templateFor(id),station=t?.original[0]?.id||spec?.path[0];if(!station||!Number.isInteger(minutes)||minutes<0||minutes>1440)return false;
 if(!this.replacementTargets(id).length){if(t){if(!this.canCancelService(t))return false;this.markCancelled(t,reason);}else if(!this.scheduledDispatch(id,0,reason,true))return false;}
 return this.planReplacement(id,station,minutes);}
 turnTargets(t){if(!t||t.replacementPlanned||!['moving','station'].includes(t.phase)||t.coupledTo)return [];if(t.coupledPartner)return t.plan.filter((p,i)=>i>=t.idx+(t.phase==='moving'?1:0)&&t.wing.shared.includes(p.id));if(t.wing&&!t.wingDone)return t.plan.filter((p,i)=>i>=t.idx+(t.phase==='moving'?1:0)&&i>t.plan.findIndex(x=>x.id===t.wing.end)&&i<t.plan.length-1);return t.plan.filter((p,i)=>i>=Math.max(1,t.idx+(t.phase==='moving'?1:0))&&i<t.plan.length-1);}
 planReturn(t,id,mode='scheduled'){if(!['scheduled','immediate'].includes(mode)||!this.turnTargets(t).some(p=>p.id===id))return false;const list=t.coupledPartner?[t,this.registry.get(t.coupledPartner)]:[t];if(list.some(q=>!q||!q.plan.some(p=>p.id===id)))return false;for(const q of list){const p=q.plan.find(p=>p.id===id);if(!p.stop){p.stop=true;p.extraCall=true;p.extraDwell=2;(q.extraCalls??=[]).push(id);}q.endAt=null;q.turnAt=id;q.returnMode=mode;}this.note(t.name+' · Rückfahrt ab '+stations[id]+' vorgesehen');if(t.phase==='station'&&t.station===id&&!t.fault&&Number.isInteger(t.track))this.executeReturn(t);return true;}
 executeReturn(t){const list=t.coupledPartner?[t,this.registry.get(t.coupledPartner)]:[t];if(list.some(q=>!q||q.fault))return false;for(const q of list){q.coupledPartner=null;q.coupledTo=null;q.wingDone=true;q.coupleWait=false;}if(list.length>1){this.releasedWings.add(t.wing.leaderId);this.note('Zugverband im Modell aufgelöst; beide Zugteile wenden');}for(const q of list)this.executeTurn(q);return true;}
 alternative(t){if(!t||t.phase!=='station'||t.coupledTo||t.coupledPartner||t.wing&&!t.wingDone||t.rerouted||t.turnAt||t.endAt||t.idx>=t.plan.length-1)return null;const here=t.station,next=t.plan[t.idx+1].id,visited=new Set(t.plan.slice(0,t.idx).map(p=>p.id)),future=new Map(t.plan.slice(t.idx+1).map((p,i)=>[p.id,t.idx+1+i]));const dist=new Map([[here,0]]),paths=new Map([[here,[here]]]),queue=[here],done=new Set(),candidates=[];while(queue.length){queue.sort((a,b)=>dist.get(a)-dist.get(b));const x=queue.shift();if(done.has(x))continue;done.add(x);if(x!==here&&future.has(x)){const j=future.get(x),cost=dist.get(x);candidates.push({path:paths.get(x),j,cost,delta:cost-(t.plan[j].arr-t.plan[t.idx].dep)});continue;}for(const s of Object.values(segments)){const y=s.a===x?s.b:s.b===x?s.a:null;if(!y||y===here||visited.has(y)||x===here&&y===next||this.active(s.id).some(ev=>ev.kind==='closed'))continue;const n=dist.get(x)+travel(x,y,t.type);if(n<(dist.get(y)??Infinity)){dist.set(y,n);paths.set(y,[...paths.get(x),y]);queue.push(y);}}}return candidates.sort((a,b)=>a.delta-b.delta||a.cost-b.cost)[0]||null;}
 priority(t){return ['ICE','IC','EC','NJ','EN','FLX'].includes(t.type)?3:t.type==='RE'?2:1;}
 blockerReason(q){if(q.reason==='Notarzteinsatz auf der Strecke'&&this.events.some(e=>e.reason===q.reason&&e.end>this.time))return q.reason;return q.fault||q.blockedByFault?'Technische Störung an einem anderen Zug':'Verspätung eines vorausfahrenden Zuges';}
 // Fictional game rules, not a reconstruction of actual rail operations.
 finalLeg(t){return t.plan.slice(t.idx+1).filter(p=>p.stop).length===1;}
 // Abstract dispatch for the game: look ahead only to a modeled passing location.
 passingLocation(t,a,b,q){if(this.trackCapacity(a)<3)return false;const occupants=this.trackOccupants(a);return q.phase==='station'?Number.isInteger(q.track)&&q.track!==t.track:occupants.length<this.trackCapacity(a);}
 holdForExpress(t,a,b){if(!this.settings||this.priority(t)>=3||this.finalLeg(t)||t.coupledTo||t.coupleWait)return null;
 const run=(q,i)=>Math.max(1,q.plan[i+1].runtimeFromPrev??q.plan[i+1].arr-q.plan[i].dep);
 const candidates=[];
 for(const q of this.trains){if(q===t||q.coupledTo||q.fault||q.blockedByFault||q.coupleWait||this.priority(q)<=this.priority(t))continue;
 const i=q.phase==='station'&&q.station===a?q.idx:q.phase==='moving'&&q.to===a?q.idx+1:-1;
 if(i<0||q.plan[i+1]?.id!==b||!this.passingLocation(t,a,b,q))continue;
 if(q.phase==='moving'&&this.active(q.seg).some(e=>e.kind==='closed'||e.kind==='slow'))continue;
 const eta=q.phase==='station'?Math.max(0,q.ready-this.time):Math.max(0,(1-q.progress)*q.runtime)+Math.max(0,q.plan[i].dep-q.plan[i].arr);
 if(eta>3)continue;
 let gain=0;
 for(let j=t.idx,k=i;j<t.plan.length-1&&k<q.plan.length-1&&t.plan[j+1].id===q.plan[k+1].id;j++,k++){
 gain+=run(t,j)-run(q,k);
 if(j+1<t.plan.length-1&&k+1<q.plan.length-1)gain+=Math.max(0,t.plan[j+1].dep-t.plan[j+1].arr)-Math.max(0,q.plan[k+1].dep-q.plan[k+1].arr);
 if(gain>eta)break;
 }
 if(gain>eta)candidates.push({q,eta,gain});
 }
 candidates.sort((x,y)=>x.eta-y.eta||this.priority(y.q)-this.priority(x.q)||y.gain-x.gain);return candidates[0]?.q||null;
 }
 separation(t){return Math.min(0.5,2/Math.max(1,t.runtime||1));}
 random(){this.randomState=(Math.imul(this.randomState,1664525)+1013904223)>>>0;return this.randomState/4294967296;}
 choose(xs){return xs[Math.floor(this.random()*xs.length)];}
 setWeather(type,region,intensity,duration){if(!['snow','ice','storm','rain'].includes(type)||!['all',...new Set(Object.values(segments).map(s=>s.type))].includes(region)||!Number.isInteger(intensity)||intensity<1||intensity>4||!Number.isInteger(duration)||duration<1||duration>1440)throw Error('Ungültiges Wetterszenario');this.stopWeather();this.weather={type,region,intensity,end:this.time+duration};if(type==='snow'){for(const s of Object.values(segments)){if(region!=='all'&&s.type!==region)continue;const ev=this.incident(s.id,'Schneefall','slow',duration);ev.weather=true;ev.weatherBaseline=true;ev.speedFactor=[1,.96,.90,.84,.76][intensity];}}this.note('Virtuelles Wetterereignis gestartet: '+({snow:'Schneefall',ice:'Eisregen',storm:'Unwetter',rain:'Starkregen'}[type]));}
 stopWeather(){if(this.weather){for(const ev of this.events)if(ev.weatherBaseline&&ev.end>this.time)ev.end=this.time;this.weather=null;this.note('Wetterszenario beendet; eigenständige Folgestörungen bleiben bestehen');}}
 canPrepare(t){return !!t&&['station','awaiting','awaitingReturn'].includes(t.phase)&&t.idx===0&&!Number.isFinite(t.actual?.[t.station]?.dep);}
 setPreparation(t,minutes,reason='Verspätete Bereitstellung des Zuges'){if(!this.canPrepare(t)||!Number.isInteger(minutes)||minutes<0||minutes>1440)return false;const list=[t,this.registry.get(t.coupledTo||t.coupledPartner)].filter(Boolean);if(list.some(q=>!this.canPrepare(q)))return false;for(const q of list){q.preparationUntil=minutes?Math.max(this.time,q.start)+minutes:0;if(minutes){q.preparationReason=canonicalReason(String(reason).trim()||'Verspätete Bereitstellung des Zuges');this.cause(q,q.preparationReason);}else {if(q.reason===q.preparationReason||q.reason==='Verspätete Bereitstellung des Zuges')q.reason='';q.preparationReason=null;}this.delay(q);}this.note(t.name+' · Bereitstellung '+(minutes?'bis '+fmt(t.preparationUntil):'freigegeben'));return true;}
 trainFault(t,reason,duration){reason=canonicalReason(reason);if(!t||!['station','moving'].includes(t.phase)||!['Türstörung am Zug','Technische Störung am Zug','Notarzteinsatz auf der Strecke'].includes(reason)||!Number.isInteger(duration)||duration<1||duration>1440||reason==='Türstörung am Zug'&&t.phase!=='station')return false;if(t.coupledTo)t=this.registry.get(t.coupledTo);if(!t)return false;const end=this.time+duration,old=this.events.find(e=>e.id===t.fault?.eventId&&e.end>this.time);let eventId=null;if(t.phase==='moving'&&segments[t.seg]){const kind=reason==='Technische Störung am Zug'?'limited':'closed';if(old&&old.segment===t.seg){Object.assign(old,{reason,kind,end});eventId=old.id;}else{if(old)old.end=this.time;const ev=this.incident(t.seg,reason,kind,end-this.time);ev.sourceTrainId=t.id;eventId=ev.id;}}else if(old)old.end=this.time;t.fault={reason,end,eventId};this.cause(t,reason);this.note(t.name+' · '+reason+' bis '+fmt(t.fault.end));return true;}
 clearFault(t){if(t?.coupledTo)t=this.registry.get(t.coupledTo);if(!t?.fault)return false;this.note(t.name+' · Zugstörung behoben');if(t.reason===t.fault.reason)t.reason='';const ev=this.events.find(e=>e.id===t.fault.eventId);if(ev&&ev.end>this.time){ev.end=this.time;this.note('Verknüpfte Streckenstörung aufgehoben: '+ev.reason);}t.fault=null;this.applyAutoEnds();return true;}
 // Game-only timetable reserves; never shorten mandatory model operations.
 minimumDwell(t,p){const planned=Math.max(0,p.dep-p.arr);if(p.extraCall)return p.extraDwell||2;if(!p.stop)return 0;if(p.protectedDwell||t.wing&&!t.wingDone&&(p.id===t.wing.gate||p.id===t.wing.end))return planned;
 const regional=['RB','RE','S'].includes(t.type);return Math.min(planned,regional?(planned>2?2:1):planned>=15?5:planned>=4?3:2);}
 dwell(t,p){const planned=p.extraCall?p.extraDwell||2:Math.max(0,p.dep-p.arr);if(!this.settings||!p.stop)return planned;const minimum=this.minimumDwell(t,p),late=Math.max(0,this.time-p.arr);let extra=0;
 if(this.settings.traffic==='holiday'&&this.random()<.7)extra=1+Math.floor(this.random()*4);else if(this.settings.traffic==='busy'&&this.random()<.5)extra=1+Math.floor(this.random()*3);
 if(extra)this.cause(t,'Verlängerte Ein- und Ausstiegszeiten');if(p.userHold&&p.userHoldReason)this.cause(t,p.userHoldReason);return Math.max(minimum,planned-late)+extra+(p.userHold||0);}
 scheduledRuntime(t,i){return Math.max(1,t.plan[i+1].runtimeFromPrev??(t.plan[i+1].arr-t.plan[i].dep));}
 // Schedule-derived game reserves, not physical minimum runtimes.
 referenceKey(a,b){return a.id+'>'+b.id+'|'+Number(!!a.stop)+Number(!!b.stop);}
 referenceIndex(day){this.runtimeReferences??=new Map();if(this.runtimeReferences.has(day))return this.runtimeReferences.get(day);
 const index=new Map();for(const spec of this.dayPlan(day).trips){if(!spec.times||spec.routeEstimated||spec.foreignSupplement)continue;
 const plan=planFor(spec,day*1440+spec.start);for(let i=0;i<plan.length-1;i++){const a=plan[i],b=plan[i+1],minute=((a.dep%1440)+1440)%1440;if(minute<360||minute>=1320)continue;
 const k=this.referenceKey(a,b);if(!index.has(k))index.set(k,[]);index.get(k).push({type:spec.type,line:spec.line.replace(/\s/g,''),run:b.arr-a.dep,dep:a.dep});}}
 this.runtimeReferences.set(day,index);return index;}
 runningTime(t,i,departure){const scheduled=this.scheduledRuntime(t,i),late=Math.max(0,departure-t.plan[i].dep);if(!late||!this.settings||t.rerouted||t.routeEstimated||t.foreignSupplement)return scheduled;
 const a=t.plan[i],b=t.plan[i+1],id=key(a.id,b.id);if(!segments[id]||this.active(id).length)return scheduled;
 const regional=['RB','S'].includes(t.type),night=['NJ','EN'].includes(t.type),day=Math.floor((t.start??t.plan[0].dep)/1440),line=(t.line||'').replace(/\s/g,'');
 const samples=(this.referenceIndex(day).get(this.referenceKey(a,b))||[]).filter(q=>q.dep!==a.dep&&(night?['IC','EC','NJ','EN'].includes(q.type):q.type===t.type&&(!regional&&t.type!=='RE'||q.line===line)));

 const values=samples.map(q=>q.run).filter(n=>Number.isFinite(n)&&n>=1).sort((a,b)=>a-b);
 let typical;
 if(values.length>=(regional?3:2))typical=values[Math.floor(values.length*.6)];
 else if(night){
   // Conservative fallback to abstract game timing, not a real-world running-time claim.
   const modeled=Math.ceil(travel(a.id,b.id,'NJ')*1.15);
   if(scheduled<modeled*1.5||scheduled-modeled<8)return scheduled;
   typical=modeled;
 }else return scheduled;
 const excess=scheduled-typical;
 // Retain a margin from the comparison; no gain from equal or nearly equal timings.
 const reserve=excess<3?0:Math.max(0,Math.floor((excess-1)*(night?.85:.65)));
 return scheduled-Math.min(late,reserve);}
 slowFactor(events){return Math.min(1,...events.filter(e=>e.kind==='slow').map(e=>e.speedFactor??.80));}
 slowRuntime(work,at,events){let time=at;let remaining=work;while(remaining>1e-8){const live=events.filter(e=>e.kind==='slow'&&e.end>time);const factor=this.slowFactor(live);if(!live.length)return Math.ceil(time-at+remaining-1e-8);const span=Math.min(...live.map(e=>e.end-time));if(remaining<=span*factor)return Math.ceil(time-at+remaining/factor-1e-8);remaining-=span*factor;time+=span;}return Math.ceil(time-at-1e-8);}
 forecast(t){const out={};if(!t||!t.plan?.length)return out;if(t.coupledTo){const lead=this.registry.get(t.coupledTo);if(lead)return this.forecast(lead);}
 const current=t.plan[t.idx];if(!current)return out;let at=t.actual?.[current.id]?.arr??Math.max(current.arr,t.arrival??current.arr);let dep=t.actual?.[current.id]?.dep??Math.max(current.dep,t.ready??current.dep,this.time,t.fault?.end??0,t.preparationUntil??0);
 out[current.id]={arr:at,dep};
 for(let i=t.idx+1;i<t.plan.length;i++){const p=t.plan[i],prev=t.plan[i-1],ev=this.active(key(prev.id,p.id));let run=this.runningTime(t,i-1,dep);
 if(i===t.idx+1&&t.phase==='moving'){const release=Math.max(this.time,t.fault?.end??0,...ev.filter(e=>e.kind==='closed').map(e=>e.end));at=release+this.slowRuntime((1-t.progress)*t.runtime,release,ev);}
 else {dep=Math.max(dep,...ev.filter(e=>e.kind==='closed').map(e=>e.end));at=dep+this.slowRuntime(run,dep,ev);}
 at=Math.max(p.arr,at);dep=Math.max(p.dep,at+this.minimumDwell(t,p))+(p.userHold||0);out[p.id]={arr:at,dep};}
 return out;}
 endTargets(t){if(t?.coupledTo)t=this.registry.get(t.coupledTo);if(!t||!['moving','station'].includes(t.phase))return [];const q=t.coupledPartner?this.registry.get(t.coupledPartner):null;return t.plan.filter((p,i)=>i>=t.idx+(t.phase==='moving'?1:0)&&i<t.plan.length-1&&(!q||t.wing.shared.includes(p.id)&&q.plan.some(x=>x.id===p.id)));}
 planEnd(t,station,automatic=false,replacement=false){if(t?.coupledTo)t=this.registry.get(t.coupledTo);if(t?.replacementPlanned||!this.endTargets(t).some(p=>p.id===station))return false;const list=t.coupledPartner?[t,this.registry.get(t.coupledPartner)]:[t];for(const q of list){if(!automatic){q.autoEndEvent=null;q.autoEndTurn=replacement?false:null;}const p=q.plan.find(x=>x.id===station);if(!p.stop){p.stop=true;p.extraCall=true;p.extraDwell=2;(q.extraCalls??=[]).push(station);q.endExtraAt=station;}q.turnAt=null;q.endAt=station;}this.note(t.name+' · vorzeitiges Fahrtende geplant: '+stations[station]);if(t.phase==='station'&&t.station===station&&!t.fault&&Number.isInteger(t.track))this.executeEnd(t);return true;}
 clearEnd(t){if(t?.coupledTo)t=this.registry.get(t.coupledTo);if(!t||t.replacementPlanned)return false;for(const q of [t,t.coupledPartner?this.registry.get(t.coupledPartner):null].filter(Boolean)){const id=q.endExtraAt,p=q.plan.find(x=>x.id===id);if(id&&p&&q.station!==id){p.stop=false;delete p.extraCall;delete p.extraDwell;q.extraCalls=(q.extraCalls||[]).filter(x=>x!==id);}q.endExtraAt=null;q.endAt=null;q.autoEndEvent=null;q.autoEndTurn=null;q.endReason=null;}this.note(t.name+' · Fahrtende-Vormerkung aufgehoben');}
 executeEnd(t){const list=t.coupledPartner?[t,this.registry.get(t.coupledPartner)]:[t];if(list.some(q=>!q||q.fault))return false;if(t.coupledPartner){const q=list[1],idx=q.plan.findIndex(p=>p.id===t.station);if(idx<0)return false;q.idx=idx;q.station=t.station;q.phase='station';q.arrival=t.arrival;q.actual[q.station]={...(q.actual[q.station]||{}),arr:t.arrival};}for(const q of list){if(q.wing&&!q.wingDone){this.releasedWings.add(q.wing.leaderId);const partner=this.registry.get(q.wing.partnerId);if(partner){partner.wingDone=true;partner.coupleWait=false;}q.wingDone=true;}q.coupledPartner=null;q.coupledTo=null;q.coupleWait=false;q.endAt=null;q.endExtraAt=null;}for(const q of list){const allowTurn=q.autoEndTurn!==false;if(q.endReason)this.cause(q,q.endReason);q.autoEndEvent=null;q.autoEndTurn=null;this.cancel(q,allowTurn);}return true;}
 generateEvents(){if(!this.settings)return;if(this.weather&&this.time>=this.weather.end)this.stopWeather();const w=this.weather;if(w&&this.random()<[0,.015,.04,.08,.15][w.intensity]){const occupied=new Set(this.events.filter(ev=>ev.end>this.time&&!ev.weatherBaseline).map(ev=>ev.segment));const candidates=Object.values(segments).filter(s=>(w.region==='all'||s.type===w.region)&&!occupied.has(s.id));const choices={snow:[['Schneefall','slow'],['Schneefall','slow'],['Vereiste Weiche','limited'],...(w.intensity>=3?[['Schneebruch','closed']]:[])],ice:[['Vereiste Weiche','limited'],['Witterungsbedingte Beeinträchtigung','slow']],storm:[['Unwetter','slow'],['Umgestürzter Baum','closed']],rain:[['Witterungsbedingte Beeinträchtigung','slow'],['Unwetter','limited']]};const count=Math.min(candidates.length,[0,1,1,1,2][w.intensity]);for(let i=0;i<count;i++){const index=Math.floor(this.random()*candidates.length);const seg=candidates.splice(index,1)[0];const [reason,kind]=this.choose(choices[w.type]);const duration=Math.min(1440,20+Math.floor(this.random()*40*w.intensity));if(w.type==='snow'&&kind==='slow')continue;const ev=this.incident(seg.id,reason,kind,duration);ev.weather=true;if(kind==='slow')ev.speedFactor=[1,.96,.90,.84,.76][w.intensity];}}
 if(this.settings.automatic&&this.random()<.018){const candidates=this.activeTrains.filter(t=>!t.fault);if(candidates.length){const t=this.choose(candidates);this.trainFault(t,this.random()<.12?'Notarzteinsatz auf der Strecke':t.phase==='station'&&this.random()<.55?'Türstörung am Zug':'Technische Störung am Zug',3+Math.floor(this.random()*25));}}
 if(this.settings.automatic&&this.random()<.009){const candidates=Object.values(segments).filter(s=>!this.active(s.id).length);if(candidates.length)this.incident(this.choose(candidates).id,this.choose(['Signalstörung','Technische Betriebsstörung','Reparatur an der Strecke','Streckensperrung','Feuerwehreinsatz an der Strecke']),'limited',15+Math.floor(this.random()*45));}}
 incident(id,reason,kind,duration){if(!segments[id]||!['closed','limited','slow'].includes(kind)||!Number.isFinite(duration)||duration<1)throw Error('Ungültige Störung');reason=canonicalReason(reason);kind=incidentKind(reason,kind);const ev={id:'E'+(this.events.length+1),segment:id,reason,kind,start:this.time,end:this.time+Math.round(duration)};this.events.push(ev);this.note('Störung: '+reason+' (simulierter Abschnitt)');return ev;}
 editIncident(id,reason,kind,duration){const ev=this.events.find(e=>e.id===id&&e.end>this.time);if(!ev||ev.weatherBaseline||!Number.isInteger(duration)||duration<1||duration>1440||!['closed','limited','slow'].includes(kind)||typeof reason!=='string'||!reason.trim())return false;if(ev.sourceTrainId){const t=this.registry.get(ev.sourceTrainId);return !!t&&this.trainFault(t,t.fault?.reason,duration);}ev.reason=canonicalReason(reason.trim());ev.kind=incidentKind(ev.reason,kind);ev.end=this.time+duration;if(ev.kind!=='closed'){ev.autoEnd=null;ev.lineEnds=[];}this.applyAutoEnds();this.note('Störung geändert: '+ev.reason);return true;}
 dispatchLine(t){return String(t.wing?.role==='lux'?'RE11':t.sourceLine&&t.name==='RE11'?'RE11':t.line||'').replace(/\s/g,'').toUpperCase();}
 closureOptions(ev){
  const found=new Map(),day=Math.floor(this.time/1440);
  const add=(line,path)=>{line=this.dispatchLine({line});if(!line)return;const cut=path.findIndex((p,i)=>i<path.length-1&&key(p,path[i+1])===ev.segment);if(cut<0)return;const from=path[cut],k=line+'|'+from;const item=found.get(k)||{line,from,to:path[cut+1],stations:[]};for(const p of path.slice(0,cut+1))if(!item.stations.includes(p))item.stations.push(p);found.set(k,item);};
  for(let d=day;d<=day+1;d++)for(const p of this.dayPlan(d).trips){const role=wingRole(p);add(role?.role==='lux'?'RE11':p.line,p.path);}
  for(const t of this.trains)if(t.plan)add(this.dispatchLine(t),t.plan.map(p=>p.id));
  return [...found.values()].sort((a,b)=>a.line.localeCompare(b.line,'de',{numeric:true})||a.from.localeCompare(b.from));
 }
 configureLineEnd(id,line,from,station,turn=true){
  const ev=this.events.find(e=>e.id===id&&e.end>this.time&&e.kind==='closed');if(!ev)return false;
  line=this.dispatchLine({line});const opt=this.closureOptions(ev).find(x=>x.line===line&&x.from===from);
  if(station&&(!opt||!opt.stations.includes(station)))return false;
  ev.lineEnds=(ev.lineEnds||[]).filter(r=>r.line!==line||r.from!==from);if(station)ev.lineEnds.push({line,from,station,turn:!!turn});
  ev.autoEnd=null;this.applyAutoEnds();return true;
 }
 lineEndMatch(t,ev){
  if(!ev.lineEnds?.length||!t.plan?.length||t.phase==='moving'&&t.seg===ev.segment)return null;
  const start=(t.idx||0)+(t.phase==='moving'?1:0),cut=t.plan.findIndex((p,i)=>i>=start&&i<t.plan.length-1&&key(p.id,t.plan[i+1].id)===ev.segment);
  if(cut<0)return null;const rule=ev.lineEnds.find(r=>r.line===this.dispatchLine(t)&&r.from===t.plan[cut].id);if(!rule)return null;
  const idx=t.plan.findIndex((p,i)=>i>=start&&i<=cut&&p.id===rule.station);if(idx<0)return null;
  for(let i=start;i<idx;i++)if(this.active(key(t.plan[i].id,t.plan[i+1].id)).some(x=>x.kind==='closed'))return null;
  return {ev,p:t.plan[idx],turn:rule.turn};
 }
 previewLineEnd(t){return this.events.filter(e=>e.kind==='closed'&&e.end>this.time).map(e=>this.lineEndMatch(t,e)).filter(Boolean).sort((a,b)=>t.plan.indexOf(a.p)-t.plan.indexOf(b.p))[0]||null;}
 configureAutoEnd(id,minutes,mode='last',turn=true){const ev=this.events.find(x=>x.id===id&&x.end>this.time);if(!ev||ev.kind!=='closed'||!Number.isInteger(minutes)||minutes<0||minutes>1440||!['last','suitable'].includes(mode))return false;ev.autoEnd=minutes?{minutes,mode,turn:!!turn}:null;this.applyAutoEnds();return true;}
 autoEndTarget(t,ev){if(t.phase==='moving'&&t.seg===ev.segment)return null;const start=t.idx+(t.phase==='moving'?1:0);let cut=-1;for(let i=start;i<t.plan.length-1;i++){if(key(t.plan[i].id,t.plan[i+1].id)===ev.segment){cut=i;break;}if(this.active(key(t.plan[i].id,t.plan[i+1].id)).some(x=>x.kind==='closed'))return null;}if(cut<0)return null;const targets=this.endTargets(t).filter(p=>{const i=t.plan.indexOf(p);return i>=start&&i<=cut;});const planned=targets.filter(p=>p.stop&&p.id!==t.endExtraAt);return (ev.autoEnd.mode==='suitable'?planned.filter(p=>this.trackCapacity(p.id)>1).at(-1):planned.at(-1))||planned.at(-1)||targets.at(-1)||null;}
 applyAutoEnds(){const due=this.events.filter(e=>e.kind==='closed'&&e.end>this.time&&(e.lineEnds?.length||e.autoEnd&&e.start+e.autoEnd.minutes<=this.time));for(const t of this.activeTrains){if(!due.length&&!t.autoEndEvent)continue;const partner=this.registry.get(t.coupledPartner);const events=t.autoEndExcluded||partner?.autoEndExcluded?[]:due;if(t.endAt&&!t.autoEndEvent||t.turnAt)continue;
 const matches=[];for(const ev of events){if(ev.lineEnds?.length){for(const x of [t,partner].filter(Boolean)){const m=this.lineEndMatch(x,ev);if(m&&this.endTargets(t).some(p=>p.id===m.p.id))matches.push({...m,p:t.plan.find(p=>p.id===m.p.id)});}}else if(ev.autoEnd){const p=this.autoEndTarget(t,ev);if(p)matches.push({ev,p,turn:ev.autoEnd.turn});}}
 const match=matches.sort((a,b)=>t.plan.indexOf(a.p)-t.plan.indexOf(b.p))[0];
 if(t.autoEndEvent&&(!match||match.ev.id!==t.autoEndEvent||match.p.id!==t.endAt||match.turn!==t.autoEndTurn))this.clearEnd(t);
 if(!match)continue;const list=[t,partner].filter(Boolean);for(const q of list)q.endReason=match.ev.reason;
 if(t.endAt)continue;for(const q of list){q.autoEndEvent=match.ev.id;q.autoEndTurn=match.turn;}
 if(!this.planEnd(t,match.p.id,true))for(const q of list){q.autoEndEvent=null;q.autoEndTurn=null;q.endReason=null;}}}
 setAutoEndExcluded(t,excluded){if(t?.coupledTo)t=this.registry.get(t.coupledTo);if(!t)return;for(const q of [t,this.registry.get(t.coupledPartner)].filter(Boolean))q.autoEndExcluded=!!excluded;this.applyAutoEnds();}
 active(id){return this.events.filter(e=>e.segment===id&&e.start<=this.time&&e.end>this.time);}
 clear(id){const e=this.events.find(e=>e.id===id);if(e&&e.end>this.time&&!e.weatherBaseline){if(e.sourceTrainId){const t=this.registry.get(e.sourceTrainId);if(t?.fault?.eventId===e.id){this.clearFault(t);return;}}e.end=this.time;this.applyAutoEnds();this.note('Störung aufgehoben: '+e.reason);}}
 cause(t,r){r=canonicalReason(r);t.reason=r;if(!t.causes.includes(r))t.causes.push(r);}
 delay(t){if(t.phase==='finished'||t.phase==='cancelled')return;const p=t.plan[t.idx];if(t.phase==='moving')t.delay=Math.max(0,Math.round(this.time+Math.max(0,(t.fault?.end||0)-this.time)+this.slowRuntime((1-t.progress)*t.runtime,Math.max(this.time,t.fault?.end||0),this.active(t.seg))-t.plan[t.idx+1].arr));else t.delay=Math.max(0,this.time-p.dep,(t.ready??p.dep)-p.dep,(t.fault?.end||0)-p.dep,(t.preparationUntil||0)-p.dep);}
 finish(t){t.phase='finished';t.finished=this.time;if(t.delay>=5)this.note(t.name+' angekommen: +'+t.delay+' min');}
 legacyTurn(t,station){if(t.coupledTo||t.coupledPartner||t.wing&&!t.wingDone||!['moving','station'].includes(t.phase)||!t.next||t.rerouted)return false;const i=t.plan.findIndex((p,i)=>i>=t.idx+(t.phase==='moving'?1:0)&&p.id===station&&p.stop);const n=this.templateFor(t.next);if(i<0||!n||!n.stops.includes(station)||!n.path.includes(station)||station===t.destination)return false;t.endAt=null;t.turnAt=station;this.note(t.name+' vorzeitige Wende vorgesehen: '+stations[station]);if(t.phase==='station'&&t.station===station)this.executeTurn(t);return true;}
 turn(t,station){return this.planReturn(t,station,'scheduled');}
 executeTurn(t){const station=t.station,idx=t.idx,mode=t.returnMode||'scheduled',n=this.templateFor(t.next);const canUse=mode==='scheduled'&&n&&n.path.includes(station)&&n.path.indexOf(station)<n.path.length-1&&n.path.at(-1)===t.plan[0].id;const reversed=t.plan.slice(0,idx+1).reverse();const reverseStops=reversed.filter(p=>p.stop).map(p=>p.id);const start=Math.max(this.time+TURN,t.arrival+TURN);t.turnReady=start;t.returnSynthetic=!canUse;t.fullDestination=null;t.headsign=null;t.endAt=null;t.track=null;
 if(!canUse&&reversed.length>1){const plan=makePlan(reversed.map(p=>p.id),reverseStops,t.type,start);const id='R'+(++this.returnSerial);const q={id,name:t.name+' ↩',type:t.type,line:t.line,plan,original:plan.map(p=>({...p})),idx:0,station,phase:'awaitingReturn',ready:start,arrival:start,delay:0,reason:'',causes:[],start,origin:station,destination:plan.at(-1).id,rerouted:false,previous:t.id,next:null,actual:{},cancelledStops:[],vehicle:t.vehicle,returnOf:t.id,wingDone:true};this.registry.set(id,q);this.trains.push(q);this.note(q.name+' · Modell-Rückfahrt ab '+fmt(start));}
 t.cancelledStops=t.original.slice(t.original.findIndex(p=>p.id===t.station)+1).filter(p=>p.stop).map(p=>p.id);t.plan=t.plan.slice(0,t.idx+1);t.destination=t.station;t.turned=true;t.phase='cancelled';t.finished=this.time;t.actual[t.station]={...(t.actual[t.station]||{}),arr:t.arrival};this.note(t.name+' endet vorzeitig in '+stations[t.station]+'; Rückfahrt wird dort beginnen');}
 releaseWaiting(){for(const t of this.trains){if(t.phase!=='awaiting')continue;if(t.preparationUntil>this.time){this.cause(t,t.preparationReason||'Verspätete Bereitstellung des Zuges');this.delay(t);continue;}const prev=this.registry.get(t.previous);this.rebaseShortReturn(t,prev);t.delay=Math.max(0,this.time-t.plan[0].dep);if(prev&&prev.vehicle)t.vehicle=prev.vehicle;if(!prev){t.previous=null;t.vehicle='Fzg '+t.id;t.phase='station';t.ready=Math.max(t.start,this.time)+(t.plan[0].userHold||0);t.arrival=this.time;t.actual[t.station]={arr:this.time};this.note(t.name+' beginnt einen neuen Modellumlauf');continue;}if(!['finished','cancelled'].includes(prev.phase)){const plannedTurn=prev.returnMode==='scheduled'&&prev.turnAt&&t.original.some(p=>p.id===prev.turnAt)?prev.turnAt:null;const p=plannedTurn?t.original.find(p=>p.id===plannedTurn):t.original[0];const prevTarget=plannedTurn?prev.plan.find(q=>q.id===plannedTurn):prev.plan.at(-1);t.pendingTurn=plannedTurn;if(!t.shortReturn)t.cancelledStops=plannedTurn?t.original.slice(0,t.original.indexOf(p)).filter(q=>q.stop).map(q=>q.id):[];t.delay=Math.max(0,this.time-p.dep,(prevTarget?.arr??this.time)+prev.delay+TURN-p.dep);if(t.delay)this.cause(t,prev.reason==='Notarzteinsatz auf der Strecke'&&this.events.some(e=>e.reason===prev.reason&&e.end>this.time)?prev.reason:'Verspätung aus vorheriger Fahrt');
 continue;}
 if(prev.phase==='cancelled'&&!prev.turned&&!prev.returnSynthetic&&(!prev.vehicle||prev.station!==t.station)){if(t.origin==='KO'&&/^RE\s*(1|11)$/i.test(t.line)){t.vehicle=null;this.markCancelled(t,'Zugteil der Vorleistung nicht verfügbar');continue;}t.previous=null;t.vehicle='Ersatzfzg '+t.id;t.vehicleState='Ersatzbereitstellung (Modellannahme)';t.ready=Math.max(t.start,prev.finished??this.time)+(t.plan[0].userHold||0);if(this.time<t.ready||!this.assignTrack(t,t.station)){t.previous=prev.id;continue;}t.phase='station';t.arrival=this.time;t.actual[t.station]={arr:this.time};this.note(t.name+' · Ersatzfahrzeug bereitgestellt (Modell)');continue;}
 if(prev.returnSynthetic){t.vehicle=null;this.markCancelled(t,'Fahrzeug auf disponierter Rückfahrt');continue;}if(prev.turned&&!t.turnedFrom){const idx=t.plan.findIndex(p=>p.id===prev.station);if(idx<0){t.vehicle=null;this.markCancelled(t,'Fahrzeug nicht am vorgesehenen Startort');continue;}t.cancelledStops=t.plan.slice(0,idx).filter(p=>p.stop).map(p=>p.id);t.plan=t.plan.slice(idx);if(!t.plan[0].stop){t.plan[0].stop=true;t.plan[0].extraCall=true;t.plan[0].extraDwell=2;(t.extraCalls??=[]).push(t.plan[0].id);}t.station=t.plan[0].id;t.origin=t.station;t.turnedFrom=prev.id;}else if(!prev.turned&&prev.station!==t.station){t.vehicle=null;this.markCancelled(t,'Fehlendes Fahrzeug');continue;}t.pendingTurn=null;if(prev.vehicleState)prev.vehicleState='Wieder eingesetzt (Modell)';t.ready=Math.max(t.plan[0].dep,prev.turnReady??(prev.finished+TURN))+(t.plan[0].userHold||0);t.arrival=Math.max(t.plan[0].arr,prev.turnReady??(prev.finished+TURN));t.delay=Math.max(0,t.ready-t.plan[0].dep,this.time-t.plan[0].dep);if(t.delay)this.cause(t,'Verspätung aus vorheriger Fahrt');if(this.time<t.ready)continue;if(!this.assignTrack(t,t.station))continue;t.phase='station';t.actual[t.station]={arr:this.time};if(t.delay)this.cause(t,'Verspätung aus vorheriger Fahrt');this.note(t.name+' übernimmt '+(t.vehicle||'Fahrzeug')+(t.delay?' mit +'+t.delay+' min':' pünktlich'));}}
 step(){const nextDay=Math.floor((this.time+1)/1440);if(this.calendar&&!this.calendar.days[this.dateFor(nextDay)]){this.exhausted=true;return;}this.time++;this.spawn();for(const t of this.trains){if(t.phase==='awaitingReturn'&&this.time>=(t.availableAt??t.ready)&&this.assignTrack(t,t.station)){t.phase='station';t.arrival=this.time;t.actual[t.station]={arr:this.time};}if(t.phase==='station'&&!t.coupledTo&&!Number.isInteger(t.track))this.assignTrack(t,t.station);}for(const t of this.trains)if(t.fault&&t.fault.end<=this.time)this.clearFault(t);this.generateEvents();this.applyAutoEnds();for(const e of this.events)if(e.end===this.time)this.note('Störung beendet: '+e.reason);
 for(const t of this.trains.filter(q=>q.phase==='moving'&&!q.coupledTo).sort((a,b)=>Number(this.workSection(b.seg))-Number(this.workSection(a.seg))||b.progress-a.progress)){if(t.fault){this.cause(t,t.fault.reason);this.delay(t);continue;}const a=this.active(t.seg);const closure=a.find(e=>e.kind==='closed');if(closure){this.cause(t,closure.reason);this.delay(t);continue;}const factor=this.slowFactor(a);const peers=this.trains.filter(q=>q!==t&&q.phase==='moving'&&!q.coupledTo&&q.seg===t.seg);const ahead=peers.filter(q=>q.from===t.from&&q.depart<t.depart&&q.id!==t.virtualPass);const failed=ahead.find(q=>q.fault);if(!t.virtualPass&&failed&&failed.fault.reason==='Technische Störung am Zug'&&ahead.length===1&&peers.every(q=>q.from===t.from&&!q.virtualPass)&&!a.some(x=>x.kind==='limited'&&x.sourceTrainId!==failed.id)&&failed.fault.end-this.time>=5){t.virtualPass=failed.id;t.passWaitUntil=this.time+4;this.cause(t,'Technische Störung an einem anderen Zug');this.note(t.name+' · virtuelles Ausweichen mit zusätzlicher Fahrzeit');}if(t.passWaitUntil>this.time){t.blockedByFault=true;this.delay(t);continue;}const blocking=ahead.filter(q=>q.id!==t.virtualPass);const cap=blocking.length?Math.max(t.progress,Math.min(...blocking.map(q=>q.progress))-this.separation(t)):1;t.progress=Math.min(1,cap,t.progress+factor/t.runtime);t.blockedByFault=false;if(cap<1&&t.progress>=cap){const q=blocking.find(q=>q.fault||q.blockedByFault)||blocking[0];t.blockedByFault=!!(q.fault||q.blockedByFault);this.cause(t,this.blockerReason(q));}if(factor<1)this.cause(t,a.find(e=>e.kind==='slow').reason);this.delay(t);if(t.progress>=1-1e-8){if(!this.assignTrack(t,t.to)){t.progress=0.999;continue;}t.virtualPass=null;t.passWaitUntil=null;t.blockedByFault=false;t.idx++;t.station=t.plan[t.idx].id;t.arrival=this.time;t.actual[t.station]={arr:this.time};t.seg=null;t.phase='station';const p=t.plan[t.idx];t.delay=Math.max(0,this.time-p.arr);if(this.finishShortWing(t))continue;if(t.turnAt===t.station&&!t.coupledPartner){this.executeReturn(t);continue;}if(t.endAt===t.station&&!t.coupledTo){this.executeEnd(t);continue;}if(t.idx===t.plan.length-1){this.finish(t);continue;}t.ready=Math.max(p.dep,this.time+this.dwell(t,p));this.delay(t);}}
 this.syncWings();this.releaseWaiting();this.prepareWings();this.applyAutoEnds();
 const waiting=this.trains.filter(t=>t.phase==='station'&&!t.coupledTo).sort((a,b)=>a.ready<=this.time&&b.ready<=this.time&&this.settings?Number(this.finalLeg(b))-Number(this.finalLeg(a))||this.priority(b)-this.priority(a)||a.ready-b.ready||a.start-b.start||a.id.localeCompare(b.id):a.ready-b.ready||a.start-b.start||a.id.localeCompare(b.id));
 for(const t of waiting){if(!Number.isInteger(t.track)&&!this.assignTrack(t,t.station)){this.delay(t);continue;}if(t.fault){this.cause(t,t.fault.reason);this.delay(t);continue;}if(this.finishShortWing(t))continue;if(t.turnAt===t.station){if(this.executeReturn(t))continue;this.delay(t);continue;}if(t.endAt===t.station&&!t.coupledTo){this.executeEnd(t);continue;}if(t.splitWaitFor){const front=this.registry.get(t.splitWaitFor);if(front&&front.phase==='station'&&front.station===t.station){this.cause(t,'Warten auf vorderen Zugteil (Modell)');this.delay(t);continue;}t.splitWaitFor=null;if(t.reason==='Warten auf vorderen Zugteil (Modell)')t.reason='';}if(t.preparationUntil>this.time){this.cause(t,t.preparationReason||'Verspätete Bereitstellung des Zuges');this.delay(t);continue;}if(t.coupleWait||t.ready>this.time){if(t.plan[t.idx]?.userHold&&t.plan[t.idx]?.userHoldReason)this.cause(t,t.plan[t.idx].userHoldReason);this.delay(t);continue;}const a=t.plan[t.idx].id,b=t.plan[t.idx+1]?.id;if(!b){t.phase='finished';t.finished=this.time;continue;}const id=key(a,b),ev=this.active(id),dir=a+'>'+b;const others=this.trains.filter(q=>q.phase==='moving'&&!q.coupledTo&&q.seg===id);const same=others.filter(q=>q.from===a);const limit=ev.some(e=>e.kind==='limited');const closed=ev.find(e=>e.kind==='closed');const gap=limit?5:(this.calendar?2:3);
 if(closed){this.cause(t,closed.reason);this.delay(t);continue;}
 const stopped=others.filter(q=>q.fault),fault=same.find(q=>q.fault),blockedTrain=stopped.length===1?stopped[0]:null;const pass=!!blockedTrain&&blockedTrain.fault.reason==='Technische Störung am Zug'&&others.length===1&&!blockedTrain.virtualPass&&!ev.some(e=>e.kind==='limited'&&e.sourceTrainId!==blockedTrain.id)&&blockedTrain.fault.end-this.time>=5;if(!this.arrivalRoom(t,b,a,true)){this.cause(t,'Warten auf freies Bahnhofsgleis');this.delay(t);continue;}const express=this.workBoundary(a)||this.workBoundary(b)?null:this.holdForExpress(t,a,b);if(express){if(t.overtakeBy!==express.id)this.note(t.name+' · wartet in '+stations[a]+' auf '+express.name+' (Modellüberholung)');t.overtakeBy=express.id;this.cause(t,'Vorfahrt eines anderen Zuges');this.delay(t);continue;}const entryRun=Math.max(1,t.plan[t.idx+1].runtimeFromPrev??(t.plan[t.idx+1].arr-t.plan[t.idx].dep));const tooClose=!pass&&same.some(q=>q.progress+1e-8<this.separation({runtime:entryRun}));if(tooClose||(fault&&!pass)||others.some(q=>q.virtualPass)||(limit&&others.length>0&&!pass)||same.length>=(this.calendar?Math.max(3,Math.ceil(Math.max(...same.map(q=>q.runtime||1),t.plan[t.idx+1].arr-t.plan[t.idx].dep)/gap)+1):3)||this.time-(this.lastEntry[dir]??-99999)<gap){this.cause(t,fault||others.some(q=>q.virtualPass)||same.some(q=>q.blockedByFault)?'Technische Störung an einem anderen Zug':limit?(ev.find(e=>e.kind==='limited')?.reason||'Eingeschränkte Kapazität'):(same.find(q=>q.reason==='Notarzteinsatz auf der Strecke'&&this.events.some(e=>e.reason===q.reason&&e.end>this.time))?'Notarzteinsatz auf der Strecke':'Verspätung eines vorausfahrenden Zuges'));this.delay(t);continue;}if(pass){t.virtualPass=blockedTrain.id;this.cause(t,'Technische Störung an einem anderen Zug');this.note(t.name+' · virtuelles Ausweichen mit zusätzlicher Fahrzeit');}
 t.overtakeBy=null;t.track=null;t.trackWait=false;t.phase='moving';t.from=a;t.to=b;t.seg=id;t.progress=0;t.depart=this.time;t.actual[a]={...(t.actual[a]||{}),dep:this.time};t.runtime=this.runningTime(t,t.idx,this.time)+(t.virtualPass?4:0);this.lastEntry[dir]=this.time;this.delay(t);}
 this.syncWings();this.trains=this.trains.filter(t=>!['finished','cancelled'].includes(t.phase)||this.time-(t.finished??this.time)<240);}
 advance(n){for(let i=0;i<n&&!this.exhausted;i++)this.step();}
 canCancelService(t){return !!t&&!t.coupledTo&&!t.coupledPartner&&['station','awaiting','awaitingReturn'].includes(t.phase)&&t.idx===0;}
 returnTrip(t){const n=t?.next&&this.templateFor(t.next);return n&&n.path[0]===t.original.at(-1).id&&n.path.at(-1)===t.original[0].id?t.next:null;}
 markCancelled(t,reason='Fahrt fällt aus'){if(t.wing&&!this.replacementWings?.has(t.id)){this.releasedWings.add(t.wing.leaderId);const q=this.registry.get(t.wing.partnerId);if(q&&!q.coupledTo&&!q.coupledPartner){q.wingDone=true;q.coupleWait=false;if(['Warten auf Zugteil','Bereitstellung des Zugverbands'].includes(q.reason))q.reason='';}t.wingDone=true;t.coupleWait=false;}t.wingDone=true;t.coupleWait=false;t.phase='cancelled';t.fullCancellation=true;t.finished=this.time;t.cancelledStops=t.original.filter(p=>p.stop).map(p=>p.id);t.track=null;t.trackWait=false;t.fault=null;this.cause(t,reason);this.pendingCancellations.set(t.id,reason);this.note(t.name+' · '+reason);}
 cancelService(t,pair=false){if(!this.canCancelService(t))return false;const returnId=pair?this.returnTrip(t):null;if(pair&&!returnId)return false;const q=returnId&&this.registry.get(returnId);if(q&&!this.canCancelService(q))return false;const anchor=t.phase==='awaiting'?t.previous:t.id;this.markCancelled(t,'Fahrt fällt vollständig aus');if(returnId){this.pendingCancellations.set(returnId,'Rückfahrt fällt vollständig aus');if(q)this.markCancelled(q,'Rückfahrt fällt vollständig aus');const w=this.wingFor(returnId);if(w){this.releasedWings.add(w.leaderId);const partner=this.registry.get(w.partnerId);if(partner&&!partner.coupledTo&&!partner.coupledPartner){partner.wingDone=true;partner.coupleWait=false;}}const m=/^D(-?[0-9]+)-([0-9]+)$/.exec(returnId);const next=m&&this.dayPlan(Number(m[1])).links.next[Number(m[2])];if(next!==null&&next!==undefined){const id='D'+m[1]+'-'+next,p=this.templateFor(id);if(p?.path[0]===t.original[0].id&&anchor){this.resumePrevious.set(id,anchor);const live=this.registry.get(id);if(live&&live.phase==='awaiting')live.previous=anchor;}}}return true;}
 cancel(t,allowTurn=true){if(t.phase!=='station'||t.coupledTo||t.coupledPartner||t.fault)return false;const n=this.templateFor(t.next);if(allowTurn&&n&&n.path.includes(t.station)&&n.path.indexOf(t.station)<n.path.length-1&&n.path.at(-1)===t.plan[0].id&&this.turnTargets(t).some(p=>p.id===t.station))return this.planReturn(t,t.station,'scheduled');if(t.coupleWait)this.releaseWing(t);t.phase='cancelled';t.finished=this.time;t.cancelledStops=t.original.slice(t.original.findIndex(p=>p.id===t.station)+1).filter(p=>p.stop).map(p=>p.id);t.plan=t.plan.slice(0,t.idx+1);t.destination=t.station;t.fullDestination=null;t.headsign=null;this.note(t.name+' endet vorzeitig in '+stations[t.station]);return true;}
 reroute(t){const alt=this.alternative(t);if(!alt)return false;const old=t.plan,head=old.slice(0,t.idx+1),tail=old.slice(alt.j).map(p=>({...p}));let at=head.at(-1).dep;const middle=[];for(let i=1;i<alt.path.length-1;i++){const run=travel(alt.path[i-1],alt.path[i],t.type);at+=run;middle.push({id:alt.path[i],arr:at,dep:at,stop:false,runtimeFromPrev:run});}tail[0].runtimeFromPrev=travel(alt.path.at(-2),alt.path.at(-1),t.type);t.skipped=[...new Set([...(t.skipped||[]),...old.slice(t.idx+1,alt.j).filter(p=>p.stop).map(p=>p.id)])];t.plan=[...head,...middle,...tail];t.rerouted=true;t.detourDelta=alt.delta;this.cause(t,'Umleitung des Zuges');this.note(t.name+' · Modellumleitung, Fahrzeitdifferenz ca. '+(alt.delta>=0?'+':'')+alt.delta+' min');return true;}
 get activeTrains(){return this.trains.filter(t=>!t.coupledTo&&(t.phase==='moving'||t.phase==='station'));}
}
const delayScale=[{"min":0,"label":"0–4 min","color":"#63e1b1"},{"min":5,"label":"5–14 min","color":"#f5e642"},{"min":15,"label":"15–29 min","color":"#ffb347"},{"min":30,"label":"30–59 min","color":"#f97316"},{"min":60,"label":"60–119 min","color":"#ef233c"},{"min":120,"label":"120–179 min","color":"#a78bfa"},{"min":180,"label":"ab 180 min","color":"#e879f9"}];const delayColor=n=>{const value=Math.max(0,Number(n)||0);for(let i=delayScale.length-1;i>=0;i--)if(value>=delayScale[i].min)return delayScale[i].color;return delayScale[0].color;};
const api={incidentKind,delayScale,delayColor,Engine,stations,segments,fast,rhine,routes,mosel,saar,pfalz,lux,west,southRhine,rightNorth,rightAirport,rightSouth,rightBridge,horchheimLink,wiesbadenBypass,rightRoutes,mainzWiesbaden,reasons,templates,rightDemoTemplates,fmt,key,makePlan,planFor,nameFor,validateImport,linkTrips,linkWings,normalizeTrip,TURN};if(typeof module!=='undefined')module.exports=api;else root.Rail=api;
})(globalThis);