/* Chidambaram Heritage Scene: approximate, stylized landmark geometry.
   The exact building positions, dimensions and decorative details are illustrative.
   THREE r152 and MapLibre 4 custom layer. */
(function () {
  'use strict';
  const ORIGIN = [79.69333, 11.39944];
  function addChidambaramLandmarks(map) {
    if (!window.THREE || !window.maplibregl) return false;
    if (map.getLayer('chidambaram-heritage')) return true;
    const T = THREE;
    const mat = (color, extra = {}) => new T.MeshStandardMaterial({
      color, roughness: 0.88, metalness: 0.02, ...extra
    });
    const sandstone = mat('#b68a67'), cream = mat('#decaa4'), plaster = mat('#e1b991');
    const red = mat('#a75c45'), dark = mat('#57483d'), gold = mat('#d9b35e',{metalness:0.36,roughness:0.54});
    const tile = mat('#a26853'), pillar = mat('#ceae85'), water = mat('#5aafbc',{roughness:0.36,metalness:0.12});
    const green = mat('#448257'), leaf = mat('#3f7955'), leaf2=mat('#598c52'), trunk = mat('#756144');

    const group = new T.Group();
    function box(parent,w,h,d,x,y,z,m){
      const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);parent.add(o);return o;
    }
    function cone(parent,rt,rb,h,faces,x,y,z,m){
      const o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,faces),m);o.position.set(x,y,z);parent.add(o);return o;
    }
    function roof(parent,w,d,x,y,z) {
      const o=new T.Mesh(new T.ConeGeometry(Math.max(w,d)*0.72,5,4),tile);
      o.rotation.y=Math.PI/4;o.scale.set(w/Math.max(w,d),1,d/Math.max(w,d));
      o.position.set(x,y,z);parent.add(o);return o;
    }
    function hall(x,z,w,d,h,colour=cream){
      box(group,w,h,d,x,h/2+1.6,z,colour);
      box(group,w+3,1.7,d+3,x,h+2.5,z,red);
      box(group,w+1,0.6,d+1,x,h+3.6,z,gold);
      const count=Math.min(9,Math.max(3,Math.round(w/5)));
      for(let i=0;i<count;i++){
        const px=x-w/2+2+(i*(w-4)/(count-1));
        for(const side of [-1,1]){
          box(group,0.7,h-1,0.7,px,(h-1)/2+1.6,z+side*(d/2+1.3),pillar);
          box(group,1.1,0.55,1.1,px,h+0.9,z+side*(d/2+1.3),gold);
        }
      }
    }
    function gopuram(x,z,turn=0,size=1) {
      const t=new T.Group();t.position.set(x,0,z);t.rotation.y=turn; t.scale.setScalar(size); group.add(t);
      // Rectangular, diminishing tiers approximate the temple's gateway towers.
      box(t,28,10,11,0,6,0,sandstone);
      box(t,27,2,12,0,11.5,0,cream);
      box(t,7,9,13,0,5.1,0,dark);
      for(let tier=0;tier<9;tier++){
        const w=29-tier*2.12, d=13-tier*.72, h=3.5;
        const y=13+tier*3.65;
        box(t,w,h,d,0,y,0,tier%2?plaster:sandstone);
        box(t,w+0.9,.65,d+1,0,y+2.1,0,red);
        for(let i=0;i<Math.max(3,8-tier);i++){
          let px= -w/2+2.5 + i*(w-5)/Math.max(1,7-tier);
          for(const side of [-1,1]){
            box(t,1.1,2.1,.55,px,y+0.25,side*(d/2+.18),i%2?gold:cream);
          }
        }
      }
      box(t,10,1.3,4,0,46.1,0,gold);
      for(const x of [-3,0,3])cone(t,.35,.55,2.4,8,x,48,0,gold);
      return t;
    }
    function palm(x,z,s=1){
      const p=new T.Group();p.position.set(x,0,z);p.scale.setScalar(s);group.add(p);
      cone(p,.27,.55,10,8,0,6,0,trunk);
      for(let i=0;i<7;i++){
        const a=i*Math.PI*2/7;
        const f=new T.Mesh(new T.ConeGeometry(2.5,9,4),i%2?leaf:leaf2);
        f.position.set(Math.cos(a)*4.0,11,Math.sin(a)*4.0);
        f.rotation.z=-Math.cos(a)*1.17;f.rotation.x=Math.sin(a)*1.17;f.rotation.y=a;
        p.add(f);
      }
      cone(p,1.2,1,2,8,0,12,0,green);
    }
    // Complex foundation. This does not replace surveyed temple footprints.
    box(group,192,1.8,174,0,0.5,0,sandstone);
    // Perimeter walls and decorative coping; access gaps at cardinal directions.
    for(const side of [-1,1]){
      for(const x of [-72,72]) {
        box(group,46,6,3,x,4,side*85,cream);
        box(group,46.6,.7,3.8,x,7.3,side*85,red);
      }
      for(const z of [-58,58]) {
        box(group,3,6,54,side*94,4,z,cream);
        box(group,3.8,.7,54.8,side*94,7.3,z,red);
      }
    }
    // Four characteristic gateway towers (rough arrangement, not surveyed).
    gopuram(0,-84,0,.83);
    gopuram(0,84,Math.PI,.83);
    gopuram(-91,0,Math.PI/2,.83);
    gopuram(91,0,-Math.PI/2,.83);
    // Mandapam, shrine roofs and layered courtyards.
    hall(-26,10,67,43,8);
    hall(32,20,37,24,9);
    hall(-10,-45,55,19,7);
    hall(52,-45,27,22,7);
    hall(-60,-45,24,20,6);
    hall(51,54,24,17,7);
    hall(-52,60,37,16,6);
    // Distinctive gilded central pavilion, schematic.
    box(group,24,11,18,7,6.6,14,plaster);
    box(group,27,1.4,21,7,13.2,14,gold);
    roof(group,24,18,7,16.3,14);
    for(let x=-2;x<=16;x+=6)for(let z=9;z<=20;z+=5)cone(group,.27,.42,2,8,x,19,z,gold);
    // Illustrative water tank, not a verified tank boundary.
    box(group,39,.35,29,47,1.65,-4,cream);
    box(group,36,.18,26,47,1.91,-4,water);
    // Planted ornamental trees within the courtyard.
    for(const [x,z,s] of [[-75,39,.9],[-72,14,.8],[-72,-17,1.03],[74,49,.85],[75,24,.85],
      [74,-26,.85],[-35,66,.7],[20,-66,.8]])palm(x,z,s);
    // Scene content uses metres and Y-up; MapLibre's matrix maps it to Mercator.
    const origin = maplibregl.MercatorCoordinate.fromLngLat({lng: ORIGIN[0],lat: ORIGIN[1]},0);
    const scale = origin.meterInMercatorCoordinateUnits();
    const custom = {
      id: 'chidambaram-heritage', type: 'custom', renderingMode:'3d',
      onAdd(m, gl) {
        this.camera=new T.Camera();
        this.scene=new T.Scene();
        this.scene.add(group);
        const ambient=new T.AmbientLight(0xffffff,1.45);this.scene.add(ambient);
        const sun=new T.DirectionalLight(0xffefc9,2.3);sun.position.set(-90,220,125);this.scene.add(sun);
        this.renderer=new T.WebGLRenderer({canvas:m.getCanvas(),context:gl,antialias:true});
        this.renderer.autoClear=false;
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
        this.transform=new T.Matrix4().makeTranslation(origin.x,origin.y,origin.z)
          .scale(new T.Vector3(scale,-scale,scale))
          .multiply(new T.Matrix4().makeRotationX(Math.PI/2));
      },
      render(gl, matrix) {
        const projection=Array.isArray(matrix) || matrix instanceof Float32Array || matrix instanceof Float64Array
          ? matrix : matrix && matrix.defaultProjectionData && matrix.defaultProjectionData.mainMatrix;
        if(!projection)return;
        this.camera.projectionMatrix = new T.Matrix4().fromArray(projection).multiply(this.transform);
        this.renderer.resetState();
        this.renderer.render(this.scene,this.camera);
        map.triggerRepaint();
      },
      onRemove(){ if(this.renderer)this.renderer.dispose(); }
    };
    const before=(map.getStyle().layers||[]).find(l=>l.type==='symbol')?.id;
    map.addLayer(custom,before);
    return true;
  }
  window.addChidambaramLandmarks=addChidambaramLandmarks;
  window.chidambaramTempleCenter=ORIGIN;
})();