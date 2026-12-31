const {test,expect}=require('@playwright/test');
const {createCityLightingShader}=require('../../edge-experience.js');
const source=createCityLightingShader({
 Transforms:{eastNorthUpToFixedFrame:()=>[1,0,0,0,0,1,0,0,0,0,1,0]},
 Cartesian3:{fromElements:(...v)=>v},CustomShader:class{constructor(o){Object.assign(this,o);}},
 UniformType:{FLOAT:0,VEC3:1},LightingModel:{UNLIT:0}
},[0,0,0]).fragmentShaderText;

test('Edge GLSL compiles and darkens real pixels on a WebGL2 renderer',async({page,browserName})=>{
 test.skip(browserName!=='chromium','Software WebGL validation uses Chromium.');
 const result=await page.evaluate(source=>{
  const canvas=document.createElement('canvas');canvas.width=32;canvas.height=32;
  const gl=canvas.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});
  if(!gl)return {supported:false};
  function compile(type,code){const shader=gl.createShader(type);gl.shaderSource(shader,code);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));return shader;}
  const program=gl.createProgram();
  gl.attachShader(program,compile(gl.VERTEX_SHADER,`#version 300 es
   void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.0-1.0,0,1);}`));
  gl.attachShader(program,compile(gl.FRAGMENT_SHADER,`#version 300 es
   precision highp float;
   struct Attr {vec3 positionEC;vec3 positionWC;};
   struct FragmentInput {Attr attributes;};
   struct czm_modelMaterial {vec3 diffuse;};
   uniform float u_darkness,u_windows,u_warmth;
   uniform vec3 u_cityOrigin,u_cityEast,u_cityNorth,u_cityUp;
   const mat3 czm_inverseViewRotation=mat3(1.0);
   out vec4 resultColor;
   ${source}
   void main(){FragmentInput f;f.attributes.positionEC=vec3(gl_FragCoord.xy,1000.0);
    f.attributes.positionWC=vec3(gl_FragCoord.xy*2.0,0.0);
    czm_modelMaterial m;m.diffuse=vec3(.6,.5,.4);fragmentMain(f,m);resultColor=vec4(m.diffuse,1.0);}`));
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  for(const [name,v] of Object.entries({u_cityOrigin:[0,0,0],u_cityEast:[1,0,0],u_cityNorth:[0,1,0],u_cityUp:[0,0,1]}))gl.uniform3fv(gl.getUniformLocation(program,name),v);
  const draw=dark=>{gl.uniform1f(gl.getUniformLocation(program,'u_darkness'),dark);gl.uniform1f(gl.getUniformLocation(program,'u_windows'),dark);gl.uniform1f(gl.getUniformLocation(program,'u_warmth'),0);gl.drawArrays(gl.TRIANGLES,0,3);const pixel=new Uint8Array(4);gl.readPixels(16,16,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);return [...pixel];};
  return {supported:true,day:draw(0),night:draw(1),error:gl.getError()};
 },source);
 test.skip(!result.supported,'WebGL2 context unavailable on this runner');
 expect(result.error).toBe(0);
 expect(result.day[0]).toBeGreaterThan(135);
 expect(result.night[0]).toBeLessThan(result.day[0]/2);
 expect(result.night[2]).toBeGreaterThan(result.night[0]);
});
