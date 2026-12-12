const assert=require('node:assert/strict'),production=require('./engine.js');
// Keep regression scenarios reproducible without fixing the seed of the actual game.
const R={...production,Engine:class extends production.Engine{constructor(custom=null){super(custom,{seed:712367});}}};
const base=new R.Engine(),blocked=new R.Engine();const id=R.key('K','S');const ev=blocked.incident(id,'Teststörung','closed',90);const inSection=new Map(blocked.activeTrains.filter(t=>t.seg===id).map(t=>[t.id,t.progress]));base.settings.automatic=blocked.settings.automatic=false;base.advance(75);blocked.advance(75);assert(blocked.activeTrains.some(t=>t.phase==='station'&&t.reason==='Teststörung'&&t.delay>0));assert(blocked.activeTrains.filter(t=>t.seg===id).every(t=>inSection.get(t.id)===t.progress),'no new entry or movement during full closure');assert(blocked.activeTrains.reduce((n,t)=>n+t.delay,0)>base.activeTrains.reduce((n,t)=>n+t.delay,0));blocked.clear(ev.id);blocked.advance(60);assert(blocked.trains.some(t=>t.causes.includes('Teststörung')&&t.phase==='moving'));let s=new R.Engine();s.advance(1100);assert(s.time>1440);assert(s.trains.some(t=>t.type==='NJ'));assert(s.activeTrains.every(t=>Number.isFinite(t.delay)&&t.delay>=0));console.log('PASS: closure, delay propagation, reopening, midnight and night services');
// Version 0.8: deterministic simulation controls.
const ops=new R.Engine();ops.settings.automatic=false;const m=ops.activeTrains.find(t=>t.phase==='moving');const pos=m.progress;assert(ops.trainFault(m,'Technische Störung am Zug',5));ops.advance(3);assert.equal(m.progress,pos);ops.advance(3);assert(m.progress>pos||m.phase!=='moving');
const end=new R.Engine();end.settings.automatic=false;const chosen=end.activeTrains.find(t=>end.endTargets(t).some(p=>p.id!==t.station));const dest=end.endTargets(chosen).find(p=>p.id!==chosen.station).id;assert(end.planEnd(chosen,dest));end.advance(200);assert.equal(chosen.phase,'cancelled');assert.equal(chosen.destination,dest);
const wx=new R.Engine();wx.settings.automatic=false;wx.setWeather('snow','Moselstrecke',3,180);wx.advance(180);assert(wx.events.length>0);assert(wx.events.every(e=>R.segments[e.segment].type==='Moselstrecke'));assert.equal(wx.weather,null);
console.log('PASS: train fault/recovery, scheduled termination, regional weather');

const door=new R.Engine();door.settings.automatic=false;const stopped=door.activeTrains.find(t=>t.phase==='station');assert(door.trainFault(stopped,'Türstörung am Zug',7));const place=stopped.station;door.advance(6);assert.equal(stopped.phase,'station');assert.equal(stopped.station,place);assert(door.clearFault(stopped));
const dwell=new R.Engine();dwell.random=()=>.95;const stop={arr:dwell.time-10,dep:dwell.time-5,stop:true};assert.equal(dwell.dwell({type:'RE',causes:[]},stop),2);dwell.settings.traffic='holiday';dwell.random=()=>.1;assert.equal(dwell.dwell({type:'RE',causes:[]},stop),3);
console.log('PASS: door fault, manual recovery and variable dwell');

const dispatch=new R.Engine();dispatch.settings.automatic=false;const dt=dispatch.activeTrains.find(q=>q.plan.some((p,i)=>i>q.idx&&!p.stop&&i<q.plan.length-1));const ep=dt.plan.find((p,i)=>i>dt.idx&&!p.stop&&i<dt.plan.length-1);assert(dispatch.addStop(dt,ep.id,4));assert(dispatch.planReturn(dt,ep.id,'immediate'));dispatch.advance(240);assert(dt.turned);assert.equal(dt.destination,ep.id);assert([...dispatch.registry.values()].some(q=>q.returnOf===dt.id));for(const id of Object.keys(R.stations)){const occ=dispatch.trackOccupants(id);assert(occ.length<=dispatch.trackCapacity(id));assert.equal(new Set(occ.map(q=>q.track)).size,occ.length);}
console.log('PASS: additional calls, return and virtual platform capacity');

// Coupled turns, linked scheduled return and explicit platform saturation.
{
const shared=[...R.mosel].reverse();const north=(branch,line)=>{const path=[...branch,...shared.slice(1)];const stops=[path[0],'TR','KO'];const plan=R.makePlan(path,stops,'RE',0);return {type:'RE',line,name:line,path,stops,start:600-plan.find(p=>p.id==='TR').dep,times:plan.map(p=>[p.arr,p.dep])};};
const sim=new R.Engine([north([...R.saar].reverse(),'RE1'),north(['WB','IG','KC','KH','TS','TR'],'RE11')]);sim.settings.automatic=false;sim.incident(R.key('TR',shared[1]),'Test','closed',400);sim.advance(250);const lead=sim.activeTrains.find(q=>q.coupledPartner&&q.station==='TR');assert(lead);const partner=sim.registry.get(lead.coupledPartner);assert(sim.planReturn(lead,'TR','immediate'));assert(lead.turned&&partner.turned);const returns=[...sim.registry.values()].filter(q=>[lead.id,partner.id].includes(q.returnOf));assert.equal(returns.length,2);assert(returns.some(q=>q.destination==='WB')&&returns.some(q=>q.destination==='SB'));sim.advance(180);assert(returns.every(q=>q.phase==='finished'));
const p={type:'RE',line:'RE test',path:['KO','KM','KG','WI'],stops:['KO','WI'],start:360};const s=new R.Engine([p,{...p,path:[...p.path].reverse(),stops:['WI','KO'],start:410}]);s.settings.automatic=false;const z=s.registry.get('D0-0');assert(s.planReturn(z,'KG','scheduled'));s.advance(100);const follow=s.registry.get('D0-1');assert(follow&&follow.origin==='KG'&&follow.turnedFrom===z.id&&!z.returnSynthetic);
const cap=new R.Engine();const q={id:'X',line:'RE',plan:[{id:'KO'},{id:'K'}],phase:'station',station:'KO',track:1,causes:[]};const r={...q,id:'Y',track:null,causes:[]};cap.trains=[q,r];cap.trackOverrides.KO=1;assert(!cap.assignTrack(r,'KO')&&r.trackWait);cap.trackOverrides.KO=2;assert(cap.assignTrack(r,'KO')&&r.track===2);
}
console.log('PASS: coupled short turn, scheduled return at extra call, station saturation');

{
const shared=[...R.mosel].reverse();
const north=(branch,line,block)=>{const path=[...branch,...shared.slice(1)];const stops=[path[0],'TR','KGD','KO'];const plan=R.makePlan(path,stops,'RE',0);return {type:'RE',line,name:line,block,path,stops,start:600-plan.find(p=>p.id==='TR').dep,times:plan.map(p=>[p.arr,p.dep])};};
const ns=[north([...R.saar].reverse(),'RE1','a'),north(['WB','IG','KC','KH','TS','TR'],'RE11','b')];const terminal=ns[0].start+ns[0].times.at(-1)[0];const ss=ns.map((p,i)=>{const path=[...p.path].reverse();const pl=R.makePlan(path,p.stops,'RE',0);return {...p,block:'return'+i,path,start:terminal+10,times:pl.map(q=>[q.arr,q.dep])};});
const all=[...ns,...ss],links=R.linkTrips(all);assert(links.next[0]===2&&links.next[1]===3,"paired fixed link");
const sim=new R.Engine(all);sim.settings.automatic=false;sim.advance(245);const lead=sim.activeTrains.find(q=>q.coupledPartner);assert(lead,"coupled");assert(sim.planReturn(lead,'KGD','scheduled'),"shared turn");assert(sim.trainFault(lead,'Technische Störung am Zug',75),"late fault");sim.advance(240);const f=sim.registry.get('D0-2'),g=sim.registry.get('D0-3');assert(f&&g&&f.turnedFrom&&g.turnedFrom,"both use actual next trip");assert(f.origin==='KGD'&&g.origin==='KGD',"short origin");assert(f.actual.KGD.dep>=lead.finished+10,"turnaround");assert(f.vehicle===lead.vehicle,"same vehicle");assert(f.causes.includes('Verspätung aus vorheriger Fahrt'),"cause");
}
console.log('PASS: coupled scheduled short turn and inherited delay');

{
const slowSpec={type:'RB',line:'RB Test',name:'RB',path:['K','S','M'],stops:['K','M'],start:360,times:[[0,0],[20,20],[40,40]]},fastSpec={...slowSpec,type:'ICE',line:'ICE Test',name:'ICE',start:364,times:[[0,0],[8,8],[16,16]]};
const o=new R.Engine([slowSpec,fastSpec]);o.settings.automatic=false;o.advance(5);const slow=o.registry.get('D0-0'),quick=o.registry.get('D0-1');assert(slow&&quick,'both trains');assert(o.trainFault(slow,'Technische Störung am Zug',50));o.advance(30);assert(quick.causes.includes('Technische Störung an einem anderen Zug'),'secondary cause');assert(quick.actual.M||quick.station==='S','virtual pass completes');
const s=new R.Engine([{...slowSpec,start:361},{...fastSpec,start:361}]);s.settings.automatic=false;s.advance(4);const local=s.registry.get('D0-0'),express=s.registry.get('D0-1');assert(express.actual.K.dep<=local.actual.K?.dep||local.phase==='station','express departs first');
}
console.log('PASS: abstract passing, secondary delay reason and train priority');

{
const p={type:'RE',line:'RE Test',name:'RE',path:['K','S','M'],stops:['K','M'],start:340,times:[[0,0],[30,30],[60,60]]};
const day='2026-12-06',prior='2026-12-05';const c=new R.Engine({date:day,days:{[day]:{trips:[p]},[prior]:{trips:[p]}}});assert.equal(c.time,360);assert.equal(c.activeTrains.length,1);assert.equal(c.activeTrains[0].delay,0);assert.equal(c.activeTrains[0].phase,'moving');assert.equal(c.activeTrains[0].id,'D0-0');assert.equal(c.registry.get('D-1-0').phase,'finished');assert.equal(c.trains.length,1);assert.equal(new Set([0,5,15,30,60,120,180].map(R.delayColor)).size,7);
}
console.log('PASS: calendar snapshot without historical backlog and shared delay colors');

{
const p={type:'NJ',line:'NJ',name:'Nightjet',path:['K','S','M'],stops:['K','M'],start:1435,times:[[0,0],[20,20],[40,40]]};const date='2026-12-14';const x=new R.Engine({date,startMinute:0,days:{[date]:{trips:[]},'2026-12-13':{trips:[p]}}});assert.equal(x.time,0);assert(x.activeTrains.some(q=>q.type==='NJ'&&q.phase==='moving'));x.settings.automatic=false;x.setWeather('snow','all',4,60);x.advance(45);assert(x.events.filter(q=>q.weather).length>5);assert(x.events.some(q=>q.weather&&q.reason==='Schneefall'));x.stopWeather();assert.equal(x.weather,null);const y=new R.Engine({date,startMinute:1439,days:{[date]:{trips:[]}}});y.advance(1);assert(y.exhausted);
}
console.log('PASS: midnight, previous-day Nightjet, extreme simulated snow and calendar limit');

// Regression: published stop names and the cross-corridor passenger service via Ehrang Ort.
{
 const G=require('./tools/gtfs-convert.js');assert.equal(G.station('Burbach Mitte'),'BM');assert.equal(G.station('Trier-Ehrang Ort'),'EO');
 const info={type:'RB',line:'RB 71',name:'RB 71'};
 for(const ids of [["SW","QU","EO","TH","PF","TR","TS","KH","SG","LT","BM","BB","SB","HO"],["HO","SB","BB","BM","LT","SG","KH","TS","TR","PF","TH","EO","QU","SW"],["KO","EO","TH","PF","TR"]]){
  const rows=ids.map((id,i)=>({id,name:R.stations[id],seq:i,arr:600+i*60,dep:600+i*60}));const p=G.convertTrip(rows,info,R);assert(p);assert.equal(p.path[0],ids[0]);assert.equal(p.path.at(-1),ids.at(-1));assert.equal(p.stops.length,ids.length);R.validateImport({date:'2026-12-07',trips:[p]});
 }
}
console.log('PASS: GTFS Burbach alias and full Ehrang Ort passenger routes in both directions');


{
const spec={type:'RB',line:'RB Test',name:'RB',path:['K','S','M'],stops:['K','M'],start:360,times:[[0,0],[20,20],[40,40]]};
const s=new R.Engine([spec,{...spec,line:'RE Test',type:'RE',start:364},{...spec,line:'ICE Test',type:'ICE',start:364,path:['M','S','K'],stops:['M','K']}]);s.settings.automatic=false;s.advance(2);
const t=s.registry.get('D0-0');assert(t&&t.phase==='moving');const id=t.seg,p=t.progress;
assert(s.trainFault(t,'Notarzteinsatz am Zug',30));assert.equal(s.active(id).length,1);const e=s.active(id)[0];assert.equal(e.kind,'closed');assert.equal(e.sourceTrainId,t.id);
assert(s.trainFault(t,'Notarzteinsatz am Zug',35));assert.equal(s.active(id).length,1);s.advance(6);assert.equal(t.progress,p);assert(!s.activeTrains.some(q=>q!==t&&q.seg===id));
const other=s.incident(id,'Feuerwehreinsatz an der Strecke','slow',10);assert.equal(other.kind,'closed');s.clear(e.id);assert(!t.fault);assert.equal(s.active(id).length,1);s.advance(3);assert.equal(t.progress,p);s.clear(other.id);s.advance(1);assert(t.progress>p);
assert(s.trainFault(t,'Technische Störung am Zug',4));assert.equal(s.active(id)[0].kind,'limited');s.advance(4);assert(!t.fault);assert.equal(s.active(id).length,0);
assert.equal(R.incidentKind('Oberleitungsstörung','slow'),'limited');assert.equal(R.incidentKind('Reparatur an der Oberleitung','closed'),'closed');
}
console.log('PASS: linked medical closure, independent fire closure, recovery, technical restriction');


 // Regression for fictional overtaking and separation. Station capacities are synthetic.
 {
 const slow={type:'RB',line:'RB Test',name:'RB',path:['K','S','M','L'],stops:['K','S','M','L'],start:360,times:[[0,0],[10,12],[30,31],[50,50]]};
 for(const [localType,fastType] of [['RB','RE'],['RE','ICE']]){
 const fast={...slow,type:fastType,line:fastType+' Test',name:fastType,start:365,stops:['K','L'],times:[[0,0],[9,9],[17,17],[25,25]]};
 const e=new R.Engine([{...slow,type:localType,line:localType+' Test',name:localType},fast]);e.settings.automatic=false;e.trackOverrides.S=3;e.random=()=>.95;e.advance(60);
 const a=e.registry.get('D0-0'),b=e.registry.get('D0-1');assert(a.actual.S.arr<b.actual.S.arr);assert(b.actual.S.dep<a.actual.S.dep);assert(a.causes.includes('Vorfahrt eines anderen Zuges'));assert(a.actual.S.dep>a.plan[1].dep);
 const n=new R.Engine([{...slow,type:localType,line:localType+' Test'},fast]);n.settings.automatic=false;n.trackOverrides.S=2;n.trackOverrides.M=2;n.random=()=>.95;
 for(let i=0;i<60;i++){n.step();const x=n.registry.get('D0-0'),y=n.registry.get('D0-1');if(x?.phase==='moving'&&y?.phase==='moving'&&x.seg===y.seg&&x.from===y.from){const lead=x.depart<y.depart?x:y,follow=lead===x?y:x;assert(lead.progress-follow.progress+1e-8>=n.separation(follow),'abstract spacing');}}
 const c=n.registry.get('D0-0'),d=n.registry.get('D0-1');assert(c.actual.S.dep<=d.actual.S.dep);assert(!c.causes.includes('Vorfahrt eines anderen Zuges'));
 }
 }
 console.log('PASS: approaching RE/ICE, modeled passing location and following distance');


{
const e=new R.Engine();e.settings.automatic=false;e.settings.traffic='normal';e.random=()=>0;
const t={type:'RB',causes:[]};let p={stop:true,arr:e.time-16,dep:e.time-2};
assert.equal(e.dwell(t,p),2);assert.equal(t.causes.length,0);
p={stop:true,arr:e.time-45,dep:e.time-15};assert.equal(e.dwell({type:'NJ',causes:[]},p),5);
assert.equal(e.dwell(t,{...p,protectedDwell:true}),30);
assert.equal(e.dwell(t,{...p,extraCall:true,extraDwell:7}),7);
const mk=(type,run=30)=>({type,line:type+' Test',start:360,plan:[{id:'K',arr:360,dep:360,stop:true},{id:'S',arr:360+run,dep:360+run,stop:true}]});
assert.equal(e.runningTime(mk('NJ',15),0,380),15,'no excess, no recovery');
 const fallback=new R.Engine([]);fallback.settings.automatic=false;assert(fallback.runningTime(mk('NJ',90),0,660)<60,'long night reserve with no comparison sample');assert.equal(fallback.runningTime(mk('NJ',90),0,360),90,'on-time retains schedule');assert.equal(fallback.runningTime(mk('RB',90),0,660),90,'no night fallback for regional service');
const specs=[];for(const type of ['RB','RE','IC'])for(const start of [420,480,540])specs.push({type,line:type+' Test',name:type,path:['K','S'],stops:['K','S'],start,times:[[0,0],[20,20]]});
const r=new R.Engine(specs);r.settings.automatic=false;
assert.equal(r.runningTime(mk('RB',22),0,380),22,'tight local schedule');assert.equal(r.runningTime(mk('RB'),0,380),25);
assert.equal(r.runningTime(mk('RE'),0,380),25);assert.equal(r.runningTime(mk('IC'),0,380),25);
assert.equal(r.runningTime(mk('NJ',60),0,420),27,'long night reserve not capped at five');assert.equal(r.runningTime(mk('NJ',60),0,362),58,'never recover more than lateness');assert.equal(r.runningTime(mk('NJ',60),0,360),60);
assert.equal(r.runningTime(mk('NJ',21),0,420),21,'no usable difference');
assert.equal(r.runningTime({...mk('NJ',60),routeEstimated:true},0,420),60);
const t2={...mk('NJ',60),idx:0,phase:'station',ready:405,arrival:405,actual:{K:{arr:405}}};
const forecast=r.forecast(t2);assert.equal(forecast.S.arr,432);
r.incident(R.key('K','S'),'Test','slow',30);assert.equal(r.runningTime(mk('NJ',60),0,420),60);
}
console.log('PASS: normal passenger load, protected dwell, bounded runtime reserve and propagated forecast');


{
const spec=(name,path,start)=>({type:'RB',line:name,name,path,stops:path,start,times:path.map((_,i)=>[i*8,i*8+(i>0&&i<path.length-1?1:0)])});
const date='2026-12-08';
const trips=[spec('A',['K','S','M','L'],361),spec('B',['L','M','S','K'],361),...Array.from({length:5},(_,i)=>spec('A'+i,['K','S','M','L'],362+i)),...Array.from({length:5},(_,i)=>spec('B'+i,['L','M','S','K'],362+i))];
const e=new R.Engine({date,startMinute:360,days:{[date]:{trips}}});e.settings.automatic=false;e.trackOverrides.S=e.trackOverrides.M=2;
const section=R.key('S','M');e.incident(section,'Bauarbeiten','limited',300);
let completedDuring=0;for(let i=0;i<240;i++){e.step();const moving=e.activeTrains.filter(t=>t.seg===section&&t.phase==='moving');assert(moving.length<=1,'restricted game segment not double booked');for(const id of ['S','M'])assert(e.trackOccupants(id).length<=2);completedDuring=e.trains.filter(t=>t.phase==='finished'&&t.finished<660).length;}
assert.equal(completedDuring,trips.length,'queue drains while construction is still active');
}
console.log('PASS: fictional construction queue drains in both directions without filling receiving stations');

// Live dispatch controls: additive hold, editable extra stop, automatic termination settings.
{const sim=new R.Engine();sim.settings.automatic=false;const train=sim.activeTrains.find(q=>sim.stopTargets(q).some(p=>p.stop&&!p.extraCall)&&!q.wing);const p=sim.stopTargets(train).find(p=>p.stop&&!p.extraCall);assert(!sim.setHold(train,p.id,17));assert(sim.setHold(train,p.id,17,'Warten auf Anschlusszug'));assert.equal(p.userHold,17);assert.equal(p.userHoldReason,'Warten auf Anschlusszug');assert(sim.setHold(train,p.id,0));assert.equal(p.userHold,0);const x=sim.activeTrains.find(q=>sim.stopTargets(q).some(p=>!p.stop)&&!q.wing);const s=sim.stopTargets(x).find(p=>!p.stop);assert(sim.addStop(x,s.id,45));assert(sim.addStop(x,s.id,8));assert.equal(s.extraDwell,8);assert(sim.addStop(x,s.id,0));assert(!s.stop);const ev=sim.incident(R.key('K','S'),'Notarzteinsatz auf der Strecke','slow',120);assert.equal(ev.kind,'closed');assert(sim.configureAutoEnd(ev.id,60,'last',false));assert.equal(ev.autoEnd.minutes,60);assert(sim.configureAutoEnd(ev.id,0));assert.equal(ev.autoEnd,null);console.log('PASS: live dispatch control settings');}

{const sim=new R.Engine();sim.settings.automatic=false;const train=sim.activeTrains.find(q=>q.phase==='moving'&&!q.wing&&q.plan.length-q.idx>=5&&q.plan.slice(q.idx+1,-2).some(p=>p.stop));const i=train.plan.findIndex((p,i)=>i>train.idx&&i<train.plan.length-2&&p.stop),target=train.plan[i].id;const ev=sim.incident(R.key(target,train.plan[i+1].id),'Notarzteinsatz auf der Strecke','closed',120);assert(sim.configureAutoEnd(ev.id,10,'last',false));sim.advance(3);assert(!train.endAt);assert(sim.configureAutoEnd(ev.id,2,'last',false));assert.equal(train.endAt,target);sim.setAutoEndExcluded(train,true);assert(!train.endAt);sim.setAutoEndExcluded(train,false);assert.equal(train.endAt,target);assert(sim.configureAutoEnd(ev.id,0));assert(!train.endAt);assert(sim.configureAutoEnd(ev.id,2,'last',false));sim.advance(60);assert.equal(train.phase,'cancelled');assert.equal(train.destination,target);assert(!train.turned);console.log('PASS: live closure threshold, exclusions, cancellation and actual partial termination');}

// Same timetable, independent event sequences after a normal restart; explicit test seeds remain reproducible.
{const run=(seed)=>{const s=new production.Engine(null,seed===undefined?{}:{seed});s.advance(360);return {seed:s.initialRandomSeed,events:JSON.stringify(s.events.map(e=>[e.start,e.segment,e.reason,e.end-e.start,e.sourceTrainId||null])),log:JSON.stringify(s.log.filter(l=>/Störung:|Zugstörung|Notarzteinsatz|Türstörung|Technische Störung/.test(l.msg)))};};const sameA=run(2026),sameB=run(2026);assert.equal(sameA.events,sameB.events);assert.equal(sameA.log,sameB.log);const fresh=Array.from({length:5},()=>run());assert(new Set(fresh.map(x=>x.seed)).size>1,'ordinary restarts must receive new seeds');assert(new Set(fresh.map(x=>x.events+'|'+x.log)).size>1,'same start time must not repeat identical random disturbances');console.log('PASS: independently seeded event sequences and reproducible opt-in test seeds');}

{const sim=new R.Engine();sim.settings.automatic=false;sim.setWeather('snow','Moselstrecke',3,90);const ids=Object.values(R.segments).filter(s=>s.type==='Moselstrecke');assert(ids.every(s=>sim.active(s.id).some(e=>e.weatherBaseline&&e.end===sim.time+90)));const ev=sim.active(ids[0].id).find(e=>e.weatherBaseline);assert.equal(sim.slowFactor([ev]),.84);sim.clear(ev.id);assert(sim.active(ids[0].id).includes(ev));sim.setWeather('snow','Moselstrecke',2,120);assert(ids.every(s=>sim.active(s.id).some(e=>e.weatherBaseline&&e.end===sim.time+120&&e.speedFactor===.90)));sim.stopWeather();assert(!sim.events.some(e=>e.weatherBaseline&&e.end>sim.time));const closure=sim.incident(ids[0].id,'Betriebseinstellung','slow',30);assert.equal(closure.kind,'closed');assert(sim.editIncident(closure.id,'Betriebseinstellung','closed',5));assert.equal(closure.end,sim.time+5);console.log('PASS: persistent snow baseline and editable closure');}
{const sim=new R.Engine();sim.settings.automatic=false;const train=sim.trains.find(q=>sim.canPrepare(q)&&!q.wing);if(train){assert(sim.setPreparation(train,20));const until=train.preparationUntil;sim.advance(5);assert(!Number.isFinite(train.actual[train.station]?.dep));assert(train.preparationUntil===until);assert(sim.setPreparation(train,0));assert.equal(train.preparationUntil,0);}console.log('PASS: editable preparation delay');}

{const G=require('./tools/gtfs-convert.js');assert.equal(G.station('Bonn-Beuel'),'BBE');assert.equal(G.station('Köln Messe/Deutz'),'KD');assert.equal(G.station('Mainz-Kastel'),'MKA');assert.equal(G.station('Wiesbaden Hbf'),'WIE');const rows=ids=>ids.map((id,i)=>({id,name:R.stations[id],seq:i,arr:360+i*60,dep:360+i*60}));for(const [line,ids] of [['RE 8',['K','KD','TF','BBE','LIN','NEU','KSM','KO']],['RB 27',['K','KD','KAF','TF','BBE','NEU','ENG','VAL','EHR','KO']],['RB 10',['NEU','KSM','KO','NLA','BRA','SGH','RUE','WIE','MKA','FHO','F']]]){for(const path of [ids,ids.slice().reverse()]){const trip=G.convertTrip(rows(path),{type:line.startsWith('RE')?'RE':'RB',line,name:line},R);assert(trip,'right Rhine '+line);assert.equal(trip.path[0],path[0],line);assert.equal(trip.path.at(-1),path.at(-1),line);assert.equal(trip.stops.length,path.length,line);R.validateImport({date:'2026-12-14',trips:[trip]});}}const sim=new R.Engine();sim.settings.automatic=false;sim.setWeather('snow','Rechte Rheinstrecke Nord',3,90);const edges=Object.values(R.segments).filter(s=>s.type==='Rechte Rheinstrecke Nord');assert(edges.every(s=>sim.active(s.id).some(e=>e.weatherBaseline)));assert(!sim.active(R.key('K','S')).length);const demo=new R.Engine([...R.templates,...R.rightDemoTemplates]);demo.settings.automatic=false;demo.advance(180);assert(demo.trains.some(q=>['RE 8','RB 27','RB 10'].includes(q.line)));console.log('PASS: right Rhine import, demo and winter coverage');}

{
 const make=(south,partnerPhase,pending=false)=>{
  const sim=Object.create(R.Engine.prototype),gate=south?'KO':'TR',w={gate,south,partnerId:'part',leaderId:'healthy',shared:[gate]};
  const t={id:'healthy',name:'RE1',wing:w,phase:'station',station:gate,track:1,ready:600,reason:'Warten auf Zugteil',coupleWait:true,causes:[]};
  const q=partnerPhase?{id:'part',phase:partnerPhase,station:'TR',ready:610,causes:[]}:null;
  Object.assign(sim,{time:600,trains:[t],registry:new Map(q?[[t.id,t],[q.id,q]]:[[t.id,t]]),releasedWings:new Set(),pendingCancellations:new Map(pending?[['part','Ausfall']]:[]),note(){},cause(x,why){x.reason=why;}});
  sim.prepareWings();return {t,sim};
 };
 for(const south of [false,true])for(const [phase,pending] of [['cancelled',false],['finished',false],[null,true]]){
  const {t,sim}=make(south,phase,pending);assert(t.wingDone&&!t.coupleWait);assert(sim.releasedWings.has('healthy'));assert.equal(t.ready,600);assert.equal(t.phase,'station');
 }
 {const {t}=make(false,'moving');assert(t.coupleWait&&!t.wingDone,'northbound waits at Trier');}
 {const {t,sim}=make(true,'moving');assert(!t.coupleWait&&t.wingDone,'southbound departs independently at its own readiness');assert(sim.releasedWings.has('healthy'));}
}
console.log('PASS: confirmed missing wing releases healthy service without changing departure time');

 // Pre-start dispatch is persistent, reversible and has a passenger-visible reason.
 {const sim=new R.Engine();sim.settings.automatic=false;const x=sim.upcoming(180)[0],id='D'+x.day+'-'+x.i;
 assert(sim.scheduledDispatch(id,25,''));assert.equal(sim.pendingDispatch.get(id).reason,'Verspätete Bereitstellung des Zuges');assert(sim.scheduledDispatch(id,25,'Verspätetes Personal'));
 assert(sim.scheduledDispatch(id,0,'Personalmangel',true));assert.equal(sim.pendingCancellations.get(id),'Personalmangel');
 assert(sim.scheduledDispatch(id,25,'Verspätetes Personal'));assert(!sim.pendingCancellations.has(id));
 sim.advance(x.start-sim.time);const t=sim.registry.get(id);assert.equal(t.preparationUntil,x.start+25);assert.equal(t.preparationReason,'Verspätetes Personal');
 const future=sim.upcoming(180)[0],fid='D'+future.day+'-'+future.i;assert(sim.scheduledDispatch(fid,0,'Personalmangel',true));sim.advance(future.start-sim.time);assert.equal(sim.registry.get(fid).phase,'cancelled');assert.equal(sim.registry.get(fid).reason,'Personalmangel');
 const q=sim.activeTrains.find(q=>!q.wing&&sim.stopTargets(q).some(p=>p.stop&&!p.extraCall)),p=sim.stopTargets(q).find(p=>p.stop&&!p.extraCall);
 assert(sim.setHold(q,p.id,17,'Anschluss'));assert(sim.displayReasons(q,p.id).includes('Anschluss'));assert(sim.setHold(q,p.id,0));assert(!sim.displayReasons(q,p.id).includes('Anschluss'));
 const ev=sim.incident(R.key('K','S'),'Notarzteinsatz auf der Strecke','slow',120);assert.equal(ev.kind,'closed');assert.equal(ev.reason,'Notarzteinsatz auf der Strecke');
 console.log('PASS: pre-start dispatch, cancellation reasons, planned holds and medical closure wording');}
// Delay alone does not cancel a service.
 {const sim=new R.Engine();sim.settings.automatic=false;sim.setWeather('snow','all',4,600);sim.advance(600);

 assert(![...sim.registry.values()].some(t=>t.fullCancellation&&t.reason==='Ausfall wegen verspäteter Fahrzeugbereitstellung'));
 console.log('PASS: no blanket timed cancellation during ten hours of model snow');}

 // Mainz–Wiesbaden: restore clipped passenger service without overwriting original source records.
 {const p={type:'S',line:'S 8',name:'S8',start:35,path:['MRT','MA','RU','A','F'],stops:['MRT','RU','A','F'],times:[[0,0],[5,5],[11,11],[23,25],[38,39]],fullOrigin:'Wiesbaden Hbf',fullStart:18,unmodeledStart:true};
 const q=R.normalizeTrip(p);assert.equal(q.path.join(','),'WIE,WOS,MNO,MA,MRT,RU,A,F');assert.equal(q.start,18);assert(q.mainzSupplement&&q.routeEstimated);assert(!q.unmodeledStart);assert.equal(p.path.join(','),'MRT,MA,RU,A,F');R.validateImport({date:'2026-12-06',trips:[p]});
 const b={...p,start:47,path:['F','A','RU','MA','MRT'],stops:['F','A','RU','MRT'],times:[[0,0],[12,13],[25,25],[30,30],[36,36]],fullOrigin:'Offenbach(Main)Ost',fullDestination:'Wiesbaden Hbf',fullEnd:104,unmodeledEnd:true};const r=R.normalizeTrip(b);assert.equal(r.path.join(','),'F,A,RU,MRT,MA,MNO,WOS,WIE');assert.equal(r.start+r.times.at(-1)[1],104);assert(!r.unmodeledEnd);R.validateImport({date:'2026-12-06',trips:[b]});
 const G=require('./tools/gtfs-convert.js');assert.equal(G.station('Mainz Nord'),'MNO');for(const path of [R.mainzWiesbaden,[...R.mainzWiesbaden].reverse()]){const rows=path.map((id,i)=>({id,name:R.stations[id],seq:i,arr:360+i*10,dep:360+i*10}));const trip=G.convertTrip(rows,{type:'S',line:'S 8',name:'S8'},R);assert(trip,'S8 passenger route import');assert.equal(trip.path.join(','),path.join(','));}
 console.log('PASS: Mainz–Wiesbaden passenger corridor, S8 source retention and bidirectional import');}


{
 // Synthetic dispatch states: independent return, normal coupling, and recovery on the next service.
 const sim=Object.create(R.Engine.prototype);
 const make=(id,line,station,phase='station')=>({id,name:line,line,type:'RE',station,origin:station,phase,idx:0,track:1,ready:600,start:600,arrival:598,vehicle:'Fzg '+id,reason:'',causes:[],plan:[{id:station,arr:600,dep:600,stop:true},{id:'Z',arr:630,dep:630,stop:true}],actual:{},cancelledStops:[]});
 const t=make('a','RE1','KO'),q=make('b','RE11','KO');
 t.wing={gate:'KO',south:true,shared:['KO'],partnerId:q.id,leaderId:t.id};
 q.wing={...t.wing,partnerId:t.id};
 const reset=()=>Object.assign(sim,{time:600,trains:[t,q],registry:new Map([[t.id,t],[q.id,q]]),releasedWings:new Set(),pendingCancellations:new Map(),note(){},cause(x,why){x.reason=why;},assignTrack(){return true;}});
 reset();sim.prepareWings();assert.equal(t.coupledPartner,q.id);assert.equal(q.coupledTo,t.id);assert.equal(t.ready,600);
 delete t.coupledPartner;delete q.coupledTo;t.wingDone=q.wingDone=false;q.ready=610;
 reset();sim.prepareWings();assert(t.wingDone&&!t.coupleWait&&!t.coupledPartner);assert.equal(t.ready,600);
 const prev=make('in','RE11','TR','cancelled'),back=make('back','RE11','KO','awaiting'),later=make('later','RE11','TR','awaiting');
 prev.finished=580;prev.fullCancellation=true;back.previous=prev.id;back.original=back.plan.map(p=>({...p}));later.previous=back.id;later.original=later.plan.map(p=>({...p}));
 Object.assign(sim,{time:600,trains:[back,later],registry:new Map([[prev.id,prev],[back.id,back],[later.id,later]]),releasedWings:new Set(),pendingCancellations:new Map()});
 sim.releaseWaiting();assert.equal(back.phase,'cancelled');assert.equal(later.phase,'station');assert(later.vehicle.startsWith('Ersatzfzg'));assert(!sim.pendingCancellations.has(later.id));
 const late=make('late','RE1','TR','awaiting'),inbound=make('arriving','RE1','KO','moving');late.previous=inbound.id;late.original=late.plan.map(p=>({...p}));inbound.delay=300;
 Object.assign(sim,{time:900,trains:[late],registry:new Map([[late.id,late],[inbound.id,inbound]]),pendingCancellations:new Map()});
 sim.releaseWaiting();assert.equal(late.phase,'awaiting');assert(late.delay>=300);assert(!sim.pendingCancellations.has(late.id));
 console.log('PASS: independent southbound wing, timely coupling, recovery after missing vehicle and prolonged waiting without cancellation');
}

{
 const spec=(line,path)=>({type:'RE',line,name:line,path,stops:path,start:600});
 const s=new R.Engine([spec('RE1',['K','BR','B','BG','R']),spec('RE2',['K','BR','B','BG','R']),spec('RE1',['R','BG','B','BR','K'])]);s.settings.automatic=false;
 const ev=s.incident(R.key('B','BG'),'Notarzteinsatz auf der Strecke','closed',480);
 assert(s.configureLineEnd(ev.id,'RE1','B','BR',false));assert(s.configureLineEnd(ev.id,'RE1','BG','BG',false));
 assert(!s.configureLineEnd(ev.id,'RE2','B','R',false));
 const future={line:'RE1',phase:'scheduled',idx:0,plan:R.planFor(spec('RE1',['K','BR','B','BG','R']),600)};
 assert.equal(s.previewLineEnd(future).p.id,'BR');assert.equal(s.previewLineEnd({...future,line:'RE2'}),null);
 assert(s.configureLineEnd(ev.id,'RE1','B','B',false));assert.equal(s.previewLineEnd(future).p.id,'B');
 assert(s.configureLineEnd(ev.id,'RE1','B','BR',false));s.advance(300);
 const q=s.registry.get('D0-0');assert.equal(q.destination,'BR');assert.equal(q.phase,'cancelled');assert(s.displayReasons(q).includes(ev.reason));
 assert(!s.registry.get('D0-1').endReason);
 console.log('PASS: immediate per-line directional closure rules, edits, future trains and incident reason');
}

{
 const spec={type:'RE',line:'RE Test',name:'RE Test',path:['K','BR','B'],stops:['K','BR','B'],start:600};
 const s=new R.Engine([spec]);s.settings.automatic=false;
 assert(s.scheduledDispatch('D0-0',30,'Verspätetes Personal'));s.advance(240);
 const t=s.registry.get('D0-0');assert.equal(t.preparationUntil,630);assert(!Number.isFinite(t.actual.K.dep));
 assert(s.setPreparation(t,0));s.advance(1);assert(Number.isFinite(t.actual.K.dep));assert(!s.displayReasons(t).includes('Verspätetes Personal'));
 const b=new R.Engine([spec]);b.settings.automatic=false;const ev=b.incident(R.key('BR','B'),'Brand an der Strecke','closed',480);
 assert(b.configureLineEnd(ev.id,'RE Test','BR','BR',false));assert(b.configureLineEnd(ev.id,'RE Test','BR',null));b.advance(300);assert(!b.registry.get('D0-0').endReason);
 console.log('PASS: resetting previously scheduled preparation after spawn and removing a closure rule');
}

{const sim=new R.Engine();sim.settings.automatic=false;const x=sim.upcoming(180).find(x=>x.p.path.length>3),id='D'+x.day+'-'+x.i;assert(sim.scheduledDispatch(id,0,'Personalmangel',true));const target=sim.replacementTargets(id).at(-1);assert(target);const q=sim.planReplacement(id,target.id,10,'RE 12231');assert(q);assert.equal(q.replacementOf,id);assert.equal(q.name,'RE 12231');assert.equal(q.original[0].id,target.id);assert.equal(q.original.at(-1).id,x.p.path.at(-1));assert.equal(q.phase,'awaitingReturn');assert(!sim.planReplacement(id,target.id,10));assert(!sim.scheduledDispatch(id,0,'',false));sim.advance(10);assert(['station','moving'].includes(q.phase));assert(sim.pendingCancellations.has(id));console.log('PASS: independent replacement service, original cancellation preserved and duplicate prevented');}
{const sim=new R.Engine();sim.settings.automatic=false;const t=sim.activeTrains.find(t=>t.phase==='moving');assert(sim.trainFault(t,'Notarzteinsatz am Zug',20));assert.equal(t.fault.reason,'Notarzteinsatz auf der Strecke');assert.equal(sim.active(t.seg).find(e=>e.sourceTrainId===t.id).reason,'Notarzteinsatz auf der Strecke');console.log('PASS: canonical medical incident reason in train and infrastructure');}

{const p={type:'RE',line:'RE 99',name:'RE 99',path:['K','S'],stops:['K','S'],start:400,times:[[0,0],[30,30]]};for(const [minutes,expected] of [[10,0],[50,10]]){const sim=new R.Engine([p]);sim.settings.automatic=false;const q=sim.cancelWithReplacement('D0-0',minutes,'Testausfall');assert(q);assert.equal(q.plan[0].dep,400);assert.equal(q.plan[1].arr,430);assert.equal(q.delay,expected);assert.equal(q.ready,400+expected);sim.advance(50);assert.equal(q.actual.K.dep,400+expected);assert(sim.pendingCancellations.has('D0-0'));assert(!sim.planReplacement('D0-0','K',0));}console.log('PASS: substitute preserves timetable, early readiness and late readiness');}
{const sim=new R.Engine();sim.settings.automatic=false;const q=sim.activeTrains.find(x=>!x.wing&&!x.coupledTo&&sim.endTargets(x).some(p=>p.stop));const p=sim.endTargets(q).find(p=>p.stop);const replacement=sim.endWithReplacement(q,p.id,10);assert(replacement);assert.equal(replacement.plan[0].dep,q.original.find(x=>x.id===p.id).dep);if(q.phase!=='cancelled'){assert(q.replacementPlanned);assert.equal(sim.clearEnd(q),false);}console.log('PASS: combined early termination and replacement');}

{const shared=[...R.mosel].reverse(),north=(branch,line)=>{const path=[...branch,...shared.slice(1)],stops=[path[0],'TR','KO'],p=R.makePlan(path,stops,'RE',0);return {type:'RE',line,name:line,path,stops,start:600-p.find(x=>x.id==='TR').dep,times:p.map(x=>[x.arr,x.dep])};};const specs=[north([...R.saar].reverse(),'RE1'),north(['WB','IG','KC','KH','TS','TR'],'RE11')];for(const minutes of [10,300]){const s=new R.Engine(specs);s.settings.automatic=false;assert(s.scheduledDispatch('D0-1',0,'Ausfall',true));const q=s.planReplacement('D0-1','TR',minutes);assert(q);if(minutes===10)s.incident(R.key('TR',shared[1]),'Test','closed',400);s.advance(250);const other=s.registry.get('D0-0');assert(other);if(minutes===10){assert(!other.coupleWait);}if(minutes===10)assert(other.coupledPartner===q.id||q.coupledPartner===other.id,'available substitute joins at Trier');else {assert(other.coupleWait&&!other.coupledPartner,'explicitly planned late substitute must hold the other wing');s.advance(100);assert(Number.isFinite(other.actual.TR.dep),'departed after substitute became available');assert(other.actual.TR.dep>=q.availableAt);assert.equal(other.actual.TR.dep,q.actual.TR.dep);}}console.log('PASS: substitute wing at Trier, explicit late substitute must be awaited');}
{const p={type:'NJ',line:'NJ 1',name:'NJ 1',path:['K','S','F'],stops:['K','F'],start:400,times:[[0,0],[20,20],[120,120]]};const s=new R.Engine([p]);s.settings.automatic=false;assert(s.setScheduledStop('D0-0','K',7,'hold','Betriebliche Anordnung'));assert(s.setScheduledStop('D0-0','S',4,'extra'));assert(s.scheduledStopTargets('D0-0').find(p=>p.id==='S').userExtra);s.advance(40);const q=s.registry.get('D0-0');assert.equal(q.plan[0].userHold,7);assert.equal(q.plan[1].extraDwell,4);assert(q.causes.includes('Betriebliche Anordnung'));console.log('PASS: future Nightjet hold and additional call before spawn');}

// Expanded reasons and selectable ICE detours.
{const r=production;const sim=new r.Engine(null,{seed:123});sim.settings.automatic=false;assert(r.eventCatalog.length>=100);const plan=r.makePlan([...r.rhine].reverse(),['F','A','MA','KO','B','K'],'ICE',360);const make=()=>({id:'detour-test',name:'ICE Test',type:'ICE',phase:'station',station:'F',idx:0,plan:plan.map(p=>({...p})),original:plan.map(p=>({...p})),causes:[],reason:'',delay:0,actual:{},destination:'K'});const t=make(),i=sim.detourOptions(t).findIndex(p=>p.label.includes('Montabaur'));assert(i>=0);assert(sim.reroute(t,i,['M']));assert(['MA','KO','B'].every(id=>t.skipped.includes(id)));assert(t.plan.some(p=>p.id==='M'&&p.stop&&p.extraCall));assert(t.plan.some(p=>p.id==='A'&&p.stop));assert.equal(t.plan.at(-1).id,'K');const u=make();assert(sim.reroute(u,i,[]));assert(!u.plan.find(p=>p.id==='M').stop);assert(!sim.detourOptions({...make(),type:'IC'}).length);assert(!sim.detourOptions({...make(),type:'RE'}).length);sim.incident(r.key('L','M'),'Signalstörung','closed',30);assert(!sim.detourOptions(make()).some(p=>p.label.includes('Montabaur')));for(const p of r.eventCatalog){for(let j=0;j<20;j++){const v=sim.sampleEventDuration(p);assert(v>=p.min&&v<=p.max);}}console.log('PASS: incident catalog bounds and ICE-only route with optional stops');}

{const path=production.mosel.slice(production.mosel.indexOf('BU'),production.mosel.indexOf('TR')+1);const spec={type:'RE',line:'RE 1',name:'RE 1 Test',path,stops:['BU','WT','SW','TR'],start:370,times:path.map((p,i)=>[i*4,i*4+(i&&i<path.length-1&&['WT','SW'].includes(p)?1:0)])};const other={...spec,type:'RB',line:'RB Test',name:'RB Test',path:[...path].reverse(),stops:['TR','SW','WT','BU'],start:371,times:path.map((p,i)=>[i*4,i*4])};const s=new production.Engine([spec,other],{seed:123});s.settings.automatic=false;s.advance(13);const t=s.registry.get('D0-0'),u=s.registry.get('D0-1');assert(t&&u);const ev=s.incident(production.key('HE','FO'),'Streckensperrung','closed',150);assert(s.affectedTrains(ev).includes(t));assert(s.affectedTrains(ev).includes(u));assert(s.displayReasons(t).includes('Streckensperrung'));assert(s.displayReasons(u).includes('Streckensperrung'));assert(s.replacementStartTargets(t,'WT').some(p=>p.id==='SW'));assert(!s.endWithReplacement(t,'WT',0,'','BU'));const q=s.endWithReplacement(t,'WT',0,'','SW');assert(q);assert.equal(q.origin,'SW');assert.equal(q.plan[0].dep,t.original.find(p=>p.id==='SW').dep);assert.equal(q.delay,0);assert.equal(t.endAt,'WT');assert(!s.closuresFor(q).length);s.advance(100);assert.equal(t.station,'WT');assert.equal(t.phase,'cancelled');assert(t.cancelledStops.includes('SW'));assert.equal(q.phase,'finished');assert(q.actual.TR);assert(u.phase!=='finished');assert(!s.activeTrains.some(v=>v.seg===ev.segment));assert(s.displayReasons(t).includes('Streckensperrung'));s.clear(ev.id);s.advance(100);assert.equal(u.phase,'finished');console.log('PASS: bidirectional closure, independent substitute beyond blocked section, original cancellation preserved');}

{const shared=[...production.mosel].reverse(),north=(branch,line)=>{const path=[...branch,...shared.slice(1)],stops=[path[0],'TR','KGD','KO'],p=production.makePlan(path,stops,'RE',0);return {type:'RE',line,name:line,path,stops,start:600-p.find(x=>x.id==='TR').dep,times:p.map(x=>[x.arr,x.dep])};};const specs=[north([...production.saar].reverse(),'RE1'),north(['WB','IG','KC','KH','TS','TR'],'RE11')];
for(const replacement of [false,true]){const s=new production.Engine(specs,{seed:712367});s.settings.automatic=false;assert(s.scheduledDispatch('D0-0',0,'Ausfall',true));const q=replacement?s.planReplacement('D0-0','TR',245):null;if(replacement)assert(q);s.advance(242);const other=s.registry.get('D0-1');assert(other);if(replacement){assert(other.coupleWait);assert(!Number.isFinite(other.actual.TR.dep));s.advance(30);assert(other.actual.TR.dep>=q.availableAt);assert.equal(other.actual.TR.dep,q.actual.TR.dep);}else {assert.equal(other.actual.TR.dep,600);assert(!other.coupleWait);}}
for(const south of [false,true]){const trips=south?specs.map(p=>{const path=[...p.path].reverse(),pl=production.makePlan(path,p.stops,'RE',0);return {...p,path,start:400,times:pl.map(q=>[q.arr,q.dep])};}):specs;const s=new production.Engine(trips,{seed:712367});s.settings.automatic=false;let ev;if(!south){ev=s.incident(production.key('TR',shared[1]),'Test','closed',400);s.advance(250);}else for(let i=0;i<200;i++){s.advance(1);if(s.activeTrains.some(t=>t.coupledPartner))break;}const lead=s.activeTrains.find(q=>q.coupledPartner);assert(lead);const partner=s.registry.get(lead.coupledPartner);assert(s.endWithReplacement(lead,'TR',10,'','TR'));const rs=[...s.registry.values()].filter(q=>[lead.id,partner.id].includes(q.replacementOf));assert.equal(rs.length,2);assert(rs.every(q=>q.origin==='TR'));if(ev)s.clear(ev.id);s.advance(400);assert(rs.every(q=>q.phase==='finished'));assert([lead,partner].every(q=>q.phase==='cancelled'));if(south)assert(rs.some(q=>q.destination==='SB')&&rs.some(q=>q.destination==='WB'));else assert.equal(rs[0].actual.TR.dep,rs[1].actual.TR.dep);}
const s=new production.Engine(specs,{seed:712367});s.settings.automatic=false;assert(s.scheduledDispatch('D0-0',0,'Ausfall',true));assert(s.scheduledDispatch('D0-1',0,'Ausfall',true));const a=s.planReplacement('D0-0','TR',230),b=s.planReplacement('D0-1','TR',245);assert(a&&b);s.advance(280);assert(Number.isFinite(a.actual.TR.dep));assert.equal(a.actual.TR.dep,b.actual.TR.dep);assert(a.actual.TR.dep>=b.availableAt);console.log('PASS: RE11 waits for explicit RE1 substitute, both coupled replacements, southbound split and independently planned substitutes');}

{const shared=production.mosel,north=branch=>[...shared,...branch.slice(1)],paths=[north(production.saar),north(['TR','TS','KH','KC','IG','WB','SC','LX'])];const trips=paths.map((path,i)=>{const stops=['KO','TR',path.at(-1)],p=production.makePlan(path,stops,'RE',0);return {type:'RE',line:i?'RE11':'RE1',name:i?'RE11':'RE1',path,stops,start:400,times:p.map(q=>[q.arr,q.dep])};});
for(const role of ['saar','lux']){const s=new production.Engine(trips,{seed:712367});s.settings.automatic=false;s.advance(45);const lead=s.activeTrains.find(q=>q.coupledPartner),partner=s.registry.get(lead?.coupledPartner);assert(lead&&partner,'original pair coupled');assert(s.trainFault(lead,'Technische Störung am Zug',60));const chosen=[lead,partner].find(q=>q.wing.role===role),other=chosen===lead?partner:lead;const due=chosen.original.find(p=>p.id==='TR').dep;assert(s.replacementStartTargets(lead,'TR',false,chosen.id).some(p=>p.id==='TR'));assert(!s.endWithReplacement(lead,'TR',0,'','TR',false,'unknown'));const q=s.endWithReplacement(partner,'TR',0,'','TR',false,chosen.id);assert(q,'single replacement from coupled follower');assert.equal(q.replacementOf,chosen.id);assert.equal(q.origin,'TR');assert.equal(q.delay,0);assert.equal(q.ready,due);assert(q.wingDone&&!q.coupleWait);assert(s.replacementLocked(lead)&&s.replacementLocked(partner));assert(!s.clearEnd(lead)&&!s.clearEnd(partner));assert(!s.planEnd(lead,'TR')&&!s.planEnd(partner,'TR'));assert(!s.planReturn(lead,'TR')&&!s.planReturn(partner,'TR'));assert.equal([...s.registry.values()].filter(x=>[lead.id,partner.id].includes(x.replacementOf)).length,1);s.advance(due-s.time+2);assert.equal(q.actual.TR.dep,due,'replacement departs independently at scheduled time');assert(!Number.isFinite(chosen.actual.TR?.dep));assert(!Number.isFinite(other.actual.TR?.dep));s.advance(350);assert.equal(lead.phase,'cancelled');assert.equal(partner.phase,'cancelled');assert.equal(lead.station,'TR');assert.equal(partner.station,'TR');assert(other.cancelledStops.includes(other.original.at(-1).id));assert.equal(q.phase,'finished');assert.equal(q.destination,chosen.original.at(-1).id);}
const s=new production.Engine(trips,{seed:712367});s.settings.automatic=false;s.advance(45);const lead=s.activeTrains.find(q=>q.coupledPartner),partner=s.registry.get(lead.coupledPartner);assert(s.turnTargets(partner).some(p=>p.id==='TR'));assert(s.planReturn(partner,'TR'));assert(lead.turnAt==='TR'&&partner.turnAt==='TR');assert(s.clearReturn(partner));assert(!lead.turnAt&&!partner.turnAt);console.log('PASS: late southbound pair, single independent substitute for either wing, other wing canceled, follower controls');}
