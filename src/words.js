"use strict";
const $=id=>document.getElementById(id),clamp=(a,b=0,c=1)=>Math.min(c,Math.max(a,b)),mix=(a,b,t)=>a+(b-a)*t,smooth=x=>clamp(x)**2*(3-2*clamp(x)),ease=(x,start,dur)=>smooth((x-start)/dur),pi=Math.PI,TAU=pi*2,{sin,cos}=Math;
const titles=['The Tower of Remembrance|記憶之塔','The House That Listens|聆聽之屋'];
const works=['The Tell-Tale Heart|洩密的心','The Pit and the Pendulum|陷坑與鐘擺','The Masque of the Red Death|紅死病的面具','The Fall of the House of Usher|厄舍府的沒落','Annabel Lee|安娜貝爾・李','The Raven|烏鴉','The Black Cat|黑貓','The Bells|鐘聲'];
const roman=['I','II','III','IV','V','VI','VII'],rooms=[5,0,2,6,7,3];
const whispers=[
'I knew the grain of every board.|每一塊地板的紋路，我都記得。',
'I gave the hours a cutting edge.|是我，替時光開了刃。',
'I had left my name off the guest list.|賓客名冊上，唯獨少了我自己的名字。',
'I remember drawing that crack.|我記得親手畫下了那道裂縫。',
'I can still hear the sea from here.|在這裡，我仍聽得見海。'];
const sounds=['A pulse beneath the boards|木板下的心跳','Steel through air|利刃劃破空氣','A waltz behind the door|門後的圓舞曲','Stone under strain|石牆在呻吟','Waves on the shingle|海浪拍岸','A tapping at the glass|輕叩窗櫺','Claws on brick|磚上的爪聲','Four bells, far away|遙遠的四種鐘聲'];
const colours=['Blue|藍','Purple|紫','Green|綠','Orange|橙','White|白','Violet|紫羅蘭','Black|黑'], metals=['Silver|銀','Gold|金','Brass|銅','Iron|鐵'];
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('mtw4.'+k))??f}catch{return f}};
let writable=true;
const save=(k,v)=>{try{localStorage.setItem('mtw4.'+k,JSON.stringify(v))}catch{writable=false}};
const pref=Object.assign({zh:false,sound:true,volume:.57,sub:true,voice:false,still:matchMedia('(prefers-reduced-motion: reduce)').matches},read('pref',{}));
if(!Number.isFinite(pref.volume))pref.volume=.57;pref.volume=clamp(pref.volume);
const T=v=>String(v??'').split('|')[pref.zh?1:0]??String(v??'').split('|')[0];
const choose=(en,zh)=>pref.zh?zh:en;
const blank=()=>({knocks:[],events:[],notes:[],done:[false,false,false,false,false],visits:[],asks:0,steps:0,brick:0,cleared:0,color:0,door:0,lantern:true,phase:0,register:0,window:false,focus:0,questions:[],angle:0});
function checked(h){
 const v=blank();if(!h||!['knocks','events','notes','done','visits','questions'].every(k=>Array.isArray(h[k])))return v;
 if(h.done.length!==5||!h.done.every(x=>typeof x==='boolean')||h.phase<0||h.phase>3||h.brick<0||h.brick>6||
 !['color','door','phase','brick','asks','steps','register'].every(k=>Number.isSafeInteger(h[k])&&h[k]>=0)||!['angle','color','door','phase','brick','asks','steps','register'].every(k=>Number.isFinite(h[k]))||
 h.knocks.length>24||h.notes.length>64||h.events.length>512||h.visits.length>5||h.door<0||h.door>5||h.color<0||h.color>6||h.register<0||h.register>3||
 !h.knocks.every((t,i)=>Number.isFinite(t)&&t>=0&&t<=45&&(!i||h.knocks[i-1]<=t))||!h.notes.every((n,i)=>n&&[0,1,2,3].includes(n.i)&&Number.isFinite(n.t)&&n.t>=0&&(!i||(n.t-h.notes[i-1].t>=0&&n.t-h.notes[i-1].t<=3.01)))||!h.events.every(e=>e&&typeof e.k=='string'&&Number.isFinite(e.t))||!h.visits.every(i=>[0,1,2,3,4].includes(i)))return v;
 return Object.assign(v,h)
}
let H=checked(read('house',null)),s={},time=0,dt=0,paused=false,viewX=0,viewY=0,keys=new Set(),running=false;
const age=()=>time-s.since,reduce=()=>pref.still,act=(name,fn,on=false)=>({name,fn,on});
function resetView(){viewX=viewY=0}
function phase(mode){s.mode=mode;s.since=time;resetView();s.nudge=0;clearMessage();drawUI()}
let msg='',until=0,noise='',hush=0;
function say(str,d=3.4,voice=false){msg=str;until=time+d;$('message').textContent=T(str);if(voice)speak(str)}
function clearMessage(){say('',0);caption('',0)}
function caption(str,d=1.5){noise=str;hush=time+d;$('noise').textContent=pref.sub?T(str):''}
function record(k,p=0){if(s.m!==1)return;H.events.push({t:+time.toFixed(3),k,p});if(H.events.length>510)H.events.splice(0,2)}
function mark(i){if(!H.done[i]){H.done[i]=true;H.visits.push(i)}save('house',H)}
function bells(i,t=age()){if(!H.notes.length)s.first=t;let last=H.notes.at(-1);let gap=last&&Number.isFinite(s.lastNote)?clamp(t-s.lastNote,.1,3):.65;
 H.notes.push({i,t:last?+(last.t+gap).toFixed(3):0});s.lastNote=t;H.register=i;
 if(H.notes.length>64)H.notes.shift();
}
function noteTrack(h){
 let notes=h.notes.map(n=>({k:'bell',t:1.25+n.t-h.notes[0].t,i:n.i})),end=(notes.at(-1)?.t||2)+3.2;
 let length=Math.max(9,end),track=[...notes];
 for(let t=0;t<length;t+=3)track.push({k:'drone',t,i:0})
 let actions=h.events.filter(e=>['step','wood','click','brick','pulse','door','book','key'].includes(e.k)).slice(-30);
 actions.forEach((e,i)=>track.push({k:e.k,t:.12+(length-1)*i/Math.max(1,actions.length),i:e.p||0}));
 for(let t of h.knocks)track.push({k:'knock',t:length+t,i:0});return track.sort((a,b)=>a.t-b.t)
}
