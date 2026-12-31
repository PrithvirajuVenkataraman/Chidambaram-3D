"""Original AerialView open-top bus. glTF Y up, Z forward, metres."""
import json, math, struct, base64
from pathlib import Path
materials=[('Crimson',[.55,.035,.055,1]),('Cream',[.94,.91,.81,1]),('Glass',[.10,.23,.30,1]),('Rubber',[.025,.027,.03,1]),('Metal',[.52,.57,.61,1]),('Seat',[.08,.14,.20,1]),('Floor',[.21,.23,.24,1]),('Lamp',[1,.88,.55,1]),('Tail',[.8,.055,.04,1])]
groups={}
def face(name,m,points,normal):
    p,n=groups.setdefault((name,m),([],[]))
    for i in [0,1,2,0,2,3]:
        p.extend(points[i]); n.extend(normal)
def box(name,m,x,y,z,w,h,l):
    a,b,c=w/2,h/2,l/2
    v=[(x+i*a,y+j*b,z+k*c) for i,j,k in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]]
    for inds,n in [([0,3,2,1],(0,0,-1)),([4,5,6,7],(0,0,1)),([0,4,7,3],(-1,0,0)),([1,2,6,5],(1,0,0)),([0,1,5,4],(0,-1,0)),([3,7,6,2],(0,1,0))]: face(name,m,[v[i] for i in inds],n)
def wheel(name):
    for m,r,w in [(3,.46,.34),(4,.24,.36)]:
        for i in range(24):
            a,b=i*math.tau/24,(i+1)*math.tau/24
            p=lambda x,t:(x,r*math.cos(t),r*math.sin(t))
            face(name,m,[p(-w/2,a),p(-w/2,b),p(w/2,b),p(w/2,a)],(0,math.cos((a+b)/2),math.sin((a+b)/2)))
            for sign in [-1,1]:
                x=sign*w/2
                points=[(x,0,0),p(x,a),p(x,b),(x,0,0)]
                if sign<0: points=points[::-1]
                face(name,m,points,(sign,0,0))
B=lambda *a:box('body',*a)
# chassis, lower deck, roof/upper floor, front and rear fascia
B(3,0,.65,0,2.4,.34,10.5); B(0,0,1.02,0,2.5,.78,10.8)
B(6,0,2.58,0,2.50,.24,10.8); B(0,0,2.42,0,2.55,.16,10.8)
B(0,0,1.75,-5.32,2.5,1.1,.14); B(2,0,1.94,5.33,2.3,.98,.12)
B(1,0,1.43,5.42,2.46,.12,.10); B(0,0,.92,5.42,2.48,.40,.14)
for s in [-1,1]:
    x=s*1.22
    B(1,x,1.31,0,.09,.13,10.6)
    for z in [-4.45,-2.95,-1.45,.05,1.55,3.05,4.45]:
        B(2,x,1.88,z,.09,.94,1.33)
        B(0,x,1.88,z-.71,.14,1.05,.14)
    B(0,x,2.99,0,.11,.66,10.7)
    B(1,x,3.35,0,.13,.07,10.7)
    for z in [-5,-3,-1,1,3,5]: B(4,x,3.53,z,.06,.34,.06)
    B(4,x,3.71,0,.065,.065,10.65)
    for z in [-4.4,-3.35,-2.3,-1.25,-.2,.85,1.9,2.95,4.0]:
        B(5,s*.76,2.91,z,.75,.13,.57); B(5,s*.76,3.23,z-.28,.75,.59,.11)
        B(4,s*.76,2.78,z,.09,.20,.09)
    B(7,s*.87,1.01,5.51,.33,.17,.045); B(8,s*.91,1.08,-5.42,.27,.23,.04)
    B(4,s*1.34,2.05,4.72,.24,.29,.16)
B(0,0,3.01,5.26,2.45,.66,.12); B(4,0,3.72,5.27,2.45,.065,.065)
B(2,0,3.53,5.27,2.34,.37,.04); B(0,0,3.06,-5.26,2.45,.79,.12)
for i in range(5): B(6,.79,1.42+i*.23,-4.65+i*.15,.68,.15,.23)
nodes=[{'name':'body'}]; offsets={}
for side,s in [('left',-1),('right',1)]:
    for axle,z in [('front',3.55),('rear',-3.45)]:
        name=f'wheel-{axle}-{side}'; wheel(name); nodes.append({'name':name,'translation':[s*1.12,.46,z]})
buf=bytearray(); views=[]; access=[]; meshes=[]
def attr(data):
    start=len(buf); buf.extend(struct.pack('<%sf'%len(data),*data)); views.append({'buffer':0,'byteOffset':start,'byteLength':len(buf)-start,'target':34962})
    triples=list(zip(*[iter(data)]*3)); access.append({'bufferView':len(views)-1,'componentType':5126,'count':len(triples),'type':'VEC3','min':[min(v) for v in zip(*triples)],'max':[max(v) for v in zip(*triples)]});return len(access)-1
for node in nodes:
    prim=[]
    for (name,m),(p,n) in groups.items():
        if name==node['name']:prim.append({'attributes':{'POSITION':attr(p),'NORMAL':attr(n)},'material':m})
    node['mesh']=len(meshes);meshes.append({'primitives':prim})
g={'asset':{'version':'2.0','generator':'AerialView original procedural bus'},'scene':0,'scenes':[{'nodes':list(range(len(nodes)))}],'nodes':nodes,'meshes':meshes,'materials':[{'name':name,'pbrMetallicRoughness':{'baseColorFactor':c,'metallicFactor':.35 if i==4 else 0,'roughnessFactor':.32 if i==2 else .8},'doubleSided':True} for i,(name,c) in enumerate(materials)],'buffers':[{'byteLength':len(buf),'uri':'data:application/octet-stream;base64,'+base64.b64encode(buf).decode()}],'bufferViews':views,'accessors':access}
Path('assets/open-top-bus.gltf').write_text(json.dumps(g,separators=(',',':')))
