import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import sharp from 'sharp'

// Only build output is generated. A missing GitHub token limits the public REST quota.
const fallbackRepos=['btcpayserver','btcpayserver-doc','btcpayserver.org','btcpayserver-docker','btcpayserver-design','btcpayserver-plugin-template','woocommerce-greenfield-plugin','blog','NBXplorer','btcpayserver-plugin-builder','app','directory.btcpayserver.org','btcpayserver-translator']
const cache='.astro/people'
const manifest=cache+'/people.json'
await mkdir(cache,{recursive:true})

if(!process.env.REFRESH_CONTRIBUTORS && existsSync(manifest)){
 try{
  const cached=JSON.parse(await readFile(manifest,'utf8'))
  if(Array.isArray(cached) && cached.length>=500){
   console.log(cached.length,'contributors from cache')
   process.exit(0)
  }
 }catch{}
}

const authors=new Map()
const headers={
 'User-Agent':'btcpayserver.org-build',
 ...(process.env.GITHUB_TOKEN ? {Authorization:'Bearer '+process.env.GITHUB_TOKEN} : {})
}

let repositories=fallbackRepos
if(process.env.GITHUB_TOKEN){
 try{
  const found=[]
  for(let page=1;page<=3;page++){
   const r=await fetch('https://api.github.com/orgs/btcpayserver/repos?type=sources&sort=pushed&per_page=100&page='+page,{headers,signal:AbortSignal.timeout(12000)})
   if(!r.ok)break
   const data=await r.json()
   for(const repo of data) if(repo?.name && !repo.fork) found.push(repo.name)
   if(data.length<100)break
  }
  if(found.length) repositories=[...new Set([...fallbackRepos,...found])]
 }catch{}
}

for (const repo of repositories){
 try{
  for(let page=1;page<=10;page++){
   const url='https://api.github.com/repos/btcpayserver/'+repo+'/contributors?per_page=100&page='+page
   const r=await fetch(url,{headers,signal:AbortSignal.timeout(12000)})
   if(!r.ok)throw Error('GitHub returned '+r.status)
   const data=await r.json()
   if(!Array.isArray(data))break
   for(const {id,login,type,contributions} of data){
    if(type!=='User'||!Number.isSafeInteger(id)||!/^[a-z0-9-]{1,39}$/i.test(login)||!Number.isSafeInteger(contributions))continue
    authors.set(id,{id,login,count:(authors.get(id)?.count??0)+contributions})
   }
   if(data.length<100)break
  }
 }catch(e){console.warn(repo,e.message);if(repo==='btcpayserver') break}
}

const top=[...authors.values()].sort((a,b)=>b.count-a.count||a.id-b.id)
const queue=top.slice()
await Promise.all(Array.from({length:16},async()=>{
 while(queue.length){
  const person=queue.shift()
  const out=cache+'/'+person.id+'.webp'
  if(existsSync(out)){person.photo=true;continue}
  try {
   const r=await fetch('https://avatars.githubusercontent.com/u/'+person.id+'?s=96',{signal:AbortSignal.timeout(10000)})
   if(!r.ok)throw Error(String(r.status))
   const bytes=await sharp(Buffer.from(await r.arrayBuffer()),{limitInputPixels:4000000}).resize(80,80).webp({quality:74}).toBuffer()
   await writeFile(out,bytes)
   person.photo=true
  }catch(e){console.warn(person.login,e.message)}
 }
}))
await writeFile(manifest,JSON.stringify(top))
console.log(top.length,'contributors from GitHub')
