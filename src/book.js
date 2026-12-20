"use strict";
let choices=[],dialogPage=null,prevT=0,ready=false,activeTouch=null,focusBefore=null;
function makeButton(label,fn,cls=''){
 let b=document.createElement('button');b.textContent=T(label);b.className=cls;b.onclick=()=>{audio();fn()};return b
}
function textEl(tag,text,cls=''){let d=document.createElement(tag);d.className=cls;d.textContent=T(text);return d}
function front(){
 document.documentElement.lang=pref.zh?'zh-Hant':'en';$('language').textContent=pref.zh?'English':'繁體中文';
 $('info').textContent=T('Reading guide|閱讀指南');$('series').textContent=T('Meeting the Works  ·  IV|走入作品  ・  第四卷');
 $('home').querySelector('h1').textContent=T('Edgar Allan Poe|愛倫・坡');
 $('status').textContent=!ready?T('Opening the book …|正在開卷……'):T('Jolly Chubby Studio|Jolly Chubby Studio')
 $('covers').replaceChildren();
 if(!ready)return;
 titles.forEach((name,i)=>{
 let b=makeButton('',()=>launch(i),'cover');let bg=document.createElement('i');bg.style.backgroundImage='url("'+art['cover'+i].toDataURL('image/jpeg',.945)+'")'
 let state=i?H.knocks.length:read('tower',null),complete=i?H.complete:state?.complete;
 b.append(bg,textEl('span',i?'II':'I','num'),textEl('strong',name),textEl('em',i?'Knock in a rhythm you will remember.|敲出一段你還會記得的節奏。':'Five doors. Then the open sky.|五扇門之後，是無垠夜空。'),textEl('span',complete?'Revisit   →|重訪   →':state?'Continue   →|繼續   →':i?'Approach   →|走近   →':'Ascend   →|登塔   →','go'));
 $('covers').append(b)
 })
}
function lang(){pref.zh=!pref.zh;save('pref',pref);front();if(running)drawUI();if(dialogPage)dialogPage()}
function home(){
 running=false;closePaper();level();keys.clear();dispose();s={};$('home').hidden=false;$('game').hidden=true;front();
 if(location.hash)try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
}
function launch(i,fresh=false){
 if(!ready)return;
 try{init()}catch(e){page('WebGL|WebGL','Graphics unavailable|無法啟用繪圖功能',[['Please open in a WebGL-enabled browser.|請使用支援 WebGL 的瀏覽器。']],[act('Back|返回',closePaper)]);return}
 closePaper();$('home').hidden=true;$('game').hidden=false;running=true;keys.clear();audio();level();clearMessage();
 if(i===0){let v=fresh?null:read('tower',null);startTower(Number.isInteger(v?.floor)?clamp(v.floor,0,5):0,v?.door&&v.floor<5)}
 else beginHouse(!fresh);
}
function drawUI(){
 let m=s.mode,i=s.floor,j=s.room,hint='',tag='',title='',btns=[];
 const button=(name,fn,on)=>btns.push(act(name,fn,on)),walk=()=>{s.walking=!s.walking;drawUI()},later=()=>{hall(complete()?5:H.done.findIndex(v=>!v))};
 $('pause').textContent=T('Menu|選單');$('leave').textContent=T('‹  Book|‹  書頁');
 if(!s.m){
 tag=i===5?'VI  ·  The summit|VI  ·  塔頂':roman[i]+'   /   V';
 title=i===5?works[5]:m==='climb'?titles[0]:works[i];
 if(m==='climb'){
 hint=s.walking?'Drag to look around. You’ll stop at the landing.|拖曳環顧四周，到平台時會自動停下。':'Tap to walk or hold ↑. Drag to look around.|輕點前進或按住 ↑，拖曳環顧四周。';
 button(s.walking?'Stop|停步':'Climb   ↑|往上走   ↑',walk,true)
 }else if(m==='door'){
 hint=sounds[i];button('Open the door|開門',openDoor,true)
 }else if(m==='inside'){
 hint=['Something stirs beneath the loose board.|鬆動的地板下有東西在動。','Wait for a gap in the swing.|待刀鋒擺開，再探頭。','Watch the masks when the clock strikes.|鐘響時，望向那些面具。','The crack runs through the whole house.|裂縫貫穿整座宅邸。','Stay as long as you like.|想待多久，就待多久。'][i];
 button(s.lean?'Step back|退後':i===4?'Listen to the sea|聽海':'Lean in|探身',reach,!s.lean);button('Close & climb|關門上樓',shut,s.lean);
 }else if(m==='roof'&&s.met){button('Approach the raven|走近烏鴉',rainfall,true)}
 else if(m==='rain'&&s.wet){button('Look down   ↓|低頭   ↓',reveal,true)}
 else if(m==='author'){title='Edgar Allan Poe|愛倫・坡';tag='1809   ◆   1849';button('Read the last page|翻閱末頁',afterword,true);button('Return to the book|回到書頁',home)}
 }else{
 tag=titles[1];
 if(m==='knock'){
 title='The threshold|門檻';hint=H.knocks.length?'◆  '.repeat(H.knocks.length):'Knock on the door in your own rhythm.|用自己的節奏敲門。';
 button('Knock|敲門',knock,true);
 if(H.knocks.length){if(H.knocks.length===24)btns.length=0;button('Enter|進入',knockIn,H.knocks.length===24);button('Try again|重敲',()=>{H.knocks=[];drawUI()})}
 }else if(m==='hall'){
 tag=T('The hall|大廳')+'    ·    '+H.done.filter(Boolean).length+' / 5';title=works[rooms[H.door]];
 hint=H.door===5?(complete()?'The last passage is open.|最後的通道已開啟。':'Five rooms must hear you first.|先讓五間房聽見你。'):(H.done[H.door]?'✦   This room remembers you.|✦   房間記得你。':'Drag to turn. Tap a door to approach.|拖曳轉身，輕點一扇門走近它。');
 button('‹  Left|‹  向左',()=>turnTo(H.door+1));button('Enter|進入',chooseRoom,true);button('Right  ›|向右  ›',()=>turnTo(H.door-1))
 }else if(m==='passage'){
 tag=titles[1];title='Below the hall|大廳之下';button('Skip descent|略過階梯',()=>phase('room'))
 }else if(m==='room'){
 tag=roman[j]+'   ·   '+T(titles[1]);title=works[rooms[j]];
 if(j===0){
 hint=!H.window?'The tapping is coming from the window.|輕叩聲來自窗邊。':H.asks?T('Questions asked  ·  |提問次數  ·  ')+H.asks:'A question waits between the pages.|書頁間，藏著一個問題。';
 button(H.window?'Ask the raven|問烏鴉':'Open the window|開窗',H.window?questions:releaseBird,true)
 }
 if(j===1){
 hint=['The floor trembles under the chest.|木箱下的地板微微顫動。','Which board is beating?|哪塊木板下傳來心跳？','Try walking. The beat quickens.|試著移動，心跳會變快。','Nothing beneath the boards.|地板下空無一物。'][H.phase];
 if(H.phase<3)button(['Move the chest|移開木箱','Listen closer|貼近聽','Look down|低頭'][H.phase],moveBox,true)
 button(H.lantern?'Shutter the lamp|遮燈':'Uncover lamp|亮燈',lantern)
 }
 if(j===2){
 hint=T(colours[H.color])+'   ·   '+(s.frozen?T('The dancers hold still.|舞者靜止。'):H.color===6?T('The floor is yours alone.|舞池中只剩你。'):T('The clock is waiting.|鐘聲尚未響起。'));
 if(!s.frozen&&H.color<6)button('Strike the hour|敲鐘',strike,true)
 }
 if(j===3){
 hint=H.brick===6?'Something scratches on the other side.|牆後傳來抓撓聲。':H.done[3]?'The cellar is empty.|地窖空了。':T('Seal the opening  ·  |封起洞口  ·  ')+H.brick+' / 6';
 if(H.brick<6)button('Lay a brick|砌一塊磚',()=>brick(1),!H.done[3]);if(H.brick)button('Remove|拆一塊',()=>brick(-1));
 }
 if(j===4){
 hint=H.done[4]?T('Keep composing  ·  |繼續譜曲  ·  ')+H.notes.length+' / 64':'Play all four metals. The house keeps your last 64 notes.|敲響四種鐘，屋子會記住最後 64 音。';
 metals.forEach((metal,k)=>button(metal,()=>ringNote(k),!H.done[4]&&H.notes.length&&H.register===k))
 }
 if(j===5)button('Lift the veil|揭開帷幕',unveil,true);
 if(H.done[j]&&!s.frozen)button(complete()?'To the mirror|走向鏡子':'Next door|下一扇門',later,true)
 button('Hall|大廳',()=>hall())
 }else if(m==='endhouse'){
 title=s.after?'Edgar Allan Poe|愛倫・坡':'The glass|鏡裡';tag=s.after?'1809   ◆   1849':titles[1];
 if(s.after){hint='Your bells are playing in the hall.|大廳響起了你演奏的鐘聲。';button('Return to the entrance|回到入口',visitor,true)}
 }else if(m==='visitor'){
 title='The threshold|門檻';if(!s.finalOpen&&s.echoIndex<H.knocks.length&&s.skip)button('Skip the wait|跳過等待',()=>{s.echoIndex=H.knocks.length;drawUI()});if(!s.finalOpen&&s.echoIndex===H.knocks.length)button('Open the door|打開大門',()=>{s.finalOpen=true;s.openAt=time;fx('door');drawUI()},true)
 if(s.finished){button('Keep the manuscript|收藏手稿',keepsake,true);button('Last page|末頁',afterword)}
 }
 }
 choices=btns;
 $('legend').replaceChildren(textEl('span',tag),textEl('b',title));
 $('hint').textContent=T(hint);
 let last=document.activeElement?.dataset?.pos;
 $('actions').replaceChildren(...btns.map((a,k)=>{let b=makeButton(a.name,a.fn,a.on?'primary':'');if(j===4&&s.m===1&&m==='room'&&k<4){b.dataset.bell=k;b.setAttribute('aria-label',T(a.name)+' ('+(k+1)+')')}b.dataset.pos=k;return b}));
 if(last!=null&&$('actions').children[last])$('actions').children[last].focus({preventScroll:true});
 $('message').textContent=T(msg);$('noise').textContent=pref.sub?T(noise):''
}
function stopPreview(){let player=$('leaf').querySelector('audio');if(player?.pause)player.pause()}
function page(cap,title,parts,opts){
 stopPreview();
 let leaf=$('leaf'),heading=textEl('h2',title);heading.id='paperTitle';leaf.replaceChildren(textEl('div',cap,'cap'),heading);
 for(let p of parts)leaf.append(p instanceof Node?p:textEl(p[1]||'p',p[0],p[2]));
 let row=textEl('div','','row');for(let a of opts)row.append(a instanceof Node?a:makeButton(a.name,a.fn,a.on?'primary':''));
 leaf.append(row);if(!$('paper').open){paused=true;focusBefore=document.activeElement;keys.clear();level();$('paper').showModal()}
 $('paper').scrollTop=0;
}
function closePaper(){stopPreview();if($('paper').open)$('paper').close();dialogPage=null;paused=false;activeTouch=null;level();if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});focusBefore=null}
function afterword(){
 dialogPage=afterword;let img=new Image();img.src=art.silver.src;img.alt='Edgar Allan Poe';img.className='portrait';
 page('1809   ◆   1849','Edgar Allan Poe|愛倫・坡',[img,
 ['In 1845, a raven perched above a chamber door made a poet famous. Poe made a single answer carry a succession of different losses. Reading the poem aloud, you decide how much longer to wait before that answer comes.|一八四五年，一隻棲在房門上的烏鴉，讓詩人聲名大噪。愛倫・坡讓同一句回答承載了一次又一次不同的失去。當你朗誦這首詩，回答之前的那段靜默，有多長，由你決定。'],
 ['For everyone who once stood before a room and lent the raven a voice.|獻給每一位曾站在眾人面前，將聲音借給烏鴉的人。','p','sub'],
 ['“Deep into that darkness peering, long I stood there wondering, fearing”|「我凝望黑暗深處，久久佇立，驚疑，恐懼。」'],
 ['The Raven  ·  1845     /     Portrait  ·  1848|〈烏鴉〉  ·  1845     ／     肖像  ·  1848','p','sub']],
 [act('Read The Raven aloud|朗誦〈烏鴉〉',()=>recital(0),true),act('Return|返回',closePaper),act('Book|闔上書本',home)])
}
function questions(){
 dialogPage=questions;page(works[5],'Ask the raven|問烏鴉',[['The book lies open.|書頁攤開。']],
 ['Will morning bring me peace?|晨光會帶來平靜嗎？','Can a name be forgotten?|能忘記一個名字嗎？','Will I see Lenore again?|我還能再見到麗諾嗎？','Will you ever leave me?|你會離開我嗎？'].map((q,i)=>act(q,()=>ask(i))).concat(act('Stay silent|沉默',closePaper)))
}
function guide(){
 dialogPage=guide;
 let controls=textEl('div','','row');
 for(let [k,en,zh] of [['sound','Sound','音效'],['sub','Sound captions','聲音字幕'],['still','Reduced motion','減少動態'],['voice','Local reading','本機朗讀']]){
 let b=makeButton(choose(en,zh)+'  '+T(pref[k]?'On|開':'Off|關'),()=>{pref[k]=!pref[k];save('pref',pref);audio();level();guide()});b.setAttribute('aria-pressed',pref[k]);controls.append(b)
 }
 let range=document.createElement('input');range.type='range';range.min=0;range.max=100;range.value=pref.volume*100;range.setAttribute('aria-label',T('Volume|音量'));range.oninput=()=>{pref.volume=range.value/100;save('pref',pref)};
 let row=textEl('div','','row');row.append(textEl('label','Volume   |音量   '),range,makeButton(pref.zh?'English':'繁體中文',lang));
 let parts=[['Drag to look. Tap the scene or use the actions below it. Walk with ↑ ↓ or W S, look with ← → or A D. Space takes the main action. Number keys choose actions from the left. Esc pauses.|拖曳環顧，點選場景或下方按鈕操作。↑ ↓ 或 W S 前後走，← → 或 A D 轉頭。空白鍵執行主要動作，數字鍵由左到右選擇，Esc 暫停。'],
 ['Headphones recommended. Thunder, darkness and brief changes of light. Local readings use an installed voice when available. No microphone.|建議戴耳機。有雷聲、黑暗與短暫明暗變化。朗讀功能依裝置已安裝的語音而定。不使用麥克風。','p','sub'],controls,row];
 let actions=[act(running?'Resume|繼續':'Close|關閉',()=>{if(running)drawUI();closePaper()},true)];
 if(running){
 if(!s.m){
 let jumps=textEl('div','','row');[...works.slice(0,6)].forEach((v,k)=>jumps.append(makeButton(roman[k]+' · '+T(v),()=>{closePaper();startTower(k,k<5)})));parts.push(['Revisit a landing|選擇樓層','h3'],jumps)
 }else if(H.knocks.length){actions.push(act('The hall|回大廳',()=>{closePaper();hall()}));if(H.complete)actions.push(act('Manuscript|手稿',keepsake))}
 actions.push(act('Start over|重新開始',confirmReset),act('Book|書頁',home))
 }else parts.push(['Jolly Chubby Studio  ·  IV  ·  After eight works by E. A. Poe. Original illustrations made with OpenAI image generation. Portrait courtesy of the American Antiquarian Society via Wikimedia Commons. Memories save on this device when available.|Jolly Chubby Studio  ·  第四卷  ·  改編自愛倫・坡八部作品。採用 OpenAI 生成的原創插畫。肖像來自美國古文物學會與維基共享資源。進度儲存於本機。','p','sub'])
 if(!writable)parts.push(['Storage unavailable. Keep this tab open.|無法儲存，請保持頁面開啟。'])
 page('Meeting the Works  ·  IV',running?titles[s.m]:'Reading guide|閱讀指南',parts,actions)
}
function confirmReset(){dialogPage=confirmReset;page(titles[s.m],'Begin again?|從頭開始？',[['Replace the save for this story only. Download any keepsakes you want first.|只會覆寫本篇進度，請先下載想保留的紀念品。']],[act('Cancel|取消',guide),act('Begin again|重新開始',()=>{save(s.m?'house':'tower',null);launch(s.m,true)})])}
function primary(){
 if(s.mode==='room'&&s.room===2&&s.frozen)return;
 if(s.mode==='knock')return H.knocks.length<24?knock():knockIn();let a=choices.find(a=>a.on)||choices[0];if(a)a.fn()
}
function turn(x,y){
 if(s.mode==='hall'){s.goal=null;s.hallYaw+=x}else viewX=clamp(viewX+x,-1.25,1.25);
 viewY=clamp(viewY+y,-.86,.84)
}
function pointer(e){
 if(!running||paused)return;
 if(!activeTouch||e.pointerId!==activeTouch.id)return;
 let t=activeTouch,dx=e.clientX-t.x,dy=e.clientY-t.y;t.sum+=Math.hypot(dx,dy);t.x=e.clientX;t.y=e.clientY;
 if(t.sum>6)turn(dx*3.2/w,dy*2.33/h);
 if(e.type==='pointerup'){activeTouch=null;if(t.sum>6)return;audio();if(raycast(t.x,t.y))return;
 if(['climb','door','knock'].includes(s.mode))primary();
 else if(s.mode==='inside'&&age()>1.11)reach();
 else if(s.mode==='rain'&&s.wet)reveal();
 else if(s.mode==='room'&&s.room===3&&H.brick<6)brick(1)}
}
$('stage').onpointerdown=e=>{if(!e.isPrimary)return;activeTouch={id:e.pointerId,x:e.clientX,y:e.clientY,sum:0};$('stage').setPointerCapture(e.pointerId)};
$('stage').onpointermove=pointer;$('stage').onpointerup=pointer;$('stage').onpointercancel=()=>activeTouch=null;
addEventListener('keydown',e=>{
 if(!running||paused||e.ctrlKey||e.metaKey||e.altKey)return;
 let k=e.key.length===1?e.key.toLowerCase():e.key;
 if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))e.preventDefault();
 keys.add(k);if(e.repeat)return;
 if(k==='Escape'||k==='p'){e.preventDefault();guide();return}
 if(k==='Enter'&&s.mode==='knock'&&H.knocks.length&&!e.target?.closest?.('button,a,input')){e.preventDefault();audio();knockIn();return}
 if(k===' '||k==='e'){audio();primary()}
 if(/^[1-9]$/.test(k)&&choices[+k-1]){audio();choices[+k-1].fn()}
 if(k==='m'){pref.sound=!pref.sound;audio();level();save('pref',pref);say(pref.sound?'Sound on|音效開':'Sound off|音效關',1)}
});
addEventListener('keyup',e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));
addEventListener('blur',()=>keys.clear());document.addEventListener('visibilitychange',()=>{if(document.hidden&&running&&!paused)guide()});
$('paper').oncancel=e=>{e.preventDefault();closePaper()};
$('pause').onclick=$('info').onclick=guide;$('leave').onclick=home;$('language').onclick=lang;
addEventListener('resize',resize);
function tick(delta){
 dt=delta;time+=dt;
 if(msg&&time>until)say('',0);if(noise&&time>hush)caption('',0)
 let dx=+!!(keys.has('ArrowLeft')||keys.has('a'))-!!(keys.has('ArrowRight')||keys.has('d'));
 let dy=+keys.has('PageUp')-keys.has('PageDown');if(dx||dy)turn(dx*dt*1.57,dy*dt);
 if(!s.m)towerTick();else hallTick();
 for(let f of todo)f();ambience()
}
function frame(t){
 let delta=clamp((t-prevT)*.001,0,.09);prevT=t;
 if(running&&!paused){tick(delta);engine.render(scene,cam)}
 requestAnimationFrame(frame)
}
front();
loadArt().then(()=>{ready=true;front();requestAnimationFrame(frame);if(['#tower','#house'].includes(location.hash))launch(location.hash==='#tower'?0:1)}).catch(e=>{$('status').textContent=T('The plates could not load. Reopen the complete file.|圖版未載入，請重新開啟完整檔案。');console.error(e)})
