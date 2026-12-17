const root=document.documentElement
const btn=document.querySelector<HTMLButtonElement>('#theme')
const media=matchMedia('(prefers-color-scheme: dark)')
function apply(dark:boolean,persist=false){
 root.dataset.theme=dark?'dark':'light'
 const label=dark?'Switch to light mode':'Switch to dark mode'
 btn?.setAttribute('aria-label',label)
 btn?.setAttribute('title',label)
 if(persist){try{localStorage.setItem('theme',dark?'dark':'light')}catch{}}
}
let saved:string|null=null
try{saved=localStorage.getItem('theme')}catch{}
apply(saved==='dark'||(!saved&&media.matches))
btn?.addEventListener('click',()=>apply(root.dataset.theme!=='dark',true))
media.addEventListener('change',e=>{try{if(!localStorage.getItem('theme'))apply(e.matches)}catch{apply(e.matches)}})
