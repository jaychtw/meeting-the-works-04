// Build a separate diagnostic page from the packed file. Open it with #test.
// The harness leaves game saves and preferences alone and never requests audio input.
const fs = require('node:fs')
const target = process.argv[3] || 'Check-IV.html'
const packed = fs.readFileSync(process.argv[2] || 'Meeting-the-Works-IV.html', 'utf8')
if(require('node:path').resolve(target) === require('node:path').resolve(process.argv[2] || 'Meeting-the-Works-IV.html')) throw Error('Choose a separate diagnostic path')

async function checkInBrowser() {
  const mode = location.hash.slice(1)
  pref.zh = mode === 'phone'
  pref.sound = false
  pref.still = false
  front()
  if (mode !== 'test') {
    if (mode === 'phone') { launch(0, true); primary() }
    if (mode === 'bells') { launch(1, true); hall(4); buildRoom(4); [0,1,2,3].forEach(ringNote) }
    if (mode === 'stairs') { launch(1,true); buildRoom(5) }
    if (mode === 'read') { launch(0,true); afterword(); recital(2) }
    requestAnimationFrame(frame)
    return
  }
  const log = document.createElement('pre')
  log.id = 'checks'
  log.style = "font-size:14px;z-index:25;color:gold;position:absolute;top:0;left:0;background:#000d;max-height:90vh;overflow:auto;pointer-events:none"
  document.body.append(log)
  function check(v, t) {
    if(!v) throw Error(t)
    log.textContent += t + ' ✓\n'
  }
  function render() {
    engine.render(scene,cam)
    check(!engine.info.programs.some(p => p.diagnostics?.runnable === false), s.mode + ' shaders')
  }
  function tap(x,y) {
    const el = document.elementFromPoint(x,y)
    // Synthetic pointers have no OS-level capture token.
    el.setPointerCapture = () => {}
    for(let type of ['pointerdown','pointerup']) {
      el.dispatchEvent(new PointerEvent(type,{clientX:x, clientY:y, pointerType:'touch', pointerId:3, isPrimary:true, bubbles:true}))
    }
    delete el.setPointerCapture
  }
  function step(n) { for(let i=0;i<n;i++) tick(.05) }
  function layout() {
    const buttons=Array.from(document.querySelectorAll('#actions button,nav button'))
    return buttons.length>0 && buttons.every(o=>{
      const r=o.getBoundingClientRect()
      return r.width>42 && r.height>=44 && r.bottom<=innerHeight+1 && r.top>0 && r.right<=innerWidth+1 && r.left>=0
    })
  }
  function readAloud() {
    afterword()
    $('leaf').querySelector('.primary').click()
    for(let i=0;i<17;i++) $('paper').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))
    check(lineNo===17 && $('leaf').textContent.includes('nevermore!'),'Last stanza')
    lang()
    check(lineNo===17 && $('leaf').textContent.includes('永不復焉'),'Same line in Traditional Chinese')
    lang()
    $('leaf').querySelector('.primary').click()
    check(!running && !$('home').hidden,'Book')
  }
  try {
    launch(0,true); step(1); render()
    tap(w*.5,h*.5)
    check(s.walking,'Touch climb')
    step(116); render()
    tap(w*.5,h*.5); step(49)
    check(s.mode==='inside','Tap door'); render(); check(layout(),'Tower controls')
    for(let i=1;i<5;i++) {
      shut(); step(145); openDoor(); step(48)
      check(s.floor===i && layout(),'Landing '+(i+1)); render()
    }
    shut(); step(219); rainfall(); step(100); render(); reveal(); step(120)
    check(s.mode==='author','Summit'); readAloud()
    launch(1,true); knock(); knock(); knockIn(); step(43); render()
    for(let i=0;i<6;i++) {
      turnTo(i); step(22); chooseRoom(); step(42); render()
      if(i===0){releaseBird();ask(2)}
      if(i===1){moveBox();moveBox();lookDown()}
      if(i===2){for(let q=0;q<6;q++){strike();step(32)}}
      if(i===3)for(let q=0;q<6;q++)brick(1)
      if(i===4)for(let q=0;q<4;q++){ringNote(q);step(6)}
      if(i===5){step(80);render();unveil()}
      step(110)
      check(layout() && (i===5?s.after:H.done[i]),'Room '+(i+1))
      if(i!==5)hall(i)
    }
    visitor(); step(40); primary(); step(50)
    check(s.finished,'Visitor')
    check(printPage().length>10000,'PNG')
    const audioFile=await waveFile()
    const wave=new DataView(await audioFile.arrayBuffer())
    check(wave.getUint32(0)===0x52494646 && wave.getUint32(40,true)===audioFile.size-44 && audioFile.size>30000,'WAV '+audioFile.size)
    readAloud()
    document.title='PASS'
    log.textContent='PASS · both readings, touch, GPU, WAV and PNG\n'+log.textContent
  }catch(e){log.textContent=e.stack+'\n'+log.textContent;document.title='Failed'}
}
const boot="ready=true;front();requestAnimationFrame(frame);if("
if(!packed.includes(boot))throw Error('Diagnostic entry point changed')
const html=packed.replace("localStorage.getItem('mtw4.'+k)","null")
  .replace('localStorage.setItem(','void (')
  .replace(boot, "ready=true;checkInBrowser();if(")
  .replace('</body>',()=>'<script>'+checkInBrowser.toString()+'</script></body>')
fs.writeFileSync(target,html)
console.log('Open '+target+'#test in a WebGL browser')
