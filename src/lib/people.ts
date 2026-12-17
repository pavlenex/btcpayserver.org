import {readFileSync,existsSync} from 'node:fs'
export interface Contributor{id:number; login:string; photo?:boolean}
const file='.astro/people/people.json'
export function getPeople():Contributor[]{
 return existsSync(file)?JSON.parse(readFileSync(file,'utf-8')):[]
}
export const people:Contributor[]=getPeople()
