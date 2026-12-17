const menu=document.querySelector<HTMLButtonElement>('#menu')!
const nav=document.querySelector('nav')!
function toggle(open:boolean){
 menu.setAttribute('aria-expanded',String(open))
 nav.classList.toggle('open',open)
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target as Node))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
document.querySelectorAll('dialog').forEach(dialog=>{
 dialog.querySelector<HTMLButtonElement>('.dismiss')!.onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}}
})
const video=document.querySelector<HTMLDialogElement>('#video')!
const player=document.querySelector('#player')!
video.onclose=()=>player.replaceChildren()
for(const link of document.querySelectorAll<HTMLAnchorElement>('[data-video]')){
 link.onclick=event=>{
 if(event.metaKey||event.ctrlKey)return
 const id=link.dataset.video!
 if(!/^[a-zA-Z0-9_-]{11}$/.test(id))return
 event.preventDefault()
 const frame=document.createElement('iframe')
 frame.title=link.textContent!.trim()
 frame.allow='autoplay; fullscreen; picture-in-picture; encrypted-media'
 frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0'
 player.replaceChildren(frame)
 video.querySelector('a')!.href=link.href
 video.showModal()
 }
}
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach(button=>{
 const original=button.textContent
 button.onclick=async()=>{
 const source=document.getElementById(button.dataset.copy!)!
 try{
 await navigator.clipboard.writeText(source.textContent!)
 button.textContent='Copied'
 }catch{
 const range=document.createRange();range.selectNodeContents(source);const selection=getSelection()
 selection?.removeAllRanges();selection?.addRange(range);button.textContent='Selected. Copy manually.'
 }
 setTimeout(()=>button.textContent=original,2400)
 }
})
