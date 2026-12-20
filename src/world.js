"use strict";
const B=THREE,art={},parts={},tex={},matLib={},preserve=new Set(),cube=new B.BoxGeometry(),sheet=new B.PlaneGeometry(),orb=new B.SphereGeometry(1,24,16),sprites=[],todo=[];
const gold=0xc79653,dark=0x231623,brass=0x815337,bone=0xffe6b9,night=0x0a0d19;
let engine,cam,scene,world,fire,glint,fill,skyLight,w,h,aim,hero,ray=new B.Raycaster(),hits=[],ratio=1;
let frames=0;
const geo=new Map();
function canvas(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function texture(src){
 let m=new B.CanvasTexture(src);m.wrapS=m.wrapT=B.RepeatWrapping;m.anisotropy=4;preserve.add(m);return m
}
function crop(img,col,row,cols=2,rows=2,pad=3){
 let w=Math.floor(img.width/cols),h=Math.floor(img.height/rows),c=canvas(w-pad*2,h-pad*2);c.getContext('2d').drawImage(img,w*col+pad,row*h+pad,w-pad*2,h-pad*2,0,0,c.width,c.height);return c
}
function fracture(buf){
 let d=new DataView(buf),p=0;
 while(p<buf.byteLength){
 let key=new TextDecoder().decode(new Uint8Array(buf,p,16)).replaceAll('\0',''),l=d.getUint32(p+16,true),n=d.getUint32(p+20,true);p+=24;
 let a=new Float32Array(l*3),b=new Float32Array(l*3),c=new Float32Array(l*3);
 for(let j=0;j<l;j++,p+=12)for(let i=0;i<3;i++){a[3*j+i]=d.getInt16(p+2*i,true)/8000;b[3*j+i]=d.getInt8(p+6+i)/127;c[3*j+i]=d.getUint8(p+9+i)/255}
 let g=new B.BufferGeometry();for(let [id,t] of [['position',a],['normal',b],['color',c]])g.setAttribute(id,new B.BufferAttribute(t,3));
 g.setIndex(new B.BufferAttribute(new Uint16Array(buf,p,n),1));parts[key]=g;preserve.add(g);p+=n*2
 }
}
async function loadArt(){
 await Promise.all(['folio','silver','doors','rooms','sky','seasons','grain'].map(async k=>{let im=new Image();im.src=window.INLINE?.[k]||'assets/'+k+'.webp';await im.decode();art[k]=im}));
 for(let i=0;i<4;i++){
 for(let [src,n] of [['rooms',0],['sky',4],['seasons',8]]){let c=crop(art[src],i%2,i>>1);art[n+i]=c;tex[n+i]=texture(c)}
 let t=texture(crop(art.grain,i%2,i>>1));tex[['stone','cloth','oak','slab'][i]]=t
 }
 for(let i=0;i<3;i++)tex['door'+i]=texture(crop(art.doors,i,0,3,1))
 for(let i=0;i<2;i++){let c=crop(art.folio,i,0,2,1,1);art['cover'+i]=c;tex['cover'+i]=texture(c)}
 let silver=canvas(640,800),ct=silver.getContext('2d');ct.fillStyle='#0a1121';ct.fillRect(0,0,640,800);ct.save();ct.beginPath();ct.ellipse(320,400,315,394,0,0,TAU);ct.clip();ct.drawImage(art.silver,-66,-61,772,936);ct.restore();tex.silver=texture(silver);
 let g=canvas(128),ctx=g.getContext('2d'),gr=ctx.createRadialGradient(64,64,0,64,64,64);
 for(let [r,o] of [[0,1],[.09,.52],[.28,.21],[.64,.071],[1,0]])gr.addColorStop(r,'rgba(255,255,255,'+o+')');ctx.fillStyle=gr;ctx.fillRect(0,0,128,128);tex.glow=texture(g)
 let bin=window.INLINE?Uint8Array.from(atob(INLINE.model),x=>x.charCodeAt(0)).buffer:await(await fetch('assets/props.bin')).arrayBuffer();fracture(bin)
}
function init(){
 if(engine)return;
 engine=new B.WebGLRenderer({canvas:$('stage'),alpha:false,antialias:true,powerPreference:'high-performance'});engine.setClearColor(night);
 cam=new B.PerspectiveCamera(62,1,.025,85);cam.rotation.order='YXZ';resize()
}
function resize(){
 w=innerWidth;h=innerHeight;ratio=w/h;
 if(!engine)return;engine.setPixelRatio(Math.min(devicePixelRatio,1.8,Math.sqrt(2100000/(w*h))));engine.setSize(w,h,false);
 cam.aspect=ratio;cam.updateProjectionMatrix()
}
function dispose(){
 if(!scene)return;
 let trash=new Set();scene.traverse(o=>{if(o.isMesh||o.isLine||o.isPoints||o.isSprite){if(!o.isSprite)trash.add(o.geometry);trash.add(o.material);if(o.material.map)trash.add(o.material.map)}})
 for(let t of trash)if(!preserve.has(t))t.dispose();
 scene=null;world=null;todo.length=sprites.length=hits.length=0;aim=null;hero=null
}
function setStage(bg=night,fog=.052){
 dispose();atmosphere.value=0;scene=new B.Scene();scene.background=new B.Color(bg);scene.fog=new B.FogExp2(bg,fog);world=group(scene);
 skyLight=new B.HemisphereLight(0xbad4ff,0x676180,.48);scene.add(skyLight);
 fire=new B.PointLight(0xffb258,1.67,6.5,1.4);glint=new B.PointLight(0x9dcaff,1.35,8,1.24);fill=new B.PointLight(0xffb465,1.38,6,1.2);scene.add(fire,glint,fill);
 fire.position.set(-1,2,2);glint.position.set(2,3,0);fill.position.set(0,1.4,3.7);
}
function mat(c){
 if(c?.isMaterial)return c;
 if(!matLib[c]){
 let t=tex[c];let m=new B.MeshPhongMaterial({color:t?0xffffff:c,shininess:t?9:32,specular:t?0x171721:0x303035,map:t||null});
 if(t){m.bumpMap=t;m.bumpScale=.011}patina(m);matLib[c]=m;preserve.add(m)
 }return matLib[c]
}
function lit(c,add=false,opacity=1){return new B.MeshBasicMaterial({color:c,side:B.DoubleSide,transparent:opacity<1||add,opacity,depthWrite:!add,blending:add?B.AdditiveBlending:B.NormalBlending})}
function place(o,p,x=0,y=0,z=0,a=1,b=a,c=a){o.position.set(x,y,z);o.scale.set(a,b,c);p.add(o);return o}
function group(p,...v){return place(new B.Group(),p,...v)}
function mesh(p,g,c,...v){return place(new B.Mesh(g,mat(c)),p,...v)}
function box(p,c,x,y,z,a,b,d,ang=0){let m=mesh(p,cube,c,x,y,z,a,b,d);m.rotation.y=ang;return m}
function ball(p,c,...v){return mesh(p,orb,c,...v)}
function ring(p,c,x,y,z,r,q=.015){let m=mesh(p,new B.TorusGeometry(r,q,8,48),c,x,y,z);return m}
function cyl(p,c,x,y,z,r,l,b=r,n=32){return mesh(p,new B.CylinderGeometry(r,b,l,n),c,x,y,z)}
function flat(p,c,x,y,z,a,b){return mesh(p,sheet,c,x,y,z,a,b,1)}
function painting(p,id,x,y,z,a,b,col=0xffffff){
 let m=lit(col);m.map=tex[id];return flat(p,m,x,y,z,a,b)
}
function model(p,key,x,y,z,a=1,tint=0xffffff){
 let k='model'+tint,material=matLib[k];
 if(!material){material=matLib[k]=new B.MeshPhongMaterial({vertexColors:true,color:tint,side:B.DoubleSide,shininess:19,specular:0x14151c});patina(material);preserve.add(material)}
 return mesh(p,parts[key],material,x,y,z,a)
}
function halo(p,x,y,z,size,color=0xffad47,alpha=.6){
 let m=new B.SpriteMaterial({map:tex.glow,transparent:true,opacity:alpha,blending:B.AdditiveBlending,color,depthWrite:false});
 return place(new B.Sprite(m),p,x,y,z,size)
}
function light(p,x,y,z,scale=1,stand=true){
 let a=group(p,x,y,z,scale);
 if(stand)model(a,'sconce',0,0,0);
 let f=ball(a,lit(0xfff4bc),0,.238,0,.031,.086,.03);halo(a,0,.24,.015,.48,0xff8e21,.83);
 let g=halo(a,0,.235,.04,1.75,0xff8628,.45);
 let k=x+y+z;todo.push(()=>{let q=reduce()?0:sin(time*10+k)*.08+cos(time*14-k)*.13;g.material.opacity=.46+q;f.scale.y=.089+q*.11;f.rotation.z=q});
 return a
}
function contact(p,x,y,z,a,b=a){
 let material=lit(0x000007,false,.93);material.map=tex.glow;material.depthWrite=false;
 let m=flat(p,material,x,y+.009,z,a,b);m.rotation.x=-pi/2;return m
}
function dust(p,x,y,z,a,b,d,count=106,col=0xfcd194){
 let coords=new Float32Array(count*3);
 for(let i=0;i<count;i++)coords.set([(Math.random()-.5)*a,Math.random()*b,(Math.random()-.5)*d],i*3);
 let g=new B.BufferGeometry();g.setAttribute('position',new B.BufferAttribute(coords,3));let o=place(new B.Points(g,new B.PointsMaterial({size:.014,color:col,transparent:true,opacity:.55,depthWrite:false,blending:B.AdditiveBlending})),p,x,y,z);todo.push(()=>{if(!reduce()){o.position.y=y+.17*sin(time*.42);o.position.x=x+.14*sin(time*.3)}});return o
}
function pick(o,fn){o.userData.hit=fn;hits.push(o);return o}
function raycast(x,y){
 ray.setFromCamera({x:x/w*2-1,y:1-y/h*2},cam);
 for(let it of ray.intersectObjects(hits,true)){let o=it.object,fn=null,ok=true;while(o){ok=ok&&o.visible;fn=fn||o.userData.hit;o=o.parent}if(ok&&fn&&fn()!==false)return true}return false
}
function view(x,y,z,yaw,pitch=0,fov=60,turn=1){
 cam.position.set(x,y,z);cam.rotation.set(pitch+viewY*turn,yaw+viewX*turn,0,'YXZ');cam.fov=fov;cam.updateProjectionMatrix()
}
function fit(width,height,dist,cap=94){return Math.min(cap,360/pi*Math.atan(Math.max(width/ratio,height)/(2*dist)))}
function at(obj,x,y,z){return obj.localToWorld(new B.Vector3(x,y,z))}
function bird(p,x,y,z,k=1){
 let a=group(p,x,y,z,k);model(a,'bird',0,0,0);let beak=model(a,'beak',.146,.569,0);
 todo.push(()=>{let q=reduce()?0:sin(time*1.4)*.026;beak.rotation.y=-.11-.42*ease(age(),1,1.1)+q;beak.rotation.x=(.26+q)*sin(time*.84);beak.rotation.z=.18+q+Math.max(0,1-(time-s.cawAt||6)*1.6)*.4});
 return a
}
function hinged(p,style,lamps=true){
 let hinge=group(p,-1,0,0),panel=box(hinge,0x281514,1,1.63,0,2,3.26,.095);flat(hinge,'door'+style,1,1.63,.053,2,3.26);
 model(hinge,'knocker',1.72,1.39,.105,1.21);
 for(let j of [-1,1]){
 box(p,0x1b1820,1.135*j,1.72,-.046,.268,3.44,.36);
 model(p,'pillar',1.147*j,0,.14,1.365,style===1?0xcabbbd:0xdcb986);
 box(p,gold,j*1.005,1.635,.111,.025,3.27,.034)
 if(lamps)light(p,j*1.57,1.6,.221,.89)
 }
 for(let [y,w,d,c] of [[3.3,2.72,.146,brass],[3.39,2.62,.063,gold],[3.47,2.84,.132,0x292233]])box(p,c,0,y,.04,w,d,.45)
 box(p,brass,0,.022,0,2.13,.044,.39);return hinge
}
function weather(p,kind=0){
 let count=kind?350:1250,verts=new Float32Array(count*6),g=new B.BufferGeometry();
 for(let j=0;j<count;j++){let i=j*6,x=(Math.random()-.5)*18,y=Math.random()*10,z=(Math.random()-.5)*18;verts.set([x,y,z,x+.04,y+Math.random()*.235,z],i)}
 let attr=new B.BufferAttribute(verts,3);g.setAttribute('position',attr);
 let rain=new B.LineSegments(g,new B.LineBasicMaterial({color:0xc1ddff,opacity:.5,transparent:true,depthWrite:false}));p.add(rain)
 todo.push(()=>{if(!rain.visible||reduce())return;for(let i=1;i<verts.length;i+=6){let v=dt*(5.3+(i%7)*.47);if(verts[i]<0)v-=10;verts[i]-=v;verts[i+3]-=v}attr.needsUpdate=true});return rain
}
// Consolidate repeating architectural meshes into opaque material batches.
function bake(node){
 let by=new Map();node.updateWorldMatrix(true,true);let inv=node.matrixWorld.clone().invert();
 node.traverse(o=>{if(!o.isMesh)return;let a=by.get(o.material)||[];a.push(o);by.set(o.material,a)});
 for(let [m,a] of by){if(a.length<2)continue;let pp=[],nn=[],uv=[],co=[],ii=[];
 for(let o of a){let tr=inv.clone().multiply(o.matrixWorld),g=o.geometry.clone().applyMatrix4(tr),q=pp.length/3,attr=g.attributes;
 pp.push(...attr.position.array);nn.push(...attr.normal.array);if(attr.uv)uv.push(...attr.uv.array);if(attr.color)co.push(...attr.color.array);
 for(let j=0;j<(g.index?g.index.count:attr.position.count);j++)ii.push(q+(g.index?g.index.array[j]:j));
 o.parent.remove(o);g.dispose();if(!preserve.has(o.geometry))o.geometry.dispose()}
 let g=new B.BufferGeometry();for(let [k,d,n] of [['position',pp,3],['normal',nn,3],['color',co,3],['uv',uv,2]])if(d.length)g.setAttribute(k,new B.Float32BufferAttribute(d,n));g.setIndex(ii);mesh(node,g,m)
 }}
for(let g of [cube,sheet,orb])preserve.add(g)
