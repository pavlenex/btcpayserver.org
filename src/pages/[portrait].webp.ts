import {readFileSync} from 'node:fs'
import {getPeople} from '../lib/people'
export function getStaticPaths(){
 return getPeople().filter(p=>p.photo&&Number.isSafeInteger(p.id)).map(p=>({params:{portrait:'avatar-'+p.id},props:{id:p.id}}))
}
export function GET({props}:{props:{id:number}}){
 return new Response(new Uint8Array(readFileSync('.astro/people/'+props.id+'.webp')),{headers:{'Content-Type':'image/webp'}})
}
