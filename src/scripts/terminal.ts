const stage=document.querySelector<HTMLElement>('.equipment')!
const terminal=stage.querySelector<HTMLElement>('.terminal')!
const button=(selector:string)=>stage.querySelector<HTMLButtonElement>(selector)!
const output=stage.querySelector('output')!
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let cents=0
function key(value:string){
 if(value==='C')cents=0
 else if(value==='delete')cents=Math.floor(cents/10)
 else if(cents<100000)cents=cents*10+Number(value)
 output.value='$'+(cents/100).toFixed(2)
 button('.charge').disabled=cents===0
 stage.querySelectorAll('.total').forEach(el=>el.textContent=output.value)
}
function showPanel(name:string,manual=false){
 for(const id of ['keypad','scan','result'])stage.querySelector<HTMLElement>('.'+id)!.hidden=id!==name
 terminal.classList.toggle('printed',name==='result')
 if(manual)button('.'+name+' button:not(:disabled)').focus({preventScroll:true})
}
const steps=[
 ()=>{key('C');showPanel('keypad')},
 ...['4','5','0'].map(n=>()=>{key(n)}),
 ()=>showPanel('scan'),()=>showPanel('result')
]
const delays=[800,480,480,480,900,1650]
let cursor=0
let visible=false
let running=!reduced.matches
let timer:number|undefined
function sync(){
 clearTimeout(timer)
 stage.querySelectorAll('.pressed').forEach(el=>el.classList.remove('pressed'))
 if(!running||!visible||document.hidden)return
 timer=window.setTimeout(()=>{
  steps[cursor++]()
  if(cursor===steps.length){cursor=0;running=false}
  sync()
  if(cursor>1&&cursor<5) button('[data-key="'+['4','5','0'][cursor-2]+'"]').classList.add('pressed')
 },delays[cursor])
}
function takeOver(){running=false;cursor=0;sync()}
terminal.addEventListener('pointerdown',takeOver)
terminal.addEventListener('focusin',takeOver)
stage.querySelectorAll<HTMLButtonElement>('[data-key]').forEach(el=>el.onclick=()=>{takeOver();key(el.dataset.key!)})
button('.charge').onclick=()=>showPanel('scan',true)
button('.receive').onclick=()=>showPanel('result',true)
button('.cancel').onclick=()=>showPanel('keypad',true)
button('.new').onclick=()=>{key('C');showPanel('keypad',true)}
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting&&entry.intersectionRatio>=.38
 for(const a of terminal.getAnimations({subtree:true})){if(a instanceof CSSAnimation && a.animationName.includes('feed')){if(visible)a.play();else a.pause()}};if(visible)stage.classList.add('entered')
 sync()
},{threshold:[0,.38]}).observe(stage)
document.addEventListener('visibilitychange',sync)
reduced.addEventListener('change',()=>{if(reduced.matches)takeOver()})

