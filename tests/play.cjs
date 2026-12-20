const fs=require("fs"),path=require('path'),vm=require('vm'),assert=require('node:assert/strict'),THREE=require('../vendor/three.min.js');
const data=new Map(),nodes=new Map(),noop=()=>{},ctx=new Proxy({},{get:(t,k)=>t[k]||(()=>({addColorStop:noop}))});
class E{constructor(){this.style={};this.dataset={};this.children=[]}append(...v){this.children.push(...v)}replaceChildren(...v){this.children=v}querySelector(){return new E()}focus(){}addEventListener(){}setAttribute(){}getContext(){return ctx}toDataURL(){return ''}showModal(){this.open=true}close(){this.open=false}}
const read=n=>fs.readFileSync(path.join(__dirname,'..',n));
const C=vm.createContext({THREE,console,assert,Map,performance,TextDecoder,window:{},document:{documentElement:new E,createElement:()=>new E,addEventListener:noop,getElementById:k=>{if(!nodes.has(k))nodes.set(k,new E);return nodes.get(k)}},Node:E,location:{hash:''},Image:E,addEventListener:noop,matchMedia:()=>({matches:false}),localStorage:{setItem:(k,v)=>data.set(k,v),getItem:k=>data.get(k)||null},bin:Uint8Array.from(read('assets/props.bin')).buffer});
let run=x=>vm.runInContext(x,C);
for(let f of ['words','music','engraving','world','tower','house','keepsake','recital','book'])run(read('src/'+f+'.js').toString().split('\nfront();')[0]);
run(`
art.cover1=art.cover0=art[6]=art.silver=canvas(1080);fracture(bin);assert.equal(Object.keys(parts).length,13);
for(let key of [...Array(12).keys(),'door0','door1','door2','stone','cloth','oak','slab','silver','glow'])tex[key]=texture(canvas(16));
cam=new B.PerspectiveCamera(60,1.5,.025,85);cam.rotation.order="YXZ";
function advance(n){for(let j=0;j<n;j++){tick(.05);scene.updateMatrixWorld();assert(Number.isFinite(cam.position.x+cam.rotation.y+cam.fov))}}
function take(i=0){assert(choices[i],s.mode+' action '+i);choices[i].fn()}
function check(m){assert.equal(s.mode,m)}
for(let lang of [true,false]){
 pref.zh=lang;ratio=lang?.46:1.7778;pref.still=lang;
 startTower();advance(1);take();
 for(let i=0;i<5;i++){
  advance(119);check('door');assert.equal(s.floor,i);take();advance(45);check('inside');take();advance(13);take(1);advance(25);check('climb')
 }
 advance(201);check('roof');take();advance(99);take();advance(112);check('author');
 afterword();recital();for(let k=0;k<17;k++)nextLine();assert.equal(lineNo,17);closePaper();
 console.log('Ascent, portrait and eighteen lines',lang?'zh':'en');
 beginHouse(false);knock();knock();knock();H.knocks=[0,.41,.55];knockIn();advance(32);check('hall');
 turnTo(5);advance(24);chooseRoom();check('hall');
 for(let i of lang?[4,1,2,0,3]:[0,1,2,3,4]){
  turnTo(i);advance(23);chooseRoom();advance(42);check('room');assert.equal(s.room,i);
  if(i===0){take();advance(24);questions();ask(1);advance(23);assert.equal(H.asks,1)}
  if(i===1){take(1);take();advance(19);take();advance(21);take();advance(40);assert.equal(H.phase,3)}
  if(i===2){for(let k=0;k<6;k++){take();advance(36)}assert.equal(H.color,6)}
  if(i===3){for(let k=0;k<6;k++){brick(1);advance(9)}if(lang)for(let k=0;k<6;k++)brick(-1)}
  if(i===4){for(let k=0;k<8;k++){take(k%4);advance(5)}}
  assert(H.done[i]);hall();advance(3);
  if(i===1){H=checked(read("house",null));beginHouse(true);assert(H.done[i])}
 }
 assert(complete());turnTo(5);advance(28);chooseRoom();advance(44);if(!lang)check('passage');advance(77);check('room');take();advance(125);check('endhouse');take();advance(38);check('visitor');take();advance(49);assert(s.finished);assert.equal(verse().length,7);printPage();
 let times=noteTrack(H).filter(e=>e.k==='knock').map(e=>e.t);assert.deepEqual(times.map(t=>+(t-times[0]).toFixed(3)),H.knocks)
 console.log('House, save, mirror, second visitor, poem and knock timings',lang?'zh':'en')
}
assert.equal(checked({done:5}).done.length,5);
assert.equal(checked({...blank(),phase:10}).phase,0);assert.equal(checked({...blank(),notes:[{i:3,t:0},{i:0,t:999999}]}).notes.length,0);
localStorage.setItem=()=>{throw Error('Blocked')};save('x',4);assert(!writable)
`);
