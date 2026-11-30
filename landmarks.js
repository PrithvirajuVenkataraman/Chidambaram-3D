/* Nataraja Temple heritage study. Procedural reconstruction, NOT survey geometry.
   References: Wikimedia Commons "10th to 13th century Chidambaram Nataraja Temple plan"
   and published descriptions of its gateways, Sivaganga, halls and Chit Sabha.
   The dimensions, exact placement, sculptural motifs and colours are illustrative.
   Three.js 0.152 + MapLibre 4 custom layer. See README for limitations. */
(function () {
  'use strict';
  const ANCHOR = [79.69333, 11.39944];
  // Reference-based massing study. Positions are NOT surveyed.
  function installTemple(map) {
    const T = window.THREE;
    if (!T || !window.maplibregl) return false;
    if (map.getLayer('chidambaram-heritage')) return true;
    const scene = new T.Scene(), root = new T.Group();
    scene.add(root);
    const material=(hex,props={})=>new T.MeshStandardMaterial({
      color:hex,roughness:.88,metalness:0,flatShading:false,...props
    });
    const m={
      granite:material('#787a72'),stone:material('#9b9080'),shadow:material('#504d44'),
      ochre:material('#bf9971'),sand:material('#d2b18a'),
      light:material('#e2cba5'),lime:material('#e5d4b4'),
      terracotta:material('#9b6957'),red:material('#8e5847'),
      bronze:material('#99713d',{metalness:.18}),gold:material('#dbb34b',{metalness:.35,roughness:.46}),
      goldLight:material('#f0d681',{metalness:.24}),wood:material('#5e4334'),
      darkRoof:material('#5b5148'),water:material('#508d9b',{roughness:.32,metalness:.11}),
      earth:material('#b9a78d'),green:material('#567e50'),green2:material('#74864e'),
      trunk:material('#6c5f45')
    };
    // Procedural, non-photographic weathering and fine stone grain.
    // Independent of external image servers. This does not establish
    // architectural accuracy, but avoids the flat cartoon material.
    function stoneTexture(base,seed=1){
      const canvas=document.createElement('canvas');
      canvas.width=256;canvas.height=256;
      const ctx=canvas.getContext('2d');
      if(!ctx)return null;
      ctx.fillStyle=base;ctx.fillRect(0,0,256,256);
      let state=seed;
      const rand=()=>{state=(Math.imul(1664525,state)+1013904223)|0;return (state>>>0)/4294967296};
      for(let i=0;i<14500;i++){
        const x=rand()*256,y=rand()*256;
        const light=rand()>.54;
        ctx.fillStyle=light?'rgba(255,246,215,.085)':'rgba(47,40,29,.065)';
        ctx.fillRect(x,y,1+rand()*3,1+rand()*2.4);
      }
      ctx.strokeStyle='rgba(52,44,32,.115)';ctx.lineWidth=1;
      for(let row=0;row<8;row++){
        let y=row*32+4;
        ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(256,y);ctx.stroke();
        for(let col=0;col<4;col++){
          const x=(col*64)+(row%2?32:0);
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+32);ctx.stroke();
        }
      }
      const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;
      t.wrapS=T.RepeatWrapping;t.wrapT=T.RepeatWrapping;
      t.anisotropy=2;
      return t;
    }
    for(const [name,color,seed] of [
      ['granite','#96958d',5],['stone','#aca497',11],
      ['sand','#d0b294',17],['ochre','#bda07f',23],
      ['light','#ddd0b6',29],['terracotta','#a6745e',31]
    ]){
      const tex=stoneTexture(color,seed);
      if(tex){m[name].map=tex;m[name].color.set('#ffffff');m[name].needsUpdate=true}
    }
    const geometries=new Map();
    const cuboid=(w,h,d)=>{
      const key=w+':'+h+':'+d;
      if(!geometries.has(key))geometries.set(key,new T.BoxGeometry(w,h,d));
      return geometries.get(key);
    };
    const box=(parent,x,y,z,w,h,d,ma)=>{
      const o=new T.Mesh(cuboid(w,h,d),ma);o.position.set(x,y,z);parent.add(o);return o;
    };
    const cylinder=(parent,x,y,z,rt,rb,h,ma,segments=8)=>{
      const o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,segments),ma);o.position.set(x,y,z);parent.add(o);return o;
    };
    const roof=(parent,x,y,z,w,d,raise,ma)=>{
      const verts=new Float32Array([
        -w/2,0,-d/2, w/2,0,-d/2, 0,raise,0,
        w/2,0,-d/2,w/2,0,d/2,0,raise,0,
        w/2,0,d/2,-w/2,0,d/2,0,raise,0,
        -w/2,0,d/2,-w/2,0,-d/2,0,raise,0
      ]);
      const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(verts,3));g.computeVertexNormals();
      const mesh=new T.Mesh(g,new T.MeshStandardMaterial({color:ma.color,roughness:.82,side:T.DoubleSide}));
      mesh.position.set(x,y,z);parent.add(mesh);return mesh;
    };
    // Shared instancing batches reduce GPU draw calls substantially on phones.
    const batches=[];
    function details(geo,ma,items){
      if(!items.length)return;
      const inst=new T.InstancedMesh(geo,ma,items.length),d=new T.Object3D();
      items.forEach((p,i)=>{d.position.set(p[0],p[1],p[2]);d.scale.set(p[3]||1,p[4]||1,p[5]||1);d.rotation.set(0,p[6]||0,0);d.updateMatrix();inst.setMatrixAt(i,d.matrix)});
      inst.instanceMatrix.needsUpdate=true;inst.frustumCulled=false;root.add(inst);batches.push(inst);
    }
    // Precinct is approximately 370 x 335 metres for illustration only.
    // Map plane follows the terrain at 0m elevation. Detail heights in metres.
    box(root,0,-.7,0,376,1.4,338,m.earth);
    box(root,0,.25,0,370,.7,332,m.stone);
    // Stone walkways, inner enclosure and breaks for east/west/north/south gates.
    const wallSegments=[
      [-144,-166,81,3], [144,-166,81,3],[-144,166,81,3],[144,166,81,3],
      [-186,-128,3,77],[-186,128,3,77],[186,-128,3,77],[186,128,3,77]
    ];
    for(const [x,z,w,d] of wallSegments){
      box(root,x,5.5,z,w,10,d,m.granite);
      box(root,x,11.1,z,w+1,1.2,d+1,m.ochre);
      box(root,x,12.2,z,w+1.3,.9,d+1.3,m.terracotta);
    }
    // Secondary circumambulatory enclosure, not a precisely mapped wall.
    for(const [x,z,w,d] of [[0,-83,182,2],[0,86,182,2],[-94,0,2,172],[95,0,2,172]]){
      box(root,x,4,z,w,7,d,m.stone);box(root,x,8,z,w+.7,1.1,d+.7,m.terracotta);
    }
    // The entrance gate has a real opening (two feet and a lintel, no solid block).
    // Each tapered storey has miniature icon niches, pilasters and cornice bands.
    const nichePieces=[],bandPieces=[],towerFinials=[];
    function gopuram(x,z,angle=0,scale=1,region='east'){
      const g=new T.Group();g.position.set(x,0,z);g.rotation.y=angle;g.scale.setScalar(scale);root.add(g);
      const baseW=31,baseD=16,baseH=13;
      const accent = region==='east'?m.sand:region==='south'?m.ochre:region==='north'?m.light:m.stone;
      box(g,-10.3,baseH/2,0,10.4,baseH,baseD,m.granite);
      box(g, 10.3,baseH/2,0,10.4,baseH,baseD,m.granite);
      box(g,0,11.7,0,10.6,2.5,baseD,m.granite);
      box(g,0,13.5,0,33,1.5,18,m.ochre);
      for(const x of [-13.1,-10.3,10.3,13.1]){
        box(g,x,7.1,-8.2,1.1,11.5,1,m.sand);
        box(g,x,7.1,8.2,1.1,11.5,1,m.sand);
      }
      // Batch small decorative niches to limit GPU draw calls on mobile.
      const nichePoints=[],statuePoints=[],headPoints=[],reliefPoints=[],pilasterPoints=[],kuduPoints=[];
      function instanced(parent,geo,ma,points){
        const mesh=new T.InstancedMesh(geo,ma,points.length),d=new T.Object3D();
        points.forEach((p,i)=>{d.position.set(p[0],p[1],p[2]);d.updateMatrix();mesh.setMatrixAt(i,d.matrix)});
        mesh.instanceMatrix.needsUpdate=true;mesh.frustumCulled=false;parent.add(mesh);
      }
      // Seven progressively smaller sculpted levels above a stone base.
      for(let j=0;j<7;j++){
        const y=15.7+j*4.6, w=33-j*2.65,d=16.8-j*1.1;
        box(g,0,y,0,w,3.9,d,j%2?accent:m.ochre);
        box(g,0,y+2.18,0,w+1.5,.72,d+1.8,m.terracotta);
        box(g,0,y-1.85,0,w+.8,.68,d+.8,m.sand);
        const count=Math.max(3,Math.round(w/3.5));
        for(let k=0;k<count;k++){
          const px=-w/2+1.65+(w-3.3)*k/(count-1);
          for(const side of [-1,1]){
            // Small recessed sculptural niches. Decorative, not documented statues.
            nichePoints.push([px,y,.5*side*d]);
            statuePoints.push([px,y,.5*side*d+side*.42]);
            headPoints.push([px,y+1.08,.5*side*d+side*.65]);
            reliefPoints.push([px,y-.65,.5*side*d+side*.74]);
            pilasterPoints.push([px+w/count/2,y,.5*side*d+side*.33]);
            if(k%2===0)kuduPoints.push([px,y+2.18,.5*side*(d+.5)]);
          }
        }
        for(const side of [-1,1]){
          box(g,side*(w/2-.75),y,0,1.1,3.1,d,m.sand);
        }
      }
      // Shadowed recess, torso and head forms suggest relief sculpture.
      // They are deliberately not presented as faithful copies of sacred figures.
      instanced(g,cuboid(1.6,2.7,.6),m.shadow,nichePoints);
      instanced(g,cuboid(1.05,1.95,.7),m.sand,statuePoints);
      instanced(g,new T.CylinderGeometry(.32,.36,.65,6),m.light,headPoints);
      instanced(g,new T.SphereGeometry(.42,6,5),m.bronze,reliefPoints);
      instanced(g,cuboid(.24,2.6,.36),m.light,pilasterPoints);
      instanced(g,new T.TorusGeometry(.54,.15,5,9,Math.PI),m.terracotta,kuduPoints);
      box(g,0,48.45,0,15.5,1.4,6,m.terracotta);
      for(let i=-2;i<=2;i++){
        cylinder(g,i*3.0,50,0,.5,.75,2.0,m.gold);
        cylinder(g,i*3.0,51.3,0,.2,.4,1.0,m.goldLight);
      }
      // Photo-derived architectural face for the EAST gateway ONLY.
      // This is a textured 2.5D facade, not a scanned 3D mesh.
      // Photograph: BishkekRocks, 2008, CC BY-SA 3.0, Wikimedia Commons.
      // Other gopurams retain non-photographic schematic geometry.
      if(region==='east'){
        const imageUrl='https://commons.wikimedia.org/wiki/Special:Redirect/file/Chidambaram_Nataraja_temple_East_Gopuram.JPG';
        const picture=new Image();
        picture.crossOrigin='anonymous';
        picture.onload=()=>{
          try{
            const canvas=document.createElement('canvas');
            canvas.width=640;canvas.height=896;
            const ctx=canvas.getContext('2d',{willReadFrequently:true});
            if(!ctx)return;
            const iw=picture.naturalWidth,ih=picture.naturalHeight;
            const cropWidth=Math.min(iw,ih*.76);
            ctx.drawImage(picture,(iw-cropWidth)/2,0,cropWidth,ih,0,0,640,896);
            // Mask the surrounding sky and foreground to follow the
            // approximate stepped silhouette of the gopuram.
            const data=ctx.getImageData(0,0,640,896);
            for(let py=0;py<896;py++){
              const t=py/895,edge=t<.17?.34-t*.42:t<.62?.265-(t-.17)*.48:.04;
              const border=edge*640;
              for(let px=0;px<640;px++){
                const i=(py*640+px)*4;
                if(px<border||px>640-border || (t>.87&&Math.abs(px-320)<44)){
                  data.data[i+3]=0;
                } else if(t<.07 && Math.abs(px-320)>125){
                  data.data[i+3]=0;
                }
              }
            }
            ctx.putImageData(data,0,0);
            const tex=new T.CanvasTexture(canvas);
            tex.colorSpace=T.SRGBColorSpace;
            tex.anisotropy=4;
            const facadeMat=new T.MeshBasicMaterial({
              map:tex,transparent:true,alphaTest:.12,
              side:T.DoubleSide,depthWrite:true,polygonOffset:true,
              polygonOffsetFactor:-1,polygonOffsetUnits:-1
            });
            for(const side of [-1,1]){
              const front=new T.Mesh(new T.PlaneGeometry(34,51),facadeMat);
              front.position.set(0,25.8,side*10.3);
              if(side<0)front.rotation.y=Math.PI;
              g.add(front);
            }
            map.triggerRepaint();
            window.dispatchEvent(new CustomEvent('chidambaram:photo-loaded'));
          }catch(err){console.warn('Photo facade texture could not be created:',err)}
        };
        picture.onerror=()=>console.warn('Optional east-gateway reference photograph unavailable');
        picture.src=imageUrl;
      }
      return g;
    }
    // Correct directional identity, approximate positions and dimensions.
    gopuram(0,-164,0,1,'north');             // north
    gopuram(0,164,Math.PI,1,'south');        // south
    gopuram(-183,0,Math.PI/2,.92,'west');     // west
    gopuram(183,0,-Math.PI/2,1,'east');     // east

    // Colonnaded mandapa with fully open sides and a roof, not a solid block.
    const columnInstances=[],capInstances=[],plinthInstances=[];
    function mandapa(x,z,w,d,h,opts={}){
      const countX=Math.max(3,Math.round(w/7)),countZ=Math.max(3,Math.round(d/7));
      box(root,x,.9,z,w+4,1.8,d+4,m.granite);
      box(root,x,h+2.9,z,w+3,2.1,d+3,opts.roof||m.terracotta);
      box(root,x,h+4.1,z,w+2.5,.45,d+2.5,m.light);
      if(opts.tiered)roof(root,x,h+4.5,z,w,d,4,opts.roof||m.terracotta);
      for(let i=0;i<countX;i++){
        const cx=x-w/2+i*w/(countX-1);
        for(let j=0;j<countZ;j++){
          if(i!==0&&j!==0&&i!==countX-1&&j!==countZ-1&&opts.perimeterOnly)continue;
          const cz=z-d/2+j*d/(countZ-1);
          columnInstances.push([cx,(h+1.7)/2,cz,.50,h/6.5,.50]);
          capInstances.push([cx,h+1.45,cz,1.1,.26,1.1]);
          plinthInstances.push([cx,2.55,cz,.9,.21,.9]);
        }
      }
    }
    // Named spaces based on published historic plans, illustrative proportions.
    mandapa(118,-84,86,51,8,{perimeterOnly:false,roof:m.darkRoof}); // Raj Sabha, east of Sivaganga, indicative
    mandapa(-92,108,76,28,8,{perimeterOnly:false,roof:m.ochre}); // southern pavilion colonnade
    mandapa(-110,-86,60,39,8,{perimeterOnly:true,roof:m.ochre}); // Devi shrine pavilion west of Sivaganga
    mandapa(10,80,85,31,8,{perimeterOnly:true,roof:m.terracotta});
    mandapa(7,-20,54,41,7,{perimeterOnly:true,roof:m.darkRoof});
    details(cuboid(2.2,6.5,2.2),m.stone,columnInstances);
    details(cuboid(3,.7,3),m.light,capInstances);
    details(cuboid(2.6,1.4,2.6),m.granite,plinthInstances);

    // Chit Sabha / Kanaka Sabha. Roof materials contrast with stone halls.
    box(root,40,2.4,25,54,4.5,43,m.granite);
    box(root,40,8.7,25,47,9,36,m.wood);
    box(root,40,13.8,25,49,1.5,38,m.gold);
    roof(root,40,14.7,25,48,36,8,m.goldLight);
    for(let x=21;x<=59;x+=6){
      for(const z of [5,45]){
        cylinder(root,x,15.5,z,.45,.48,4.0,m.bronze);
      }
    }
    // Secondary sanctum and shrines; illustrative layouts.
    function vimana(x,z,s=1){
      const v=new T.Group();v.position.set(x,0,z);v.scale.setScalar(s);root.add(v);
      box(v,0,4,0,17,8,17,m.sand);
      box(v,0,8.8,0,19,1.4,19,m.terracotta);
      for(let j=0;j<4;j++){
        const q=16.5-j*2.7;
        box(v,0,11+j*3.2,0,q,2.7,q,j%2?m.light:m.ochre);
        box(v,0,12.5+j*3.2,0,q+.7,.55,q+.7,m.red);
      }
      cylinder(v,0,24,0,1,1.7,3,m.gold,12);
    }
    vimana(105,88,.9);vimana(-115,-91,.9);vimana(107,105,.76);
    vimana(107,-112,.8);vimana(-14,98,.65);vimana(-40,-111,.7);
    // Sivaganga tank in northern quadrant; broad descending stone steps.
    // Plan is reference-only and not a geodetic survey.
    const waterX=-14,waterZ=-113;
    box(root,waterX,.18,waterZ,90,.6,63,m.granite);
    for(let k=0;k<5;k++){
      box(root,waterX,.52+k*.14,waterZ,88-k*4,.23,61-k*4,k%2?m.light:m.stone);
    }
    box(root,waterX,1.56,waterZ,68,.14,41,m.water);
    // Steps visibly descend from the four tank edges.
    for(let i=0;i<5;i++){
      const width=90-i*4,depth=63-i*4,y=1.95-i*.14;
      box(root,waterX,y,waterZ-depth/2,width,.23,1.25,m.light);
      box(root,waterX,y,waterZ+depth/2,width,.23,1.25,m.light);
      box(root,waterX-width/2,y,waterZ,1.25,.23,depth,m.light);
      box(root,waterX+width/2,y,waterZ,1.25,.23,depth,m.light);
    }
    // Surrounding paths, boundary plinths and planter patches.
    for(let z of [-147,-124,124,145]){
      box(root,0,.64,z,120,.45,3,m.light);
    }
    for(let x of [-166,164]){
      box(root,x,.64,0,3,.45,115,m.light);
    }
    const trunks=[],crowns=[];
    // A few carved stone lamp posts and marker pedestals, illustrative.
    for(const [px,pz] of [[-55,40],[-55,-5],[76,50],[76,-8]]){
      cylinder(root,px,2.6,pz,.7,.95,5.2,m.stone,10);
      cylinder(root,px,5.5,pz,2.0,.5,.65,m.bronze,12);
      cylinder(root,px,6.05,pz,.42,.5,.7,m.gold,10);
    }
    const trees=[[-152,-118],[-150,-56],[-155,53],[-147,127],
      [150,-136],[151,-61],[150,45],[150,128],
      [-55,145],[-54,-144],[120,53],[-130,10],[120,-20]];
    for(const [x,z] of trees){
      const n=(x+z)%3===0?1.1:.9;
      trunks.push([x,5*n,z,.65*n,5*n,.65*n]);
      crowns.push([x,12*n,z,3*n,4*n,3*n]);
      crowns.push([x-3*n,10*n,z+1.5*n,1.8*n,1.7*n,1.8*n]);
    }
    details(new T.CylinderGeometry(.42,.58,1,7),m.trunk,trunks);
    details(new T.IcosahedronGeometry(1,1),m.green,crowns);

    scene.add(new T.HemisphereLight(0xffedcc,0x817560,2));
    const sun=new T.DirectionalLight(0xfff1d3,2.1);
    sun.position.set(-125,260,80);scene.add(sun);
    // Modelling local Y-up metres above the map's WGS84 Mercator origin.
    const merc=maplibregl.MercatorCoordinate.fromLngLat({lng:ANCHOR[0],lat:ANCHOR[1]},0);
    const scale=merc.meterInMercatorCoordinateUnits();
    const transform=new T.Matrix4().makeTranslation(merc.x,merc.y,merc.z)
      .scale(new T.Vector3(scale,-scale,scale))
      .multiply(new T.Matrix4().makeRotationX(Math.PI/2));
    const layer={
      id:'chidambaram-heritage',type:'custom',renderingMode:'3d',
      onAdd(m,gl){
        this.camera=new T.Camera();this.scene=scene;
        this.renderer=new T.WebGLRenderer({canvas:m.getCanvas(),context:gl,antialias:true});
        this.renderer.autoClear=false;
      },
      render(gl,matrix){
        const p=Array.isArray(matrix)||matrix instanceof Float32Array||matrix instanceof Float64Array
          ?matrix:matrix?.defaultProjectionData?.mainMatrix;
        if(!p)return;
        this.camera.projectionMatrix=new T.Matrix4().fromArray(p).multiply(transform);
        this.renderer.resetState();this.renderer.render(this.scene,this.camera);
      },
      onRemove(){this.renderer?.dispose();}
    };
    const before=map.getStyle()?.layers?.find(l=>l.type==='symbol')?.id;
    map.addLayer(layer,before);
    return true;
  }
  window.addChidambaramLandmarks=installTemple;
  window.chidambaramTempleCenter=ANCHOR;
})();