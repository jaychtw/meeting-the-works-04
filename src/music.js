"use strict";
let ac,master,air,filter,windLevel,echo,sequence,stats=null;
const noiseCache=new WeakMap();
function noiseFor(c){
 if(noiseCache.has(c))return noiseCache.get(c)
 let b=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=b.getChannelData(0),a=1;
 for(let i=0;i<d.length;i++){a=a*16807%2147483647;d[i]=a/1073741824-1}
 noiseCache.set(c,b);return b
}
function audio(){
 if(!pref.sound)return;
 try{
 if(!ac){
 ac=new AudioContext();master=ac.createGain();master.connect(ac.destination);
 let tail=ac.createDelay(),feedback=ac.createGain(),damp=ac.createBiquadFilter();
 tail.delayTime.value=.206;feedback.gain.value=.234;damp.frequency.value=1650;
 tail.connect(damp).connect(feedback);feedback.connect(tail);feedback.connect(master);echo=tail;
 air=ac.createBufferSource();air.buffer=noiseFor(ac);air.loop=true;
 filter=ac.createBiquadFilter();filter.frequency.value=380;windLevel=ac.createGain();windLevel.gain.value=0;
 air.connect(filter).connect(windLevel).connect(master);air.start();
 }ac.resume();level()
 }catch{pref.sound=false}
}
function level(){
 if(!ac)return;
 master.gain.setTargetAtTime(pref.sound&&running&&!paused?clamp(pref.volume)*.7:0,ac.currentTime,.03)
 if((!pref.sound||paused||!running)&&window.speechSynthesis)speechSynthesis.cancel()
}
function speak(line){
 if(!pref.sound||!pref.voice||!window.speechSynthesis)return;
 let voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith(pref.zh?'zh':'en'));if(!voice)return;
 speechSynthesis.cancel();let a=new SpeechSynthesisUtterance(T(line));a.voice=voice;a.lang=voice.lang;a.pitch=.68;a.rate=.81;a.volume=pref.volume;speechSynthesis.speak(a)
}
function score(c,out,key,when,vol=1,pan=0,i=0){
 let stereo=c.createStereoPanner();stereo.pan.value=clamp(pan,-1,1);stereo.connect(out);if(c===ac)stereo.connect(echo);
 function note(f,g,d,wait=0,type='sine',end=f,att=.008){
  let t=when+wait,n=c.createGain(),o;
  if(type=='air'){o=c.createBufferSource();o.buffer=noiseFor(c);o.loop=true;let b=c.createBiquadFilter();b.type='bandpass';b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(end,t+d);o.connect(b).connect(n)}
  else{o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);o.connect(n)}
  n.gain.setValueAtTime(.00001,t);n.gain.linearRampToValueAtTime(Math.max(.00002,g*vol),t+att);n.gain.exponentialRampToValueAtTime(.00001,t+d+att);
  n.connect(stereo);o.start(t);o.stop(t+d+att+.04)
 }
 switch(key){
 case 'knock':case 'brick':case 'step':case 'wood':{
 let f=({knock:118,step:70,brick:186,wood:103})[key];note(f,.5,.39,0,'sine',f*.69);note(f*1.8,.18,.16);note(f*4.6,.36,.14,0,'air',f);note(900,.065,.29,.03,'air',420);break}
 case 'door':note(119,.12,1.5,0,'triangle',66,.09);note(480,.068,.77,.07,'triangle',256,.12);note(805,.177,1.7,0,'air',308);note(84,.42,.5,.68,'sine',48);break;
 case 'pulse':for(let j of [0,.188]){note(91,j?.29:.48,.32,j,'sine',38,.024);note(185,.35,.27,j,'air',94,.019)}break;
 case 'bird':for(let j=0;j<5;j++)note(262+j*19,.053,.45,j*.032,'sawtooth',123,.08);note(795,.21,.65,.03,'air',326);break;
 case 'voice':for(let j of [0,.32,.57]){note(j===.57?128:156,.109,.65,j,'triangle',94,.07);note(537,.22,.7,j,'air',298,.061)}break;
 case 'click':case 'key':note(816,.148,.11);note(3159,.22,.11,0,'air',844);note(428,.096,.21,.078);break;
 case 'book':case 'steel':note(870,.39,1,0,'air',2892,.13);note(1420,.074,.74,.11,'triangle',1028,.1);break;
 case 'cat':note(498,.128,.63,0,'triangle',338,.15);note(595,.094,.54,.18,'triangle',401);break;
 case 'thunder':note(286,.86,2.9,0,'air',45,.1);note(44,.23,3,.03,'sine',31,.13);note(752,.36,.57,0,'air',125);break;
 case 'wave':note(980,.22,3.9,0,'air',263,1.1);note(2950,.063,2.44,.42,'air',924,.6);break;
 case 'bell':{
 let f=[784,392,293.665,98][i%4];[1,2.001,2.38,3.002,4.17,5.39].forEach((m,k)=>note(f*m,.21/(1+k*.63),4.6/(1+k*.45)));note(f*.5,.146,3);note(3300,.115,.07,0,'air');break}
 case 'waltz':{
 let b=[146.83,110,130.81,110][Math.floor(i/3)%4];if(i%3===0)note(b,.22,1.86);
 else{note(b*2,.062,1.24,0,'triangle');note(b*3,.057,1.11)}
 note([587,698,880,831,659,440,523,659,784,932,880,554][i%12],.084,1.4,.028,'sine',undefined,.038);break}
 case 'drone':note(73.416,.133,5.8,0,'sine',73.29,.72);note(110,.071,4.81,.23,'triangle',109.49,.73);note(220,.044,4,.31,'sine',221,.81);break
 }
}
function fx(k,v=.75,pan=0,i=0,delay=0){if(ac&&pref.sound&&!paused)score(ac,master,k,ac.currentTime+delay,v,pan,i)}
function beat(key,gap,fn){if(!(s[key]>time)){s[key]=time+gap;fn()}}
function ambience(){
 let m=s.mode,a=age(),i=s.m===0?s.floor:s.room>=0?rooms[s.room]:-1;
 if(ac){let rain=['rain','water','knock','visitor'].includes(m);filter.frequency.setTargetAtTime((rain?3420:i===4?944:358)+88*sin(time*.7),ac.currentTime,.3);
 windLevel.gain.setTargetAtTime(rain?.062:i===4||m==='roof'?.042:.018,ac.currentTime,.3)}
 if(m==='hall'||m==='room'){
  beat('nextEcho',6.5+sin(time)*2,()=>{let events=H.events.filter(e=>['step','brick','click','wood','key','book'].includes(e.k)).slice(-4);
   if(events.length<2)return;
   let pan=sin(time)>0?.87:-.87,delay=0;events.forEach((e,j)=>{if(j)delay+=clamp(e.t-events[j-1].t,.13,.84);fx(e.k,.32,pan,0,delay)});caption(pan>0?'On your right … an echo|右邊……有回聲':'To your left … an echo|左邊……有回聲',2)})
 }
 if(['endhouse','visitor','author','water'].includes(m))return;
 if(m==='climb'&&s.step<stopAt(s.floor)-5)return;
 let quiet=m==='door'||m==='climb',v=quiet?.24:.8;
 if(quiet&&i<5)beat('clue',6,()=>caption(sounds[i],2));
 if(i===0)beat('heart',s.pulseGap||.89,()=>{fx('pulse',v*(s.heart||.58),s.pan||0);s.lastPulse=time});
 if(i===1&&Math.floor(time*1.9/pi)!==s.swing){s.swing=Math.floor(time*1.9/pi);fx('steel',v,0)}
 if(i===2&&!s.frozen)beat('waltz',.46,()=>{s.music=((s.music||0)+1)%12;fx('waltz',v,0,s.music)});
 if(i===3)beat('rumble',5,()=>fx('thunder',v*.57));
 if(i===4)beat('surf',3.7,()=>fx('wave',v));
 if(i===5&&m==='room'&&!H.window)beat('tapping',3.2,()=>{fx('knock',.24,-.8);fx('knock',.19,-.8,0,.25)});
 if(i===6)beat('scratch',4,()=>fx('book',.31,.65))
}
async function waveFile(){
 let events=noteTrack(H),rate=24000,n=Math.ceil(rate*(events.at(-1).t+3)),ctx=new OfflineAudioContext(1,n,rate);
 for(let e of events)score(ctx,ctx.destination,e.k,.05+e.t,.75,0,e.i)
 let data=(await ctx.startRendering()).getChannelData(0),buf=new ArrayBuffer(44+n*2),d=new DataView(buf)
 function wr(i,v,len=4){if(typeof v==='string'){for(let j=0;j<v.length;j++)d.setUint8(i+j,v.charCodeAt(j))}else if(len===4)d.setUint32(i,v,true);else d.setUint16(i,v,true)}
 wr(0,'RIFF');wr(4,36+n*2);wr(8,'WAVEfmt ');wr(16,16);wr(20,1,2);wr(22,1,2);wr(24,rate);wr(28,rate*2);wr(32,2,2);wr(34,16,2);wr(36,'data');wr(40,n*2)
 for(let j=0;j<n;j++)d.setInt16(j*2+44,Math.tanh(data[j]*1.8)*30000,true)
 return new Blob([buf],{type:'audio/wav'})
}
