// Confirm that this byte-for-byte edition can launch with networking disabled.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
const read=p=>fs.readFileSync(path.join(__dirname,'..',p))
const html=fs.readFileSync(process.argv[2]||'Meeting-the-Works-IV.html','utf8')
assert(html.includes("connect-src 'none'"))
assert(!/<(?:script|link|img|audio|video)\b[^>]*\b(?:href|src)=/i.test(html))
assert(html.includes(read('src/folio.css').toString()))
assert(html.includes(read('vendor/LICENSE-three.txt').toString()))
const scripts=Array.from(html.matchAll(/<script>\n([\s\S]*?)\n<\/script>/gi),m=>m[1])
const data=JSON.parse(scripts.splice(1,1)[0].slice('window.INLINE='.length,-1))
const paths=Array.from(read('lobby.html').toString().matchAll(/<script src="([^"]+)"/g),m=>m[1])
assert.equal(scripts.length,paths.length)
scripts.forEach((source,i)=>{
  const original=read(paths[i]).toString()
  assert.equal(source.replace(/<\\\/script/ig,'</script'),original)
  new vm.Script(source,{filename:paths[i]})
})
for(const name of fs.readdirSync(path.join(__dirname,'..','assets'))) {
  let content
  if(name.endsWith('.webp')) {
    const uri=data[name.slice(0,-5)]
    assert(uri.startsWith('data:image/webp;base64,'))
    content=uri.split(',')[1]
  } else if (name==='props.bin')content=data.model
  else continue
  assert(Buffer.from(content,'base64').equals(read('assets/'+name)),name)
}
console.log('Verified bundled source, credits, local-only policy, artwork and models.')

const hosted=read('index.html').toString()
const meta=read('press/share.html').toString().trim()
assert(hosted.includes(meta) && hosted.replace('\n'+meta,'')===html,'Hosted and offline editions must agree')
console.log('Hosted and offline game content is identical.')
