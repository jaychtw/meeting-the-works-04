"use strict";
function verse(){
 let n=H.knocks.length,last=H.notes.at(-1)?.i||0;
 return [
 choose(n===1?'Once I knocked. The oak remembered.':'I struck the oak '+n+' times. It kept the count.','我叩了橡木門'+n+'次。木紋記得。'),
 ...H.visits.map(i=>T([
 choose(H.asks===1?'One question cost the bird a single word.':'I tried the bird '+H.asks+' times. One word sufficed.','我問了烏鴉'+H.asks+'次，牠只用一個詞。'),
 H.lantern?'The flame stood still. The pulse was mine.|燭焰不動。那脈搏是我的。':'I shut the light inside its little cage.|我將光關回小小的籠裡。',
 'Six hours fell. I turned without a partner.|六記鐘落下，獨我旋身。',
 H.brick===6?'I sealed the wall and gave the dark a voice.|我封上牆，也給黑暗一副嗓音。':H.brick?'I left a little room for something breathing.|我留了一線縫隙，讓牆後仍能呼吸。':'I took the wall apart, stone after stone.|我一磚一磚，拆開那堵牆。',
 ['The silver of a sleigh ran on ahead.|雪橇的銀音，先我而去。','A wedding pealed above the lake in gold.|金鐘在湖面上宣告婚禮。','The brass still tasted of a burning house.|銅仍帶著宅邸焚燒的氣味。','The iron took the measure of the dead.|鐵鐘量出了逝者的長度。'][last]
 ][i])),
 T('Then came my hand upon the other side.|然後，門的另一側傳來我的手聲。')
 ]
}
function printPage(){
 let c=canvas(1600,2180),g=c.getContext('2d'),gold='#edc77f',milk='#ffeace',dark='#080d1a';
 function words(txt,y,size,col=milk,font='Georgia',style=''){
 g.font=style+' '+size+'px '+font+', "Songti TC",serif';g.fillStyle=col;g.textAlign='center';g.fillText(txt,800,y,1310)}
 function line(x,y,a,b,w=2){g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.lineWidth=w;g.strokeStyle=gold;g.stroke()}
 function jewel(x,y,r){g.save();g.translate(x,y);g.rotate(pi/4);g.fillStyle=gold;g.fillRect(-r,-r,r*2,r*2);g.restore()}
 g.fillStyle=dark;g.fillRect(0,0,c.width,c.height);
 g.drawImage(art.cover1,0,0,art.cover1.width,art.cover1.height*.721,0,0,1600,1050)
 let grad=g.createLinearGradient(0,270,0,1020);grad.addColorStop(0,'#080d1a00');grad.addColorStop(.82,dark);g.fillStyle=grad;g.fillRect(0,270,1600,790);
 for(let i of [46,59,79]){g.strokeStyle=gold;g.lineWidth=i===59?5:1;g.strokeRect(i,i,1600-i*2,2180-i*2)}
 for(let x of [79,1521])for(let y of [79,2101])jewel(x,y,16)
 words('M E E T I N G   T H E   W O R K S     /     I V',781,30,gold);
 words(T('A Record of Unquiet Things|不寧之物手記'),923,96);
 line(440,1000,766,1000);line(834,1000,1160,1000);jewel(800,1000,10);
 verse().forEach((t,j)=>words(t,1110+j*81,53,milk,'Georgia',pref.zh?'':'italic'));
 for(let j=0;j<4;j++)line(194,1740+42*j,1406,1740+42*j,1)
 let first=H.notes[0]?.t||0,end=Math.max(.1,(H.notes.at(-1)?.t||0)-first)
 for(let [j,n] of H.notes.entries()){
 let x=226+1148*mix(j/Math.max(1,H.notes.length-1),(n.t-first)/end,.5),y=1740+n.i*42;
 g.fillStyle=gold;g.beginPath();g.ellipse(x,y,13,9,-.39,0,TAU);g.fill();line(x+11,y,x+11,y-48,3)}
 words(H.notes.length+T(' notes     ⁕     | 音     ⁕     ')+H.steps+T(' footfalls     ⁕     | 步     ⁕     ')+H.knocks.length+T(' knocks| 叩'),1958,37,gold)
 words('THE HOUSE THAT LISTENS     •     JOLLY CHUBBY STUDIO',2053,27);
 return c.toDataURL('image/png')
}
let lastWave=null;
async function keepsake(){
 dialogPage=keepsake;let img=new Image();img.alt=verse().join(' ');img.src=printPage();
 let a=textEl('a','Save print|儲存圖畫');a.href=img.src;a.download='Unquiet-Things.png';
 let b=textEl('a','Rendering …|製作中……');
 page(titles[1],'Your manuscript|你的手稿',[img,['A new poem from this visit. The recording ends with your own knock.|依這次造訪而寫的詩。錄音以你自己的叩門聲作結。','p','sub']],[a,b,act('Close|關閉',closePaper),act('Book|回到書頁',home)])
 try{
 let result=await waveFile();if(!b.isConnected)return;
 if(lastWave)URL.revokeObjectURL(lastWave);lastWave=URL.createObjectURL(result);
 b.href=lastWave;b.download='The-House-That-Listens.wav';b.textContent=T('Save music|儲存樂曲')
 let player=document.createElement('audio');player.controls=true;player.src=b.href;player.style.maxWidth='100%';player.style.display='block';player.style.margin='10px auto';img.after(player)
 }catch{b.textContent=T('Audio export unavailable|無法匯出聲音')}
}
