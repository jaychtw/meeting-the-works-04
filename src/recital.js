"use strict";
// Three complete stanzas of the 1845 poem. Traditional Chinese rendering for this reading.
const reading=[
'Once upon a midnight dreary, while I pondered, weak and weary,|沉沉子夜，我疲憊而虛弱，獨自思量，',
'Over many a quaint and curious volume of forgotten lore—|翻閱一冊冊古怪離奇、早已被遺忘的典章——',
'While I nodded, nearly napping, suddenly there came a tapping,|我低頭欲睡，忽然，傳來一陣輕叩，',
'As of some one gently rapping, rapping at my chamber door.|彷彿有人輕輕地敲，敲著我的房門。',
'“’Tis some visitor,” I muttered, “tapping at my chamber door—|「想是有客人，」我低語，「輕叩我的房門——',
'Only this and nothing more.”|不過如此，別無其他。」',
'Open here I flung the shutter, when, with many a flirt and flutter,|我猛然推開窗扇，一陣拍翅振羽之間，',
'In there stepped a stately Raven of the saintly days of yore;|一隻威嚴的烏鴉，從神聖的往昔踱了進來。',
'Not the least obeisance made he; not a minute stopped or stayed he;|牠不曾向我略略欠身，也不曾稍作停留，',
'But, with mien of lord or lady, perched above my chamber door—|儀態如貴族一般，棲在我的房門上方——',
'Perched upon a bust of Pallas just above my chamber door—|棲在房門正上方，那尊帕拉斯的半身像上——',
'Perched, and sat, and nothing more.|棲下，坐定，別無其他。',
'And the Raven, never flitting, still is sitting, still is sitting|那隻烏鴉從未飛離，依然坐著，依然坐著，',
'On the pallid bust of Pallas just above my chamber door;|在我房門正上方，那尊蒼白的帕拉斯像上。',
'And his eyes have all the seeming of a demon’s that is dreaming,|牠的雙眸，宛如一個正在做夢的惡魔，',
'And the lamp-light o’er him streaming throws his shadow on the floor;|燈光流過牠的身軀，把牠的影子投在地板上。',
'And my soul from out that shadow that lies floating on the floor|而我的靈魂，想從那浮在地板上的陰影中',
'Shall be lifted—nevermore!|掙脫而起——永不復焉！'
];
let lineNo=0;
const backgrounds=[];
function recital(i=0){
 lineNo=i;dialogPage=()=>recital(lineNo);
 let n=Math.floor(i/6),card=document.createElement('div');card.className='reading';
 card.style.backgroundImage='linear-gradient(0deg,#080913 1%,#090e18b3 42%,#040b1814 87%),url("'+(backgrounds[n]??=[art[6],art.cover0,art.cover1][n].toDataURL('image/jpeg',.93))+'")';
 let stanza=textEl('div',T('Stanza  |第 ')+['I','VII','XVIII'][n]+T('  ·  | 節  ·  ')+(i%6+1)+' / 6','cap');
 let line=textEl('p',reading[i]);line.setAttribute('aria-live','polite');card.append(line);
 page('Edgar Allan Poe   ◆   1845','The Raven|烏鴉',[stanza,card,[i===0?'Three stanzas for your voice. Take a breath. Press Space or touch the line when you’re ready.|三段詩，留給你的聲音。深呼吸，準備好時按空白鍵，或輕觸詩句。':'','p','sub']],
 [act('‹|‹',()=>i?recital(i-1):afterword()),act(i===17?'Close the book|闔上書本':i%6===5?'Next stanza|下一節':'Next line|下一行',nextLine,true),act(pref.zh?'English':'繁體中文',lang),act('Back|返回',afterword)]);
 card.onclick=nextLine;$('leaf').querySelector('.row button').setAttribute('aria-label',T(i?'Previous line|上一行':'Afterword|後記'));$('leaf').querySelector('.primary').focus({preventScroll:true});
}
function nextLine(){if(lineNo===17){home();return}recital(lineNo+1)}
$('paper').addEventListener('keydown',e=>{
 if(!$('paper').open||!$('leaf').querySelector('.reading'))return;
 if(e.key===' '&&e.target.closest?.('button:not(.primary)'))return;
 if(e.repeat){if(e.key===' ')e.preventDefault();return}
 if(['ArrowRight',' '].includes(e.key)){e.preventDefault();nextLine()}
 if(e.key==='ArrowLeft'&&lineNo){e.preventDefault();recital(lineNo-1)}
})
