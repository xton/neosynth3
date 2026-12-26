"""Independent open/short check: union real copper per layer, join through vias/holes, compare with netlist."""
import json,sys,math,collections
from shapely.geometry import Polygon,Point,LineString,box
from shapely.affinity import rotate
from shapely.strtree import STRtree
j=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'dist/index/circuit.json'))
sc={e['source_component_id']:e['name'] for e in j if e['type']=='source_component'}
sp={e['source_port_id']:e for e in j if e['type']=='source_port'}
pp={e['pcb_port_id']:e for e in j if e['type']=='pcb_port'}
nets={e.get('subcircuit_connectivity_map_key'):e['name'] for e in j if e['type']=='source_net'}
S=[]  # (layer, geom, tag, net)
par=[]
def add(l,g,tag=None,net=None):
    S.append((l,g,tag,net)); par.append(len(par)); return len(par)-1
def f(a):
    while par[a]!=a: par[a]=par[par[a]]; a=par[a]
    return a
def u(a,b): par[f(a)]=f(b)
sn={e['source_net_id']:e['name'] for e in j if e['type']=='source_net'}
str_={e['source_trace_id']:nets.get(e.get('subcircuit_connectivity_map_key')) for e in j if e['type']=='source_trace'}
X=[]
AL=['top','inner1','inner2','bottom']
def info(e):
    p=pp.get(e.get('pcb_port_id'))
    if not p: return None,None
    s=sp[p['source_port_id']]; return f"{sc.get(s.get('source_component_id'))}.{s['name']}",nets.get(s.get('subcircuit_connectivity_map_key'))
for e in j:
    t=e['type']
    if t=='pcb_smtpad':
        tag,n=info(e)
        if e['shape']=='polygon': g=Polygon([(p['x'],p['y']) for p in e['points']])
        elif e['shape']=='circle': g=Point(e['x'],e['y']).buffer(e['radius'])
        else:
            w,h=e['width'],e['height']; g=box(e['x']-w/2,e['y']-h/2,e['x']+w/2,e['y']+h/2)
            if e.get('ccw_rotation'): g=rotate(g,e['ccw_rotation'])
        add(e['layer'],g,tag,n)
    elif t in('pcb_plated_hole','pcb_via'):
        tag,n=info(e) if t=='pcb_plated_hole' else (None,sn.get(e.get('source_net_id')) or nets.get(e.get('subcircuit_connectivity_map_key')))
        if e.get('outer_diameter'): g=Point(e['x'],e['y']).buffer(e['outer_diameter']/2)
        else:
            w,h=e.get('outer_width') or e['rect_pad_width'],e.get('outer_height') or e['rect_pad_height']; g=box(e['x']-w/2,e['y']-h/2,e['x']+w/2,e['y']+h/2)
        ids=[add(l,g,tag,n) for l in (AL if t=='pcb_plated_hole' else e['layers'])]
        for i in ids[1:]: u(ids[0],i)
    elif t=='pcb_trace':
        r=e['route']
        for a,b in zip(r,r[1:]):
            if a.get('route_type')=='wire'==b.get('route_type') and a['layer']==b['layer']:
                add(a['layer'],LineString([(a['x'],a['y']),(b['x'],b['y'])]).buffer(max(.05,min(a['width'],b['width'])/2)),None,str_.get(e.get('source_trace_id')) or sn.get(e.get('source_net_id')))
    elif t=='pcb_copper_pour':
        R=lambda r:[(v['x'],v['y']) for v in r['vertices']]
        b=e['brep_shape']; add(e['layer'],Polygon(R(b['outer_ring']),[R(x) for x in b['inner_rings']]).buffer(0),None,sn.get(e['source_net_id']))
for l in AL:
    idx=[i for i,s in enumerate(S) if s[0]==l]; T=STRtree([S[i][1] for i in idx])
    for a,i in enumerate(idx):
        for b in T.query(S[i][1],predicate='intersects'):
            if b>a:
                k=idx[b]; u(i,k)
                if S[i][3] and S[k][3] and S[i][3]!=S[k][3]:
                    c=S[i][1].intersection(S[k][1]).centroid; print('TOUCH',l,S[i][3],S[i][2],'x',S[k][3],S[k][2],(round(c.x,2),round(c.y,2)))
G=collections.defaultdict(lambda:collections.defaultdict(set))
for i,s in enumerate(S):
    if s[2]: G[s[3] or 'nc:'+s[2]][f(i)].add(s[2])
bad=0
for n,c in G.items():
    if len(c)>1 and not n.startswith('nc:'):
        bad+=1; k=sorted(c.values(),key=len,reverse=True); print('OPEN',n,'main',len(k[0]),'| separate:',[sorted(x) for x in k[1:]][:14])
R=collections.defaultdict(set)
for n,c in G.items():
    for r in c: R[r].add(n)
for r,ns in R.items():
    if len(ns)>1: bad+=1; print('SHORT',ns)
print('nets',len([n for n in G if not n.startswith('nc:')]),'problems',bad)
