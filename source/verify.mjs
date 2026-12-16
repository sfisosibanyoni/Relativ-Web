import {readFileSync,existsSync,statSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {resolve} from 'node:path'
import {services} from './content.mjs'
const root=resolve('dist')
const pages=['',...services.map(s=>s.slug),'design-creative','case-study','privacy-policy','terms-of-service']
const paths=new Set()
let fragments=0
for(const path of pages){
 const file=resolve(root,path,'index.html')
 const html=readFileSync(file,'utf8')
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1])
 assert.equal(new Set(ids).size,ids.length,'Each id must be unique on '+path)
 assert.equal((html.match(/<h1\b/g)||[]).length,1)
 assert.ok(html.includes('https://www.relativconnect.com/'))
 assert.ok(!html.includes('undefined'))
 for (const [,url] of html.matchAll(/\b(?:src|href|srcset|poster)="([^"]+)"/g)){
   if (/^(https?:|mailto:|tel:)/.test(url))continue
   const [route,hash]=url.split('#')
   const dest=route?resolve('dist'+route,route.endsWith('/')?'index.html':''):file
   assert.ok(existsSync(dest)&&statSync(dest).size>0,dest)
   paths.add(dest)
   if(hash){
     assert.ok(readFileSync(dest,'utf8').includes('id="'+hash+'"'),path+' '+url)
     fragments++
   }
 }
}
const home=readFileSync('dist/index.html','utf8')
assert.equal((home.match(/data-photo/g)||[]).length,25)
assert.equal((home.match(/assets\/clients\//g)||[]).length,24)
assert.equal((readFileSync('dist/case-study/index.html','utf8').match(/data-photo/g)||[]).length,16)
for (const [,name] of readFileSync('dist/main.css','utf8').matchAll(/url\(\s*['"]?(\/assets\/[\w\/.\-]+)/g))assert.ok(existsSync('dist'+name),name)
console.log(pages.length+' routes, '+paths.size+' distinct local destinations and '+fragments+' section links checked.')
