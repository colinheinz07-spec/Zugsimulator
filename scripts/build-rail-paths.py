#!/usr/bin/env python3
"""Generate display-only route polylines from public OSM data for the existing simulated corridors.
No other railway segments are exported. Unmatched sections remain explicitly approximate.
"""
import json, math, heapq, subprocess, urllib.request, urllib.parse
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def distance(a,b):
    return math.hypot((a[0]-b[0])*111.2,(a[1]-b[1])*111.2*math.cos(math.radians((a[0]+b[0])/2)))
def model():
    js="""const fs=require('fs');const R=require('./engine.js'),G=require('./geo-map.js');global.window={};eval(fs.readFileSync('data/map-geometry.js','utf8'));const {points}=G.coordinates(R,window.RAIL_GEO);console.log(JSON.stringify({segments:Object.values(R.segments),stations:points}));"""
    return json.loads(subprocess.check_output(['node','-e',js],cwd=ROOT))
def graph_from(data):
    nodes,graph={},{}
    for w in data.get('elements',[]):
        if w.get('type')!='way': continue
        coords=w.get('geometry',[]); ids=w.get('nodes',[])
        if len(coords)!=len(ids) or any(not p for p in coords):continue
        tags=w.get('tags',{})
        fast=tags.get('highspeed')=='yes'
        for i,p in zip(ids,coords):nodes[i]=(p['lat'],p['lon'])
        for a,b in zip(ids,ids[1:]):
            d=distance(nodes[a],nodes[b])
            if d<=0:continue
            graph.setdefault(a,[]).append((b,d,fast))
            graph.setdefault(b,[]).append((a,d,fast))
    return nodes,graph
def route(start,end,nodes,graph,fast):
    # Match platform-area coordinates to nearby vertices, without fabricating connector geometry.
    def near(p):
        return sorted((distance(p,q),n) for n,q in nodes.items() if abs(p[0]-q[0])<.009 and abs(p[1]-q[1])<.014 and n in graph)[:12]
    starts=[(d,n) for d,n in near(start) if d<=.65]
    targets={n:d for d,n in near(end) if d<=.65}
    if not starts or not targets:return None
    dist={};prev={};heap=[]
    for d,n in starts:
        dist[n]=3*d;prev[n]=None;heapq.heappush(heap,(3*d,n))
    best=math.inf;goal=None
    straight=distance(start,end)
    cap=max(5,straight*3.5+3)
    while heap:
        cost,n=heapq.heappop(heap)
        if cost!=dist.get(n):continue
        if cost>min(best,cap*2.5):break
        if n in targets and cost+3*targets[n]<best:
            best=cost+3*targets[n];goal=n
        for to,d,high in graph[n]:
            weight=d*(1 if high==fast else (1.7 if fast else 2.2))
            new=cost+weight
            if new<dist.get(to,math.inf):
                dist[to]=new;prev[to]=n;heapq.heappush(heap,(new,to))
    if goal is None:return None
    out=[]
    while goal is not None:
        out.append(nodes[goal]);goal=prev[goal]
    out.reverse()
    length=sum(distance(a,b) for a,b in zip(out,out[1:]))
    if len(out)<2 or length>cap or length<straight*.5:return None
    # Generalized passenger-map polyline, not a physical track plan.
    # Preserve endpoints and major bends, remove fine-grained alignment details.
    def simplify(seq,tolerance=.075):
        if len(seq)<=2:return seq
        a,b=seq[0],seq[-1]
        scale=math.cos(math.radians((a[0]+b[0])/2))
        dx=(b[0]-a[0])*111.2;dy=(b[1]-a[1])*111.2*scale
        def deviation(p):
            x=(p[0]-a[0])*111.2;y=(p[1]-a[1])*111.2*scale
            t=max(0,min(1,(x*dx+y*dy)/max(1e-12,dx*dx+dy*dy)))
            return math.hypot(x-t*dx,y-t*dy)
        k=max(range(1,len(seq)-1),key=lambda i:deviation(seq[i]))
        if deviation(seq[k])<=tolerance:return [a,b]
        return simplify(seq[:k+1],tolerance)[:-1]+simplify(seq[k:],tolerance)
    return [[round(a,4),round(b,4)] for a,b in simplify(out)]
def main():
    m=model();stations=m['stations'];segments=m['segments']
    vals=list(stations.values())
    bbox=(min(p[0] for p in vals)-.14,min(p[1] for p in vals)-.14,max(p[0] for p in vals)+.14,max(p[1] for p in vals)+.14)
    query='[out:json][timeout:120];way["railway"="rail"]["service"!~"yard|siding|spur"]('+','.join(str(round(x,5)) for x in bbox)+');out geom;'
    req=urllib.request.Request('https://overpass-api.de/api/interpreter',data=urllib.parse.urlencode({'data':query}).encode(),headers={'User-Agent':'Zugsimulator display geometry import / public OSM data'})
    with urllib.request.urlopen(req,timeout=160) as f:data=json.load(f)
    if data.get('remark'):raise RuntimeError(data['remark'])
    nodes,graph=graph_from(data)
    target=ROOT/'data'/'rail-paths.json'
    old=json.loads(target.read_text()).get('paths',{}) if target.exists() else {}
    paths={};missing=[]
    for s in segments:
        if s['id'] in old:
            paths[s['id']]=old[s['id']]
            continue
        a,b=stations.get(s['a']),stations.get(s['b'])
        p=route(a,b,nodes,graph,s['type']=='Schnellfahrstrecke') if a and b else None
        if p:paths[s['id']]=p
        else:missing.append(s['id'])
    if not paths:raise RuntimeError('No valid paths found; existing data not overwritten')
    payload={'source':'OpenStreetMap contributors','license':'ODbL 1.0','source_url':'https://www.openstreetmap.org/copyright','method':'Automated passenger corridor map matching; not surveyed or operational track assignments','paths':paths}
    target.write_text(json.dumps(payload,ensure_ascii=False,separators=(',',':'))+'\n')
    print(f'{len(paths)}/{len(segments)} model sections with display geometry; {len(missing)} not matched in this run.')
if __name__=='__main__':main()
