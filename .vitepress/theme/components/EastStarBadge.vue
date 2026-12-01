<template>
  <div ref="root" class="eaststar-metal-banner" @pointermove="move" @pointerleave="reset">
    <img :src="withBase(src)" alt="EastStar" :class="{ hidden: ready }" draggable="false" />
    <canvas ref="canvas" aria-hidden="true" :class="{ visible: ready }"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps({ src: { type: String, required: true } })
const root = ref(null), canvas = ref(null), ready = ref(false)
const vs = '#version 300 es\nin vec2 position; void main(){gl_Position=vec4(position,0.,1.);}'
const fs = `#version 300 es
precision highp float;
out vec4 frag;
uniform vec2 res, rotation;
uniform sampler2D tex;
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
vec4 mapAt(vec2 p){return texture(tex,clamp(vec2(.5+p.x/2.,.5-p.y/.359375),.0005,.9995));}
float polygon(vec2 p){
 vec2 v[12];v[0]=vec2(-.998,-.169);v[1]=vec2(-.795,.174);v[2]=vec2(-.351,.174);v[3]=vec2(-.364,.144);v[4]=vec2(-.204,.144);v[5]=vec2(-.181,.174);v[6]=vec2(.997,.174);v[7]=vec2(.796,-.169);v[8]=vec2(.200,-.169);v[9]=vec2(.217,-.139);v[10]=vec2(.035,-.139);v[11]=vec2(.007,-.169);
 float d=1e3,s=1.;for(int i=0,j=11;i<12;j=i,i++){vec2 e=v[j]-v[i],w=p-v[i];vec2 b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(b,b));bvec3 c=bvec3(p.y>=v[i].y,p.y<v[j].y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s=-s;}return s*sqrt(d);
}
float sd(vec3 p){float b=.010;vec2 w=vec2(polygon(p.xy)+b,abs(p.z)-.043+b);return min(max(w.x,w.y),0.)+length(max(w,0.))-b;}
vec3 normalAt(vec3 p){float e=.0006;return normalize(vec3(sd(p+vec3(e,0,0))-sd(p-vec3(e,0,0)),sd(p+vec3(0,e,0))-sd(p-vec3(0,e,0)),sd(p+vec3(0,0,e))-sd(p-vec3(0,0,e))));}
float boxLight(vec3 r,vec2 c,vec2 w){return exp(-pow(abs((r.x-c.x)/w.x),6.)-pow(abs((r.y-c.y)/w.y),6.))*smoothstep(-.35,.4,r.z);}
vec3 studio(vec3 r){
 vec3 c=mix(vec3(.024,.020,.015),vec3(.16,.13,.095),smoothstep(-.7,.9,r.y));
 c+=vec3(7.5,7.0,6.1)*boxLight(r,vec2(-.27,.28),vec2(.32,.40));
 c+=vec3(5.8,6.2,7.1)*boxLight(r,vec2(.63,.10),vec2(.12,.66));
 c+=vec3(4.5,4.1,3.4)*boxLight(r,vec2(.0,-.63),vec2(.84,.085));
 c+=vec3(.30,.25,.17)*boxLight(r,vec2(.12,-.13),vec2(.55,.32));
 return c;
}
void main(){
 vec2 q=(gl_FragCoord.xy-.5*res)/res.x;
 vec3 ro=vec3(0,0,4.4),rd=normalize(vec3(q*2.16,-4.4));
 mat3 rot=ry(rotation.y)*rx(rotation.x),inv=transpose(rot);ro=inv*ro;rd=inv*rd;
 float t0=(-.068-ro.z)/rd.z,t1=(.068-ro.z)/rd.z;
 float t=max(0.,min(t0,t1)),hi=max(t0,t1);vec3 p;bool hit=false;
 for(int i=0;i<44;i++){p=ro+rd*t;float d=sd(p);if(d<.00035){hit=true;break;}t+=max(d,.00035);if(t>hi+.001)break;}
 if(!hit){frag=vec4(0);return;}
 vec3 n=normalAt(p);vec4 m=mapAt(p.xy);
 float front=smoothstep(.55,.98,n.z);
 float gold=mix(1.,m.r,front),silver=m.g*front,metal=clamp(gold+silver,0.,1.);
 float e=.003;
 vec2 slope=vec2(mapAt(p.xy+vec2(e,0)).b-mapAt(p.xy-vec2(e,0)).b,mapAt(p.xy+vec2(0,e)).b-mapAt(p.xy-vec2(0,e)).b)/(2.*e)*.010;
 n=normalize(n+front*vec3(-slope+p.xy*.075,0.));
 vec3 wn=normalize(rot*n),v=normalize(-rot*rd),r=reflect(-v,wn);
 float nv=max(dot(wn,v),0.),edgeF=pow(1.-nv,4.2);
 vec3 f0=mix(vec3(1.,.65,.22),vec3(.96,.97,.99),silver/max(metal,.0001));
 vec3 fresnel=f0+(1.-f0)*pow(1.-nv,5.);
 vec3 env=studio(r);
 vec3 metalCol=env*fresnel*1.2;
 vec3 obsidian=env*mix(.009,.48,edgeF)*vec3(.92,.96,1.04)+vec3(.00015,.00020,.00030);
 obsidian*=mix(.70,1.,smoothstep(.20,.72,m.b));
 vec3 col=mix(obsidian,metalCol,metal);
 col=pow(max(col/(1.+col),0.),vec3(1./2.2));
 frag=vec4(col,1.);
}`
let gl, program, texture, buffer, vao, observer, image, frame=0
let alive=false, loaded=false, reduced=false
let x=.10,y=-.06,tx=x,ty=y
const u={}
function schedule(){if(alive&&loaded&&!frame&&gl&&!gl.isContextLost())frame=requestAnimationFrame(draw)}
function move(e){
 if(reduced||!ready.value||e.pointerType==='touch')return
 const r=root.value.getBoundingClientRect()
 tx=.10-(e.clientY/r.height-r.top/r.height-.5)*.36
 ty=-.06+((e.clientX-r.left)/r.width-.5)*.72
 schedule()
}
function reset(){tx=.10;ty=-.06;schedule()}
function resize(){
 if(!canvas.value||!root.value)return
 const r=root.value.getBoundingClientRect()
 const d=Math.min(window.devicePixelRatio||1,1.5,1440/Math.max(r.width,1))
 const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d))
 if(canvas.value.width!==w||canvas.value.height!==h){canvas.value.width=w;canvas.value.height=h}
 schedule()
}
function draw(){
 frame=0;if(!alive||!loaded||!gl||gl.isContextLost())return
 x+=(tx-x)*.18;y+=(ty-y)*.18
 const moving=Math.abs(x-tx)+Math.abs(y-ty)>.0005
 if(!moving){x=tx;y=ty}
 gl.viewport(0,0,canvas.value.width,canvas.value.height)
 gl.useProgram(program);gl.bindVertexArray(vao);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture)
 gl.uniform2f(u.res,canvas.value.width,canvas.value.height);gl.uniform2f(u.rotation,x,y);gl.uniform1i(u.tex,0)
 gl.drawArrays(gl.TRIANGLES,0,3);ready.value=true
 if(moving)schedule()
}
function shader(kind,source){
 const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s)
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(msg)}
 return s
}
function makeMap(img){
 const source=document.createElement('canvas');source.width=img.naturalWidth;source.height=img.naturalHeight
 const c=source.getContext('2d',{willReadFrequently:true});c.drawImage(img,0,0)
 const raw=c.getImageData(0,0,source.width,source.height).data
 let l=source.width,t=source.height,r=-1,b=-1
 for(let j=0;j<source.height;j++)for(let i=0;i<source.width;i++){
  if(raw[(j*source.width+i)*4+3]>150){l=Math.min(l,i);r=Math.max(r,i);t=Math.min(t,j);b=Math.max(b,j)}
 }
 if(r<l||b<t)throw Error('Empty badge image')
 const map=document.createElement('canvas');map.width=1024;map.height=184
 const ctx=map.getContext('2d',{willReadFrequently:true});ctx.drawImage(source,l,t,r-l+1,b-t+1,0,0,map.width,map.height)
 const pixels=ctx.getImageData(0,0,map.width,map.height),a=pixels.data
 const smooth=(lo,hi,n)=>{const s=Math.max(0,Math.min(1,(n-lo)/(hi-lo)));return s*s*(3-2*s)}
 for(let i=0;i<a.length;i+=4){
  const red=a[i]/255,green=a[i+1]/255,blue=a[i+2]/255,alpha=a[i+3]/255
  const gold=smooth(.10,.36,red-blue)*smooth(.27,.64,red)*smooth(.20,.48,green)*alpha
  const silver=smooth(.40,.80,Math.min(red,green,blue))*(1-gold)*alpha
  a[i]=Math.round(gold*255);a[i+1]=Math.round(silver*255)
  a[i+2]=Math.round(255*(.24+.55*Math.max(gold,silver)+.06*Math.max(red,green,blue)));a[i+3]=255
 }
 return pixels
}
function dispose(){
 if(frame)cancelAnimationFrame(frame);frame=0;loaded=false
 observer?.disconnect();observer=null
 if(image){image.onload=null;image.onerror=null;image=null}
 if(gl){if(texture)gl.deleteTexture(texture);if(buffer)gl.deleteBuffer(buffer);if(vao)gl.deleteVertexArray(vao);if(program)gl.deleteProgram(program)}
 texture=buffer=vao=program=null
}
function init(){
 ready.value=false
 try{
  gl=canvas.value.getContext('webgl2',{alpha:true,premultipliedAlpha:false,antialias:false})
  if(!gl)return
  let v,f
  try{v=shader(gl.VERTEX_SHADER,vs);f=shader(gl.FRAGMENT_SHADER,fs);program=gl.createProgram();gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))}
  finally{if(v)gl.deleteShader(v);if(f)gl.deleteShader(f)}
  gl.useProgram(program);vao=gl.createVertexArray();gl.bindVertexArray(vao);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  const loc=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
  for(const name of ['res','rotation','tex'])u[name]=gl.getUniformLocation(program,name)
  texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
  image=new Image()
  image.onload=()=>{if(!alive||gl.isContextLost())return;try{
   const map=makeMap(image);gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,map.width,map.height,0,gl.RGBA,gl.UNSIGNED_BYTE,map.data);loaded=true;resize()
  }catch(e){console.warn('EastStar badge fallback',e);dispose()}}
  image.onerror=()=>dispose()
  if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(resize);observer.observe(root.value)}
  image.src=withBase(props.src)
 }catch(e){console.warn('EastStar badge fallback',e);dispose()}
}
function lost(e){e.preventDefault();ready.value=false;dispose()}
function restored(){if(alive)init()}
onMounted(()=>{alive=true;reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;canvas.value.addEventListener('webglcontextlost',lost);canvas.value.addEventListener('webglcontextrestored',restored);window.addEventListener('resize',resize);init()})
onBeforeUnmount(()=>{alive=false;window.removeEventListener('resize',resize);canvas.value?.removeEventListener('webglcontextlost',lost);canvas.value?.removeEventListener('webglcontextrestored',restored);dispose()})
</script>

<style scoped>
.eaststar-metal-banner { position: relative; width: calc(100% - 48px); max-width: 1024px; aspect-ratio: 4.3; margin: 12px auto 0; isolation: isolate; }
.eaststar-metal-banner img, .eaststar-metal-banner canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; display: block; }
.eaststar-metal-banner img { filter: drop-shadow(0 9px 12px #0005); }
.eaststar-metal-banner img.hidden, .eaststar-metal-banner canvas { visibility: hidden; }
.eaststar-metal-banner canvas.visible { visibility: visible; filter: drop-shadow(0 10px 14px #0006); }
@media(min-width:640px){.eaststar-metal-banner{width:calc(100% - 96px);margin-top:20px}}
@media(min-width:960px){.eaststar-metal-banner{width:calc(100% - 128px);margin-top:24px}}
</style>
