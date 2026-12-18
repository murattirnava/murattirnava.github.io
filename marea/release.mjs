import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {build} from 'esbuild'
import {createHash} from 'node:crypto'
const read = path=>readFileSync(path,'utf8')
const out=(path,data)=>writeFileSync('mobile/'+path,data)
mkdirSync('mobile',{recursive:true})
const bundle=async path=>(await build({entryPoints:[path],bundle:true,minify:true,target:'es2020',legalComments:'none',write:false})).outputFiles[0].text
const js=await bundle('src/main.js'), analyst=await bundle('src/analyst.worker.js'),css=read('style.css')
if (/<\/script/i.test(js)||/<\/style/i.test(css)) throw Error('Unsafe inline content')
const page=read('index.html')
  .replace('<head>','<head>\n    <base href="../" />')
  .replace('Gün batımı sofrası · 2.9.0','Pocket CEO · 3.0.0 β4')
  .replace('href="manifest.webmanifest"','href="mobile/manifest.webmanifest"')
  .replace('<link rel="stylesheet" href="style.css" />',()=>'<style>'+css+'</style>')
  .replace('<script defer src="game.js"></script>','')
  .replace('</body>',()=>'<script>'+js+'</script></body>')
if(!page.includes(js)||!page.includes(css))throw Error('Release not bundled')
out('index.html',page)
out('analyst.js',analyst)
const manifest=JSON.parse(read('manifest.webmanifest'))
manifest.icons.forEach(x=>x.src='../'+x.src)
manifest.name='Marea • Pocket CEO'
manifest.orientation='landscape'
out('manifest.webmanifest',JSON.stringify(manifest,null,2))
const hash=createHash('sha256').update(page+analyst+read('src/cache.js')).digest('hex').slice(0,14)
out('offline.js',read('src/cache.js').replace('BUILD_HASH',hash))
