"use strict";
const pitch=pi/24, stopAt=i=>24*(i+1),heightAt=n=>Math.floor(n/24)*3.78+clamp(n%24-3,0,18)*.21;
function spiral(n,r=4.5,y=heightAt(n),parent=world){
 let a=n*pitch,o=group(parent,-r*sin(a),y,-r*cos(a));o.rotation.y=a;return o
}
function staircase(){
 setStage(0x090e1c,.082);s.stations=[];skyLight.intensity=.49;
 let arch=group(world);
 box(arch,'stone',0,1.91,-4.61,3.53,6.9,.26);
 box(arch,'stone',1.06,1.91,-2.65,.28,6.9,3.87,-.08);
 for(let j=0;j<=144;j++){
 let y=heightAt(j),k=j%24,f=Math.floor(j/24),l=spiral(j,0,y,arch);
 // Radial treads overlap at the inner edge, with a continuous cap rail.
 box(l,'slab',0,-.133,-3.06,.605,.265,3.01);
 box(l,0x9f886b, .25,-.035,-3.02,.037,.054,2.93);
 box(l,0x29252b,0,-.23,-1.63,.26,.52,.195);
 if(j%2===0){cyl(l,0x292631,0,.42,-1.61,.032,.94,.048,8);ball(l,brass,0,.67,-1.61,.054);ball(l,gold,0,.91,-1.61,.05)}
 let d=heightAt(j+1)-y;box(l,brass,-.102,.9+d*.5,-1.605,.242+d*.48,.065,.067,pitch/2).rotation.z=-Math.atan2(d,.21);
 if(k===0&&j>0||k>=22||k<=2&&j!==0)continue
 if(j<=2)continue;
 let matName=f===2||f===3?'cloth':'stone';
 if(k%4===3){
 let panel=spiral(j+1.5,4.593,y,arch);
 if(k===11||k===19){
 for(let z of [-1,1])box(panel,matName,z*.858,2.34,0,1.04,8.03,.23);
 box(panel,matName,0,-1.16,0,.7,4.25,.27);
 box(panel,matName,0,5.25,0,.7,3.49,.27);
 painting(panel,5,0,2.23,-.26,1.3,3);
 for(let x of [-.315,0,.315])box(panel,brass,x,2.23,.12,.045,2.5,.07);
 for(let y1 of [.96,2.61,3.52])box(panel,brass,0,y1,.12,.78,.073,.11);
 }else box(panel,matName,0,2.34,0,2.67,8.03,.23);
 box(panel,0x594039,-.25,.22,.144,2.37,.13,.09).rotation.z=-.327;
 if(k===7||k===15)model(panel,'pillar',-.25,0,.167,2.22,0x938794)
 }
 }
 // Recessed landing walls and rooms are separated vertically by two flights.
 for(let i=0;i<=5;i++){
 let n=stopAt(i),g=spiral(n),out=spiral(n,4.5,heightAt(n),arch);
 for(let j of [-1,1])box(out,i===2?'cloth':'stone',1.59*j,2.36,-.103,1.18,7.72,.25);
 box(out,'stone',0,5.3,-.11,2.1,4.04,.25);
 box(out,'stone',0,-.76,-.1,2.06,1.48,.3);
 let door=hinged(g,[0,0,2,1,1,1][i]);
 if(i===5)door.visible=false;else pick(door,()=>s.mode==='door'&&s.floor===i?openDoor():false);
 s.stations.push({g,door});
 }
 cyl(arch,'stone',0,10.43,0,.49,30,.63,24);
 cyl(arch,'stone',0,27.6,0,5.8,.2,5.8,48);
 bake(arch);
 for(let i=0;i<6;i++){
 let o=spiral(i*24+11,4.18);halo(o,0,2.27,.05,3.1,0x7099ee,.29);dust(o,0,.7,1,2.6,3.6,2.5,43)
 }
 s.hand=model(world,'hand',0,0,0,1.56);s.hand.visible=false;
 summit(s.stations[5].g);selectFloor();
}
function selectFloor(){
 let i=s.floor;
 if(i!==5){let {g}=s.stations[i];if(!s.stations[i].play)s.stations[i].play=threshold(g,i)}
}
function dancers(p,x,y,z,i){
 let a=group(p,x,y,z),body=model(a,'gown'+(i%2),0,0,0,1,[0xffcebe,0xbabbf5,0x9c9afc][i%3]);
 let mask=model(a,'mask',0,1.54,0,1.02);
 contact(a,0,0,0,1.75,1.5);
 return{a,body,mask}
}
function threshold(p,i){
 let g=group(p),stage={g},u=group(g);stage.u=u;
 let plate=painting(u,i,0,1.48,-4.22,8.2,8.2);if(i===4||i===3)shiver(plate,i===4);stage.plate=plate;
 for(let j of [-1,1])box(g,'stone',j*3.86,1.4,-2.18,.14,6,4.36);
 if(i!==1&&i!==4)box(g,i===3?'slab':'oak',0,-.095,-1.73,7.7,.18,3.58)
 if(i===0){
 box(g,0x050410,0,.026,-.78,1.78,.02,.64);
 for(let x of [-.79,.79])box(g,'oak',x,.067,-.755,.65,.102,.625);
 box(g,'oak',0,.064,-.455,2.22,.094,.21);
 let b=box(g,'oak',0,.19,-1.07,1.86,.088,.38);b.rotation.x=.45;b.rotation.z=.123;
 let eye=group(g,0,.078,-.75);ball(eye,0xc3c8b7,0,0,0,.152,.091,.108);ball(eye,0x79a0bd,0,.053,.065,.066,.06,.061);ball(eye,0x19303a,0,.073,.097,.036,.032,.032);ball(eye,lit(0xffffff),.014,.096,.114,.009);
 stage.eye=eye;light(g,-.715,.088,-.646,.83)
 }else if(i===1){
 let pivot=stage.blade=group(g,0,3.51,-.52);
 cyl(pivot,0xb2a490,0,-1.02,0,.025,2.2);cyl(pivot,0x42353c,0,-1.04,0,.013,2.17);
 let shape=new B.Shape();shape.moveTo(-.73,-1.92);shape.quadraticCurveTo(0,-2.93,.73,-1.92);shape.quadraticCurveTo(0,-2.38,-.73,-1.92);
 mesh(pivot,new B.ExtrudeGeometry(shape,{depth:.042,bevelThickness:.018,bevelSize:.01,bevelSegments:3}),0xc2dae5)
 let pts=[];for(let n=0;n<33;n++){let t=n/32;pts.push(new B.Vector3(mix(-.73,.73,t),-1.92-2.02*t*(1-t),.058))}
 mesh(pivot,new B.TubeGeometry(new B.CatmullRomCurve3(pts),36,.009,5,false),lit(0xf3fbff))
 ball(pivot,gold,0,-2.121,.084,.078);dust(g,0,-1,-1.5,4,4,2,155,0xff7824);
 }else if(i===2){
 clock(g,0,0,-3.43,1.13);
 stage.guests=[[-.57,-.97],[.64,-1.13],[-.95,-1.79],[.93,-2.05],[-.26,-2.38],[.34,-2.7]].map(([x,z],j)=>dancers(g,x,0,z,j));
 box(g,0x731525,0,.003,-1.84,1.18,.016,3.83);for(let x of [-.54,.54])box(g,gold,x,.014,-1.84,.023,.012,3.83)
 }else if(i===3){
 let points=[];for(let j=0;j<=17;j++)points.push(new B.Vector3((sin(j*86)*.12+(j-8)*.038),3.9-j*.25,-2.14+sin(j)*.06))
 stage.crack=mesh(u,new B.TubeGeometry(new B.CatmullRomCurve3(points),32,.017,6,false),lit(0xb5ddff,true,.5));stage.flash=halo(u,0,1.8,-2.7,5,0x9bcaff,.24)
 for(let j=0;j<23;j++)box(g,0x434456,sin(j*25)*1.1,.06,-1.3+sin(j*3.8)*.52,.09+(j%4)*.053,.12,.14,j).rotation.z=j
 }else{
 plate.position.set(.06,1.55,-3.73);plate.scale.set(7.78,7.78,1);
 stage.fog=[];for(let n=0;n<12;n++)stage.fog.push(halo(g,0,.14,-n*.18,1.75,0xb0e6ff,.155));
 // Keep the shoreline unbroken right down to the doorsill.
 }
 dust(g,0,.13,-1,3,3.52,2,54);g.visible=false;return stage
}
function stageTime(i,l,f){
 let a=age(),t=reduce()?1.5:time;
 if(i===0){
 l.eye.scale.y=.026+.85*clamp(11*(.976-cos(time*2.56)));l.eye.rotation.y=.22*sin(time);
 s.heart=.5+f*.91;s.pulseGap=.88-.32*f;
 fill.color.setHex(0xffa65b);fill.intensity=0.6+.57*Math.exp(-12*(time-(s.lastPulse||0)))
 }else if(i===1){
 l.blade.rotation.z=sin(time*1.9)*(reduce()?.39:.59)
 }else if(i===2){
 let turn=ease(a,.74,2.15);if(!s.toll&&a>.72){s.toll=true;fx('bell',1,0,3);caption('A single chime|一聲鐘響')}
 l.guests.forEach(({a:g,mask},j)=>{let q=j%2?-1.29:1.29;g.rotation.y=q;mask.rotation.y=(-q-Math.atan2(g.position.x,1-g.position.z))*turn})
 glint.color.setHSL(.7+.36*sin(t),.76,.63);glint.intensity=1.45
 }else if(i===3){l.u.scale.x=1+.025*sin(t*2.4);let pulse=reduce()?.15:Math.pow(Math.max(0,cos(t*1.6)),24);l.flash.material.opacity=.16+.78*pulse;l.crack.material.opacity=.18+.72*pulse;glint.intensity=1.35+2.54*pulse}
 else l.fog.forEach((o,j)=>{o.position.x=sin(j*72+t*.25)*1.4;o.position.z=-1.4+1.7*sin(t*.42+j);o.position.y=.1+.14*cos(t*.5+j)})
}
function summit(p){
 let q=s.roof=group(p);q.visible=false;
 cloudy(q)
 for(let i=-4;i<=4;i++){
 box(q,'slab',i*2,-.11,-3.7,2,.22,7.8)
 box(q,'stone',i*2,.44,-6.72,2,.88,.56);box(q,0x565367,i*2,.93,-6.72,2,.125,.68);
 if(i!==0)box(q,'stone',i*2,1.29,-6.72,.95,.67,.53)
 }
 let b=s.raven=bird(q,0,1.013,-6.52,1.88);b.rotation.y=-.14;
 pick(b,()=>{if(s.mode==='roof'&&s.met)rainfall()});
 s.rain=weather(group(q,0,-.2,-5));s.rain.visible=false;
 let pool=s.pool=group(q,0,.017,-4.59);pool.visible=false;
 let surface=s.lake=poolMaterial(),water=flat(pool,surface,0,.002,0,2.45,2.82);water.rotation.x=-pi/2;water.renderOrder=1;
 let birdShadow=s.shadow=group(pool,0,.019,0);birdShadow.rotation.x=-pi/2;
 model(birdShadow,'bird',-.09,-.59,0,1.48,0x090d16).scale.y=-1.48;
 model(birdShadow,'beak',.126,-.59-.569*1.48,0,1.48,0x040709).scale.y=-1.48;
 birdShadow.position.z=-.72;birdShadow.scale.set(.8,.8,.03);birdShadow.children.forEach(o=>{o.material=lit(0x060c18,false,.95);o.renderOrder=2});

}
function startTower(i=0,door=false){
 s={m:0,floor:i,step:stopAt(i)-(door?0:24),since:time,mode:door?'door':'climb',walking:false,lean:false,tilt:0,play:null};resetView();staircase();drawUI()
}
function openDoor(){
 if(s.mode!=='door')return false;
 s.toll=false;s.lean=false;s.play=s.stations[s.floor].play;s.play.g.visible=true;
 phase('inside');fx('click');fx('door',.68,.32,0,.32);caption(sounds[s.floor]);s.heart=.5;return true
}
function reach(f){
 if(s.floor===1&&!s.lean&&!reduce()&&Math.abs(sin(time*1.9))<.46){fx('steel');say('Wait for the blade to pass.|等刀鋒盪過。',1);return}
 s.lean=!s.lean;drawUI();fx('step',.5);if(s.lean) say([
 'It looked straight at me.|它直望著我。',
 'Below the blade, no floor. Only air.|刀鋒之下，只有虛空。',
 'They have been expecting me.|他們早已等候多時。',
 'The walls draw breath with me.|牆，隨著我一起呼吸。',
 'In a kingdom by the sea …|在海邊的一個王國裡……'][s.floor],3,true)
}
function shut(){
 if(s.mode!=='inside')return;phase('shut');fx('door',.7,-.42);s.lean=false;
 s.heart=.45;s.pulseGap=.88;s.cawAt=-10
}
function ascend(){s.floor++;s.walking=true;phase('climb');selectFloor();save('tower',{floor:s.floor});say(whispers[s.floor-1],3.7,true)}
function rainfall(){s.cawAt=time;phase('rain');s.rain.visible=true;s.pool.visible=true;fx('bird',.75);caption('One low croak|一聲低啞的鳴叫',1.8)}
function reveal(){phase('water')}
function towerTick(){
 atmosphere.value=.36+.13*s.floor;let i=s.floor,n=stopAt(i),m=s.mode,a=age(),p=s.step;
 if(m==='climb'){
 let forward=keys.has('ArrowUp')||keys.has('w'),back=keys.has('ArrowDown')||keys.has('s');
 let delta=(back?-1:forward||s.walking?1:0)*dt*4.35;
 s.step=clamp(p+delta,n-24,n);
 if(Math.floor(p/2)!==Math.floor(s.step/2))fx('step',.38,sin(p)*.36);
 p=s.step;
 if(p>=n){s.walking=false;save('tower',{floor:i,door:true});if(i<5){phase('door');caption(sounds[i])}else{phase('roof');s.roof.visible=true}return}
 }
 let {g,door}=s.stations[i],tilt=ease(p,n-5,5)*(1-ease(p-n,0,1)),yaw=p*pitch,dist=2.47+.47*(1-tilt)*(i>0?ease(p,n-24,3.6):1),vY=heightAt(p)+1.53;
 if(m==='climb'||m==='door'){
 let look=(pi*.5+.333)*(1-tilt)*(i>0?ease(p,n-24,3.6):1);
 let bob=reduce()?0:.025*sin(p*pi);
 view(-dist*sin(yaw),vY+bob,-dist*cos(yaw),yaw+look,.072*(1-tilt),mix(72,fit(2.94,4.95,2.03,112),i>0?Math.max(tilt,1-ease(p,n-24,3.6)):tilt))
 fire.position.set(cam.position.x,vY+.44,cam.position.z);fire.intensity=1.75+.085*sin(time*6);
 glint.position.copy(at(spiralLight(p),0,0,0));glint.intensity=1.57;
 fill.position.copy(at(g,-1.47,1.91,.66));fill.intensity=1.91;
 if(i===5&&p>=n-8)s.roof.visible=true
 return
 }
 if(m==='inside'||m==='shut'){
 let open=m==='inside'?ease(a,.36,.96):1-ease(a,.24,.78),enter=m==='inside'?ease(a,.82,1.25):1-ease(a,0,.66);
 s.tilt=mix(s.tilt,s.lean?1:0,1-Math.exp(-dt*5));let f=s.tilt;
 let z=mix(2.03,ratio<.9?1.57:1.18,enter)-f*.63,y=mix(1.53,[1.05,1.39,1.44,1.59,1.38][i],enter)-f*(i===0?.394:.058);
 let pos=at(g,0,y,z);
 view(pos.x,pos.y,pos.z,yaw,enter*[-.281,0,-.08,0,0][i]-f*(i===0?.129:0),mix(fit(2.94,4.95,2.03,112),fit(2.0,2.64,1.81,91),enter)-f*7,.39)
 door.rotation.y=2.13*open;
 s.hand.visible=m==='inside'&&a<.9&&!reduce();if(s.hand.visible){
 let q=ease(a,0,.32)*(1-ease(a,.415,.475));s.hand.position.copy(at(g,1.02-.25*q,1.06+.318*q,1.78-1.32*q));s.hand.rotation.set(.11,yaw+.29,-.31,'YXZ')
 }
 glint.position.copy(at(g,.33,2.34,-.85));fire.position.copy(at(g,-.85,1.78,.06));fill.position.copy(at(g,.34,.98,.46));fill.intensity=.47;fire.intensity=.65;glint.intensity=1;
 stageTime(i,s.play,f);if(m==='shut'&&a>1.18){s.play.g.visible=false;glint.color.setHex(0xa8cdff);ascend()}
 return
 }
 let prog=m==='roof'?ease(a,.04,3.78):1,dn=m==='water'||m==='author'?m==='author'?1:ease(a,0,2.8):m==='rain'?ease(a,2,3)*.71:0;
 if(m==='water')dn=.71+.29*dn;
 let pos=at(g,0,1.56-.19*dn,mix(2.03,-3.22,prog)-dn*1.27);
 view(pos.x,pos.y,pos.z,yaw,-1.49*dn,mix(fit(3.6,4.57,3.43,101),fit(2.13,3.38,1.39,118),dn),.4*(1-dn));
 atmosphere.value=1;fill.intensity=.26;glint.position.copy(at(g,-1,3.45,-6.3));glint.intensity=2.27;fire.position.copy(at(g,2,2,-4.9));fire.intensity=1.45;skyLight.intensity=.75;
 if(m==='roof'){if(a>=3.8&&!s.met){s.met=true;drawUI()}return}
 let rain=m==='rain'?ease(a,1.25,3):1,show=m==='water'?ease(a,2.72,1.62):m==='author'?1:0;
 if(m==='rain'&&a>=4.68&&!s.wet){s.wet=true;caption('Rain gathering at your feet|雨水在腳邊匯聚');drawUI()}
 s.pool.scale.setScalar(Math.max(.001,rain));s.shadow.visible=show<.3&&rain>.63;s.shadow.children.forEach(o=>o.material.opacity=.95*(1-ease(show,0,.3)));s.rain.visible=show<.33;
 s.lake.uniforms.reveal.value=show;s.lake.uniforms.t.value=time;s.lake.uniforms.still.value=reduce()?1:ease(show,0,.52);
 if(m==='water'&&a>5.4){save('tower',{floor:5,complete:true});phase('author')}
}
const lightPos=new B.Object3D();
function spiralLight(p){let a=(p+6)*pitch;lightPos.position.set(-3.45*sin(a),heightAt(p)+2.53,-3.45*cos(a));return lightPos}
