"use strict";
const wrap=a=>Math.atan2(sin(a),cos(a));
const complete=()=>H.done.every(Boolean);
function clock(p,x,y,z,k=1){
 let q=group(p,x,y,z,k);box(q,0x1a1422,0,1.02,0,.62,2.035,.39);box(q,0x3f2632,0,1.57,0,.815,.826,.476)
 for(let j of [0,.14,1.13,1.21,1.95,2.05])box(q,j===1.21?brass:0x22192a,0,j,0,.828,.098,.557)
 for(let j of [-1,1]){cyl(q,gold,j*.264,.65,.234,.019,1.12);ball(q,gold,j*.328,2.193,0,.056,.146,.056)}
 let pend=group(q,0,1.12,.237);cyl(pend,gold,0,-.352,0,.012,.72);ball(pend,gold,0,-.776,0,.122,.122,.026)
 ball(q,bone,0,1.604,.246,.324,.324,.036);ring(q,gold,0,1.604,.27,.344,.034)
 for(let j=0;j<12;j++){let a=j*pi/6;box(q,dark,.267*sin(a),1.604+.267*cos(a),.288,.021,.06,.008).rotation.z=-a}
 let hand=group(q,0,1.604,.306);box(hand,dark,0,.097,0,.021,.287,.009);box(q,dark,-.079,1.604,.303,.171,.029,.009);
 todo.push(()=>{pend.rotation.z=s.frozen?0:.24*sin(time*3.14);hand.rotation.z=-.524*(s.m?H.color:0)});return q
}
function elegantEye(q,x,y,z,scale=1){
 let a=group(q,x,y,z,scale);ball(a,bone,0,0,0,.178,.09,.072);ball(a,0x758da7,0,0,.04,.074,.076,.05);
 ball(a,night,0,0,.089,.03,.044,.008);ball(a,lit(0xf5fcff),.022,.021,.099,.009);
 todo.push(()=>a.scale.y=scale*(1-.96*Math.pow(.5+.5*sin(time*1.6),47)));return a
}
function hauntedDoor(visitor=false){
 setStage(0x090d1c,.045);s.room=-1;
 let q=world,door=hinged(q,2),porch=group(q);s.entry=door;
 box(q,'stone',0,-.18,1.54,9,.34,9);
 for(let j of [-1,1]){
 box(q,'stone',j*2.8,1.43,-.26,3.55,6,.38);
 for(let k=0;k<3;k++)model(q,'pillar',j*(1.91+.35*k),0,.13+.22*k,2.04,0xb39582)
 }
 box(q,'stone',0,4,-.15,3.54,1.34,.44)
 if(visitor){
 painting(porch,5,0,2,-6,17,16);
 model(porch,'cloak',0,0,-1.59,1.34);
 model(porch,'lamp',.53,.745,-1.21,1.19);light(porch,.53,.717,-1.21,1.08,false);
 glint.position.set(0,2.3,-1);glint.intensity=1.72;fill.position.set(.54,1.08,-.94);fire.intensity=.44;
 s.echoIndex=0
 }else{
 painting(porch,3,0,1.76,-5,9,7);
 let lp=group(q,.68,.076,1.13,1.44);model(lp,'lamp',0,0,0);light(lp,0,-.04,0,1,false);
 pick(door,knock)
 }
 let weatherBox=group(q,0,0,visitor?-9:9);weather(weatherBox);dust(q,0,0,1,4,3,2);
}
function beginHouse(resume=false){
 if(!resume)H=blank();
 s={m:1,localX:0,localZ:0,room:-1};
 if(!H.knocks.length){phase('knock');hauntedDoor();return}
 hall(H.door)
}
function knock(){
 if(s.mode!=='knock'||H.knocks.length>=24)return false
 let now=performance.now();if(!H.knocks.length)s.origin=now;
 let t=(now-s.origin)/1000;
 if(t>45){say('Enter, or try a new rhythm.|請進，或重新敲門。');return false}
 H.knocks.push(+t.toFixed(3));s.rap=time;fx('knock',1);drawUI();return true
}
function knockIn(){if(!H.knocks.length)return knock();save('house',H);phase('knockIn');fx('door');record('door')}
function hall(i=H.door){
 H.door=i;H.angle=i*pi/3;save('house',H);s.after=s.finished=s.skip=false;
 s.room=-1;s.hallYaw=H.angle;s.x=s.z=0;s.goal=null;s.frozen=false;s.nextEcho=time+4;s.pulseGap=.9;s.heart=.57;
 setStage(0x100f1b,.063);phase('hall');s.sides=[];
 let p=group(world);cyl(p,0x251c2a,0,-.134,0,6,.25,6,48);
 for(let j=-3;j<3;j++)for(let k=-3;k<3;k++)box(p,'oak',j*2+1,-.045,k*2+1,2,.09,2);
 cyl(p,0x651c30,0,.008,0,3.1,.01,3.1,64);
 for(let r of [1.48,1.57,2.83,2.95])ring(p,gold,0,.018,0,r,.013).rotation.x=-pi/2;
 for(let j=0;j<24;j++){let g=group(p);g.rotation.y=j*pi/12;box(g,brass,0,.019,2.17,.027,.012,1.21);ball(g,gold,.24,.019,1.83,.04,.01,.1)}
 cyl(p,0x1f1420,0,6,0,6.4,.15);
 for(let j=0;j<6;j++){
 let q=group(world);q.rotation.y=j*pi/3;let d=group(q,0,0,-4.32);
 let hng=hinged(d,[1,0,2,0,1,2][j]),fa=group(d);
 for(let dir of [-1,1]){
 box(fa,'cloth',dir*1.781,2.45,-.228,1.57,6.96,.32);
 box(fa,'oak',dir*1.792,.53,-.102,1.565,1.06,.16);
 box(fa,gold,dir*1.795,1.05,0,1.58,.046,.043);
 for(let k=0;k<4;k++)box(fa,brass,dir*(1.29+k*.37),.57,0,.03,.96,.034);
 model(fa,'pillar',dir*2.426,0,.12,2.32,0x94716b)
 }
 box(fa,'cloth',0,4.72,-.23,2.44,2.95,.31);box(fa,brass,0,3.66,-.014,5.02,.07,.14);
 painting(d,[6,0,2,7,9,3][j],0,1.68,-2.4,6,5.4);
 let plate=canvas(640,140),ctx=plate.getContext('2d');ctx.fillStyle='#190f19';ctx.fillRect(0,0,640,140);ctx.strokeStyle='#dfb86e';ctx.lineWidth=6;ctx.strokeRect(6,6,628,128);ctx.font='69px Georgia';ctx.textAlign='center';ctx.fillStyle='#ffdf9d';ctx.fillText((H.done[j]?'✦  ':'')+(j===5?'◇':roman[j]),320,94);
 let m=lit(0xffffff);m.map=new B.CanvasTexture(plate);flat(d,m,0,2.43,.068,1.026,.224);
 ring(fa,brass,0,4.34,.036,.47,.04);ring(fa,gold,0,4.34,.03,.38,.015)
 if(j<5&&H.done[j]||j===5&&complete())halo(d,0,2.49,.144,2.2,0xffca76,.42);
 pick(d,()=>{if(s.mode!=='hall')return false;if(H.door!==j||Math.abs(wrap(s.hallYaw-j*pi/3))>.14)turnTo(j);else chooseRoom();return true});
 bake(fa);s.sides.push({d,hng});
 }
 for(let i=0;i<12;i++){let a=i*pi/6;light(world,1.28*sin(a),3.67,1.28*cos(a),.883)}
 ring(p,gold,0,3.46,0,1.28,.076).rotation.x=pi/2;dust(world,0,0,0,7,5,7,310);bake(p);
 skyLight.intensity=.48;fire.position.set(.17,2.66,.52);glint.position.set(-1.88,3.91,-1.55);
}
function turnTo(i){
 H.door=(i+6)%6;s.goal=H.door*pi/3;resetView();fx('step',.32);record('step');save('house',H);drawUI()
}
function chooseRoom(){
 if(H.door===5&&!complete()){say('Five rooms must hear you first.|先讓五個房間聽見你。');return}
 s.fromYaw=s.hallYaw;s.fromX=s.x;s.fromZ=s.z;phase('enter');fx('door');record('door')
}
function buildRoom(i){
 setStage(0x0b0d1b,.04);s.room=i;s.x=0;s.z=0;s.goal=null;s.busy=0;s.frozen=false;s.lastNote=undefined;s.nextEcho=time+5;s.reply=0;s.back=false;s.event=0;s.death=false;s.pan=0;
 phase(i===5&&!reduce()?'passage':'room');let id=[6,0,2,7,8+H.register,3][i];
 let q=world,arch=group(q);s.plate=painting(q,id,0,2.31,-3.5,8.94,6.57);
 for(let j of [-1,1]){
 let col=i===3?'stone':'cloth';
 for(let z=0;z<4;z++){
 box(arch,col,j*4.26,2.44,z*2-2.45,.34,5.6,2);
 model(arch,'pillar',j*3.87,0,z*2-3.31,2.26,0x987365);
 light(q,j*3.63,1.83,z*2-2.76,.86);
 box(arch,'oak',j*4.09,.471,z*2-2.45,.23,.96,2)
 }
 }
 if(i===5){
 // The sixth door opens above the mirror chamber. Each step takes a little of the light.
 for(let j of [-1,1]){
  box(arch,'cloth',j*2.64,2.46,4.53,2.96,5,.16);
  box(arch,'stone',j*1.31,2.28,6.66,.22,5.96,4.35);
  for(let n=0;n<3;n++){let z=4.78+n*1.56;model(arch,'pillar',j*1.158,n*.66,z,1.4,0x897782);light(q,j*.97,1.24+n*.56,z,.72)}
 }
 box(arch,'oak',0,5.105,6.63,3,.18,4.4);
 for(let n=0;n<10;n++){
  let z=4.695+n*.43,y=(n+1)*.173;
  box(arch,'slab',0,y-.121,z,2.5,.24,.43);
  box(arch,0x531320,0,y+.006,z,1.27,.012,.43);
  box(arch,brass,0,y+.015,z-.185,1.39,.021,.028)
 }
}else box(arch,'cloth',0,2.46,4.53,8.6,5,.16);
 box(arch,'oak',0,5.2,.5,9,.18,9);
 for(let j=-2;j<2;j++)for(let k=-2;k<2;k++)box(arch,i===3?'slab':'oak',j*2.07+1.035,-.075,k*2+.48+1,2.07,.15,2)
 if(i!==1&&i!==3){box(arch,0x631e2e,0,.004,.5,2.65,.014,7.96);
 for(let x of [-1,1])for(let d of [1.18,1.232])box(arch,gold,d*x,.016,.5,.018,.008,7.95)}
 bake(arch);dust(q,0,.12,0,7,3,6);
 fire.position.set(-2.14,1.7,1.14);glint.position.set(1.87,2.6,-1.18);fill.position.set(.17,1.73,2.97);
 if(i===0){
 box(q,'oak',0,.677,.11,2.73,.115,1.12);
 for(let j of [-1,1]){
 for(let k of [-1,1])cyl(q,brass,j*1.16,.31,.11+k*.41,.065,.65,.09);
 light(q,j*1.046,1.08,.22,1.04);cyl(q,brass,j*1.046,.857,.22,.024,.241,.087)
 let shelf=group(q,2.57*j,0,-1.3);shelf.rotation.y=-j*.54;box(shelf,'oak',0,1.756,0,1.49,3.51,.53);
 for(let k=0;k<6;k++){box(shelf,brass,0,k*.544+.193,.313,1.47,.057,.14);for(let n=0;n<11;n++){
 let x=(n-5)*.122,y=k*.544+.22,h=.34+.068*sin(k*135+n*56);
 box(shelf,[0x214040,0x51253a,0x402034,0x28243b][(n+k)%4],x,y+h/2,.305,.105,h,.157);
 box(shelf,gold,x,y+.222,.387,.099,.018,.009)}}bake(shelf)
 }
 for(let j of [-1,1])box(q,bone,j*.276,.786,.13,.532,.054,.676,j*.091).rotation.z=j*.092;
 s.book=group(q,0,.812,.11);box(s.book,bone,.245,0,0,.47,.015,.65);
 cyl(q,0x94867a,0,.77,-1.31,.201,1.54,.277);cyl(q,bone,0,1.547,-1.31,.387,.094);
 s.bird=bird(q,0,1.59,-1.31,1.41);s.bird.visible=H.window;
 pick(s.bird,()=>questions());pick(s.plate,()=>{if(!H.window)releaseBird();else questions()})
 }
 if(i===1){
 s.crate=group(q,-.38,0,.25);let c=s.crate;
 box(c,'oak',0,.47,0,1.07,.898,.79);for(let j of [-1,1])box(c,brass,j*.378,.468,0,.052,.941,.811);
 box(c,gold,0,.581,.409,.105,.13,.018);box(c,0x1e161e,0,.61,.424,.033,.056,.015);for(let y of [.12,.71,.897])box(c,brass,0,y,.405,1.078,.034,.026);contact(c,0,0,0,3.24,2.73);
 box(q,night,0,.015,.31,1.18,.025,.591);elegantEye(q,0,.055,.31);
 let lp=s.lamp=group(q,.94,.022,.67,1.67);model(lp,'lamp',0,0,0);light(lp,0,-.044,0,.93,false);
 pick(lp,lantern);pick(c,moveBox);s.gaze=0;s.heart=.65;s.pulseGap=.784
 }
 if(i===2){
 s.guests=[];clock(q,0,0,-2,1.456);
 for(let k=0;k<6;k++){
 let a=k*pi/3,g=group(q,2.25*cos(a),0,1.57*sin(a)-.192);
 for(let j of [-1,1]){let dancer=dancers(g,.463*j,0,0,j>0?1:0);dancer.a.rotation.y=-j*pi/2;pick(dancer.a,strike)}
 s.guests.push(g)
 }
 }
 if(i===3){
 let c=s.feline=group(q);model(c,'cat',0,0,0,1.34);contact(c,0,0,0,1.47,1.92);
 s.prints=group(q);
 for(let j=0;j<7;j++){
  let foot=group(s.prints,.131*sin(j*3.52),.008,-.22+j*.28,.76);foot.rotation.y=.18*cos(j*3.51);
  ball(foot,0x0b080c,0,0,0,.069,.005,.067);
  for(let k=-1.5;k<=1.5;k++)ball(foot,0x0b080c,k*.046,0,.108-.017*k*k,.019,.005,.028)
 }
 bake(s.prints);s.tail=group(c,0,.195,-.23);mesh(s.tail,new B.TubeGeometry(new B.CatmullRomCurve3([[0,0,0],[.28,.18,0],[.387,.72,0],[.243,.76,.02]].map(p=>new B.Vector3(...p))),14,.028,7,false),0x131321)
 s.blocks=[];
 for(let r=0;r<9;r++)for(let j=-3;j<=3;j++){
 let brickFace=mat('slab').clone();brickFace.color.setHex([0x9e5c40,0xdc7a54,0xba684d,0xce8f65][(r+j+4)%4]);patina(brickFace);
 let m=box(q,brickFace,j*.461,.132+r*.25,-.44,.453,.245,.34);if(Math.abs(j)<1&&r<6)s.blocks.push(m)
 }
 for(let j of [-1,1]){cyl(q,'oak',j*1.914,.402,-.29,.32,.804,.34);for(let k of [.15,.65])cyl(q,brass,j*1.914,k,-.29,.355,.067)}
 pick(c,()=>{fx('cat');s.startle=time;say('It turns away from the wall.|牠背過身去。')});
 }
 if(i===4){
 s.chimes=[];s.lastRing=[-5,-5,-5,-5];
 for(let j=0;j<4;j++){
 let q1=group(q,(j-1.5)*.769,1.79,0),k=.86+j*.158;
 cyl(q1,brass,0,1.89,0,.029,3.76);let b=group(q1,0,0,0);
 let M=[0xcde3ff,0xecad39,0xc8835d,0x697082][j];
 let bell=model(b,'bell',0,-.51*k,0,k);bell.material=new B.MeshPhongMaterial({color:M,side:B.DoubleSide,specular:0xeee0b4,shininess:31});
 patina(bell.material);s.chimes.push(b);pick(b,()=>ringNote(j));
 cyl(q,brass,q1.position.x,.543,.37,.094,1.08,.131);
 pick(ball(q,M,q1.position.x,1.061,.37,.126),()=>ringNote(j));
 }
 for(let j of [-1,1])for(let l=0;l<5;l++){
 let x=(2.04+l*.347)*j;
 cyl(q,gold,x,2.9,-1.4,.019,4.4);
 for(let k=0;k<5;k++)model(q,'bell',x,.62+.546*k,-1.4,.56)
 }
 }
 if(i===5){
 let mirror=group(q,0,1.54,0);s.mirror=mirror;
 for(let [r,m] of [[1.03,brass],[.976,gold],[.938,brass],[.91,gold]])ring(mirror,m,0,0,0,r,.031).scale.y=1.283;
 for(let n=0;n<36;n++)ball(mirror,gold,.968*cos(n*pi/18),1.261*sin(n*pi/18),.043,.034,.034,.021)
 for(let x of [-1,1]){model(q,'pillar',1.18*x,.025,0,1.21);light(q,1.17*x,3.21,0,1)}
 let glass=mesh(mirror,new B.CircleGeometry(.91,88),lit(0x899bb7),0,0,-.024,1,1.28,1);glass.material.map=tex[3];
 let plate=mesh(mirror,new B.CircleGeometry(.91,88),lit(0xffefcd),0,0,-.004,1,1.28,1);plate.material.map=tex.silver;plate.material.transparent=true;plate.material.opacity=0;s.face=plate;
 let cloth=s.sheet=group(mirror,0,1.5,.16);
 velvet(cloth)
 pick(mirror,unveil);if(s.mode==='passage')caption('Footsteps going down|腳步聲一路往下',3)
 }
 drawUI()
}
function releaseBird(){
 if(H.window)return;H.window=true;s.bird.visible=true;save('house',H);s.flew=time;s.cawAt=time;fx('book');record('book');caption('A rush of wings|振翅聲');drawUI()
}
function ask(i){
 closePaper();H.asks++;H.questions.push(i);if(H.questions.length>64)H.questions.shift();s.bookAt=time;s.cawAt=time;fx('book');record('book');s.reply=time+.87;mark(0);drawUI()
}
function moveBox(){
 if(H.phase===0){H.phase=1;fx('wood');record('wood');s.moved=time;caption('A beat below the chest|木箱下方傳來心跳');drawUI()}
 else if(H.phase===1){H.phase=2;s.gazeAt=time;record('pulse');say('The sound follows me.|聲音跟著我。');drawUI()}
 else if(H.phase===2)lookDown();save('house',H)
}
function lantern(){H.lantern=!H.lantern;record('click');fx('click');save('house',H);drawUI()}
function lookDown(){
 if(H.phase!==2)return;H.phase=3;s.down=time;record('pulse');fx('pulse',1);say('There is nothing in my hands.|我的手裡空無一物。',3);mark(1);drawUI()
}
function strike(){
 if(s.mode!=='room'||s.frozen||H.color>=6)return false;
 s.frozen=true;s.chime=time;fx('bell',.96,0,3);record('key');caption('The dance stops.|舞步停了。',1.55);drawUI()
}
function brick(k){
 if(k<0&&!H.brick||k>0&&H.brick===6)return
 H.brick+=k;s.brickAt=time;fx('brick',.674,(H.brick-3)/5);record('brick');
 if(H.brick===6){s.tailAt=time;mark(3);say('A cry behind the mortar.|灰泥後，傳來一聲低鳴。');fx('cat',.51,-.09,0,.74)}
 if(k<0&&H.brick===0){H.cleared++;say('Only the prints remain.|只剩腳印。')}
 save('house',H);drawUI()
}
function ringNote(i){
 bells(i);s.lastRing[i]=time;fx('bell',1,(i-1.5)*.41,i);caption(T(metals[i])+'   ♫');
 if(new Set(H.notes.map(n=>n.i)).size===4)mark(4);
 s.plate.material.map=tex[8+i];save('house',H);drawUI()
}
function unveil(){
 if(s.mode!=='room')return false;phase('endhouse');fx('book');s.reprise=noteTrack(H).filter(e=>e.k!=='knock');s.idx=0;s.playTime=s.reprise.at(-1).t+1;
}
function visitor(){
 phase('visitor');hauntedDoor(true);s.finalOpen=false;caption('Someone at the door.|門外有人。')
}
function hallTick(){
 let m=s.mode,a=age();atmosphere.value=m==='visitor'?.79:.11;
 if(m==='knock'||m==='knockIn'||m==='visitor'){
 let ending=m==='visitor';
 let t=ending?s.finalOpen?ease(time-s.openAt,0,1.54):0:m==='knockIn'?ease(a,0,1.38):0;
 s.entry.rotation.y=1.67*t+(m==='knock'&&s.rap!=null?.027*Math.exp(-12*(time-s.rap)):0);
 view(0,1.553,mix(3.53,ending?1.74:.42,t),0,0,fit(3.86,5.21,3.53,98)-t*(ending?3:0),.36)
 if(m==='knockIn'&&a>1.43)hall(0)
 if(ending&&!s.finalOpen){
 if(a>=5&&!s.skip&&s.echoIndex<H.knocks.length){s.skip=true;drawUI()}
 while(s.echoIndex<H.knocks.length&&a>1+H.knocks[s.echoIndex]){
 fx('knock',.9);s.echoIndex++;caption('◆ '.repeat(s.echoIndex),1.26);if(s.echoIndex===H.knocks.length)drawUI()}
 }else if(ending&&s.finalOpen&&time-s.openAt>2.1&&!s.finished){s.finished=true;H.complete=true;save('house',H);drawUI();say('You have been haunting this house all along.|原來，徘徊在這棟屋裡的幽靈一直是你。',6,true)}
 return
 }
 if(m==='hall'){
 let d=(keys.has('ArrowUp')||keys.has('w')?1:0)-(keys.has('ArrowDown')||keys.has('s')?1:0)
 if(s.goal!==null){let diff=wrap(s.goal-s.hallYaw);s.hallYaw+=diff*(1-Math.exp(-dt*6));if(Math.abs(diff)<.005)s.goal=null}
 if(d){
 s.x-=sin(s.hallYaw)*d*dt*2.31;s.z-=cos(s.hallYaw)*d*dt*2.31;
 let r=Math.hypot(s.x,s.z);if(r>3.39){s.x*=3.39/r;s.z*=3.39/r}
 beat('stepAt',.39,()=>{fx('step',.42);record('step');H.steps++})
 }
 let idx=(Math.round(s.hallYaw*3/pi)%6+6)%6;if(idx!==H.door&&s.goal===null){H.door=idx;drawUI()}
 view(s.x,1.54,s.z,s.hallYaw,.053,fit(4.14,6.16,4.32,97))
 fill.position.set(-sin(s.hallYaw)*3,1.75,-cos(s.hallYaw)*3);
 return
 }
 if(m==='enter'){
 let r=H.door*pi/3,t=ease(a,0,reduce()?.69:1.79);s.sides[H.door].hng.rotation.y=ease(t,.2,.67)*1.67;
 view(mix(s.fromX,-4.54*sin(r),t),1.526,mix(s.fromZ,-4.54*cos(r),t),s.fromYaw+wrap(r-s.fromYaw)*ease(t,0,.69),.04*(1-t),68);
 if(t<.91)beat('stepAt',.41,()=>{record('step');fx('step',.42);H.steps++});
 if(t>=1)buildRoom(H.door);return
 }
 if(m==='passage'){
 let d=ease(a,.02,3.64),z=mix(8.69,3.66,d),progress=clamp((z-4.48)/4.3),alt=1.73*progress;
 let fov=fit(2.88,4.34,3.5,102);
 view(0,1.54+alt+.019*sin(progress*pi*20),z,0,-.31*sin(pi*(.4+.6*d)),mix(73,fov,d),.26);
 fill.position.set(.17,1.73+alt,z-.69);
 if(d<.94)beat('stepAt',.38,()=>{fx('step',.46);record('step');H.steps++});
 if(d>=1||reduce())phase('room');return
 }
 let i=s.room,t=reduce()?0:time;
 let d=(keys.has('ArrowUp')||keys.has('w')?1:0)-(keys.has('ArrowDown')||keys.has('s')?1:0);
 if(d&&m==='room'){
 let z=s.z;s.z=clamp(s.z+d*dt*1.91,-.54,1.32);
 if(z!==s.z)beat('stepAt',.42,()=>{fx('step',.35);record('step');H.steps++})
 }
 let yaw=0,pitch=-.056,x=0,y=1.54,z=3.66-s.z,fov=fit([3.57,3.15,4.46,3.84,3.66,2.88][i],4.34,3.5,102);
 if(i===0){
 pitch=-.087;s.book.rotation.z=pi*ease(time-(s.bookAt??-9),0,.77);
 if(s.reply&&time>=s.reply){s.reply=0;fx('voice');say('“Nevermore.”|「永不復焉。」',2.5,true)}
 let r=ease(time-(s.flew??-8),0,1);s.bird.position.set(-1.72*(1-r),1.59+1.24*(1-r),-1.31-1.84*(1-r));s.bird.rotation.y=-.48
 }
 if(i===1){
 let moved=ease(time-(s.moved??-10),0,.87);s.crate.position.x=H.phase?mix(-.38,-1.34,moved):-.38;
 s.lamp.visible=H.lantern;fire.intensity=H.lantern?1.7:.12;fill.intensity=H.lantern?1.62:.07;glint.intensity=H.lantern?1.35:.27;
 skyLight.intensity=H.lantern?.63:.27;s.plate.material.color.setScalar(H.lantern?.91:.21);
 let down=H.phase===3?ease(time-(s.down??-6),0,1.76):0;
 let gaze=H.phase>=2?ease(time-(s.gazeAt??-5),0,.88):0;
 x=gaze*(1-down)*.65*sin(t*1.67);y=1.39-.62*gaze*(1-down);pitch=-.213-.18*gaze-.979*down;
 z-=gaze*.82*(1-down);s.pan=H.phase===2?sin(time*2)*.41:0;
 s.pulseGap=H.phase===3?1.18:d?.47:.87;s.heart=H.phase===3?.001:H.lantern?.67+.31*gaze:1.13;
 fill.position.set(.82,.61,1.06);if(H.phase===3&&down===1&&!s.back){s.back=true;caption('Silence|寂靜');drawUI()}
 }
 if(i===2){
 if(s.frozen&&time-s.chime>1.53){
 H.color++;s.frozen=false;if(H.color===6){mark(2);say('One dancer left.|只剩下最後一位舞者。',3.1)}
 save('house',H);drawUI()
 }
 const c=[0x4774fa,0x9966ff,0x44e59a,0xff8722,0xfbeeee,0xc838fc,0xad1435][H.color];
 glint.color.setHex(c);fill.color.setHex(c);fire.color.setHex(c);s.plate.material.color.setHex(c);
 s.plate.material.color.lerp(new B.Color(0xffffff),H.color===6?0:.17);
 s.plate.material.color.multiplyScalar(H.color===6?.34:.91);
 if(!s.frozen&&!reduce())s.event+=dt;
 s.guests.forEach((g,j)=>{g.visible=j>=H.color;g.rotation.y=s.event*(j%2?1:-1)+j;g.position.z=1.21*sin(j*pi/3+s.event*.24)-.07;g.position.x=1.67*cos(j*pi/3+s.event*.24)})
 if(H.color===6){yaw=.09*sin(t*.69);x=.19*cos(t)}
 }
 if(i===3){
 s.prints.visible=H.done[3]&&H.brick===0;
 pitch=-.179;s.blocks.forEach((o,j)=>{o.visible=j<H.brick;o.position.y=.132+.25*j+(j===H.brick-1?.271*(1-ease(time-(s.brickAt??-6),0,.34)):0)});
 s.feline.visible=H.brick<6&&!H.done[3];s.feline.position.set((1-ease(H.brick,2,3))*(1+.27*sin(t*1.64)),0,.42+.37*sin(t*.87));s.feline.rotation.y=.42*sin(t);
 s.tail.rotation.z=.25*sin(t*2.22);if(H.brick===6)beat('claws',5,()=>fx('book',.29,-.2))
 }
 if(i===4){s.chimes.forEach((o,j)=>{let v=time-s.lastRing[j];o.rotation.z=reduce()?0:sin(v*10)*Math.exp(-v*2.12)*.64});pitch=.035}
 if(i===5){
 pitch=0;
 if(m==='endhouse'){
 let r=ease(a,0,1.86);s.sheet.scale.y=.001+.999*(1-r);s.sheet.visible=r<1;s.face.material.opacity=ease(a,2.37,2);
 z=mix(3.66,2.91,r);fov=fit(2.52,3.91,3,101);
 while(s.idx<s.reprise.length&&a>s.reprise[s.idx].t){let e=s.reprise[s.idx++];fx(e.k,.78,0,e.i)}
 if(a>4.83&&!s.after){s.after=true;drawUI()}
 }
 }
 view(x,y,z,yaw,pitch,fov,m==='endhouse'?0:.55)
}
