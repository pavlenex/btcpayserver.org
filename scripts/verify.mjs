import {readFileSync,existsSync,cpSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
cpSync('src/static/case-studies','dist/case-studies',{recursive:true})
const site='https://btcpayserver.org'
for(const file of ['index.html','about/index.html','developers/index.html','404.html']){
 const html=readFileSync('dist/'+file,'utf8')
 const policy=html.match(/http-equiv="content-security-policy" content="([^"]+)"/i)?.[1]??''
 for(const directive of ["default-src 'none'", "object-src 'none'", "frame-src https://www.youtube-nocookie.com", "base-uri 'none'", "form-action 'none'", "require-trusted-types-for 'script'"])assert.ok(policy.includes(directive),directive)
 assert.doesNotMatch(policy,/unsafe-|\*/)
 assert.doesNotMatch(html,/<iframe|<script[^>]+src=|\son\w+="|\sstyle="|\u2014/i)
 for(const [tag] of html.matchAll(/<a\b[^>]*\btarget="_blank"[^>]*>/gi)){
  assert.match(tag,/\brel="[^"]*\bnoopener\b[^"]*\bnoreferrer\b[^"]*"/i,'Missing noopener noreferrer: '+tag)
 }
 const scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1])
 for(const source of scripts) assert.ok(policy.includes('sha256-'+createHash('sha256').update(source).digest('base64')),'Unhashed script in '+file)
 const bytes=scripts.reduce((sum,s)=>sum+gzipSync(s).length,0)
 console.log(file,bytes,'bytes of compressed scripts')
 assert.ok(bytes<50000,'Script budget exceeded')
 for(const [,attr,raw] of html.matchAll(/\b(href|src)="([^"]+)"/g)){
  const url=new URL(raw,site+'/'+file)
  assert.ok(url.protocol==='https:'&&!url.username&&!url.password,raw)
  if(attr==='src')assert.equal(url.origin,site,raw)
  if(url.origin!==site)continue
  const path='dist'+url.pathname+(url.pathname.endsWith('/')?'index.html':'')
  assert.ok(existsSync(path),path)
  if(url.hash)assert.ok(readFileSync(path,'utf8').includes('id="'+url.hash.slice(1)+'"'),raw)
 }
}
for(const required of ['dist/.nojekyll','dist/CNAME','dist/.well-known/security.txt','dist/.well-known/nostr.json','dist/robots.txt','dist/sitemap.xml','dist/logos/sprite.svg']){
 assert.ok(existsSync(required),required)
}
