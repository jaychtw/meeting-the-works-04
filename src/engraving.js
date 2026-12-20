"use strict";
// Cross-light and dry-point texture stay attached to the world, including on turns.
const atmosphere={value:0};
function patina(m){
 m.onBeforeCompile=function(sh){
  sh.uniforms.uNight=atmosphere;
  sh.vertexShader='varying vec3 vPlace;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvPlace=(modelMatrix*vec4(transformed,1.)).xyz;');
  sh.fragmentShader='varying vec3 vPlace; uniform float uNight;\n'+sh.fragmentShader.replace('#include <tonemapping_fragment>',`
  vec3 d = gl_FragColor.rgb;
  float yP = dot(d,vec3(.29,.58,.13));
  float cold = clamp(uNight,0.,1.);
  float shade = mix(.64,.49,cold);
  float fogInk = smoothstep(.0,1., yP);
  vec3 sepia = vec3(.99,.80,.66);
  vec3 moon = vec3(.37,.74,1.);
  vec3 inkCast = mix(mix(vec3(.61,.77,1.07),vec3(.25,.58,.87),cold),mix(sepia,moon,cold),fogInk);
  d = pow(max(vec3(0.),d),vec3(1.12))*shade;
  d*=inkCast;
  d=d/(.83+.38*d);
  float edge=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
  vec3 P=vPlace;
  float gr=sin(P.x*371.+P.y*186.+P.z*417.)*sin(P.z*225.+P.y*514.);
  float tex=sin((P.y+.38*P.x+.43*P.z)*183. + .61*gr);
  float hatch=clamp(1.-.6*fwidth(tex),0.,1.);
  d*=1.+.07*gr+.064*tex*hatch;
  d+=edge*vec3(.036,.05,.072);
  d+=vec3(.007,.013,.044);
  gl_FragColor.rgb=d;
  #include <tonemapping_fragment>`)
 };
 return m
}
function cloudy(p){
 // A folded panorama with a continuous horizon in both directions.
 let geom=new B.CylinderGeometry(22,22,35,128,1,true),uv=geom.attributes.uv;
 for(let i=0;i<uv.count;i++){let u=uv.getX(i);uv.setXY(i,.5-.496*Math.cos(4*pi*(u-.5)+pi/2),uv.getY(i)*.991+.004)}
 let sky=lit(0xc5dcff);sky.map=tex[5];sky.fog=false;mesh(p,geom,sky,0,12,-4)
}
function poolMaterial(){
 return new B.ShaderMaterial({transparent:true,depthWrite:false,
 uniforms:{sky:{value:tex[5]},silver:{value:tex.silver},t:{value:0},reveal:{value:0},still:{value:0}},
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 v;
 uniform sampler2D sky,silver;
 uniform float t, reveal, still;
 void main(){
  vec2 p=v*2.-1.;
  float a=atan(p.y,p.x);
  float edge=.83+.045*sin(5.*a+.7)+.05*cos(9.*a)+.025*sin(15.*a+1.6)+.017*sin(26.*a)+.008*sin(53.*a);
  float h=edge-length(p);
  if(h<-.06)discard;
  vec2 slope=vec2(0.);
  for(int i=0;i<11;i++){
   float fi=float(i);
   float f=fract(t*.8+fi*.618);
   float k=fi*38.26+floor(t*.8+fi*.618)*7.3;
   vec2 q=p-vec2(sin(k),cos(2.4*k))*.68;
   float r=length(q);
   float ripple=r-f*.46;
   slope+=q/(.002+r)*sin(129.*ripple)*exp(-36.*abs(ripple))*(1.-f);
  }
  slope*=1.-still;
  vec2 w=vec2(v.x,1.-v.y)+.16*slope;
  vec3 clouds=texture2D(sky,w).rgb;
  vec3 c=mix(vec3(.057,.098,.163),clouds,.78);
  float lit=dot(slope,vec2(.8,-.7));
  vec3 face=texture2D(silver,clamp(.5+p*.65,.002,.998)).rgb;
  c=mix(c,face*vec3(.96,1.02,1.21)+vec3(.03,.058,.111),reveal*(1.-smoothstep(.44,.72,length(p))));
  c+=vec3(.73,.89,1.)*(.52*lit+.26*pow(max(0.,lit),2.));
  c+=vec3(.46,.60,.87)*(.4*exp(-170.*abs(h)));
  gl_FragColor=vec4(c,smoothstep(-.06,.032,h)*.96);
 }`})
}
function velvet(p){
 let geo=new B.PlaneGeometry(2.38,3.09,112,12);let pos=geo.attributes.position;
 for(let i=0;i<pos.count;i++){let x=pos.getX(i);pos.setZ(i,.064*cos(x*27)+.019*sin(x*61));pos.setY(i,pos.getY(i)-1.55+.047*sin(x*19))}
 geo.computeVertexNormals();let m=mat('cloth').clone();m.color.setHex(0x855898);m.side=B.DoubleSide;patina(m);mesh(p,geo,m)
}
function shiver(plate,sea=false){
 let mat=plate.material;mat.customProgramCacheKey=()=>sea?'tide':'fissure';mat.userData.clock={value:0};
 mat.onBeforeCompile=shader=>{
 shader.uniforms.clock=mat.userData.clock;
 shader.fragmentShader='uniform float clock;\n'+shader.fragmentShader.replace('#include <map_fragment>',sea?
 `vec2 f=vUv;float seaY=1.-smoothstep(.51,.555,f.y);
 f.x+=.0016*sin(f.y*385.+clock*3.)*seaY;
 f.y+=.0028*sin(f.x*25.+f.y*102.+clock*2.34)*seaY;
 gl_FragColor=vec4(1.);
 diffuseColor*=texture2D(map,f);
 diffuseColor.rgb+=.095*max(0.,sin(f.y*428.+sin(f.x*62.)*2.+clock*4.))*seaY*smoothstep(.42,.76,f.x);`:
 `vec2 f=vUv;float dist=f.x-.5;
 f.x+=.0021*sign(dist)*sin(clock*2.);
 diffuseColor*=texture2D(map,f);`)
 };todo.push(()=>mat.userData.clock.value=reduce()?0:time)
}
