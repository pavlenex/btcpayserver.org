const modal=document.querySelector<HTMLDialogElement>('#start')!
const hosted=modal.querySelector<HTMLElement>('#hosted')!
const selfPanel=modal.querySelector<HTMLElement>('#self')!
const modes=modal.querySelectorAll<HTMLButtonElement>('.modes button')
const paths=modal.querySelectorAll<HTMLButtonElement>('.choices button')
function select(buttons:NodeListOf<HTMLButtonElement>,i:number){
 buttons.forEach((b,index)=>{
 b.setAttribute('aria-pressed',String(i===index))
 document.getElementById(b.getAttribute('aria-controls')!)!.hidden=i!==index
 })
}
function show(index:number){
 select(modes,index)
 selfPanel.classList.remove('drill')
 modal.querySelector('h2')!.textContent=index?'Run BTCPay Server':'Choose a host'
}
modes.forEach((b,i)=>b.onclick=()=>show(i))
paths.forEach((b,i)=>b.onclick=()=>{
 select(paths,i);selfPanel.classList.add('drill')
 if(matchMedia('(max-width:640px)').matches)document.querySelector<HTMLElement>('#option'+i+' h3')!.focus()
})
modal.querySelector<HTMLButtonElement>('#back')!.onclick=()=>{
 selfPanel.classList.remove('drill')
 selfPanel.querySelector<HTMLButtonElement>('[aria-pressed=true]')?.focus()
}
let price=''
const empty=hosted.querySelector<HTMLElement>('#empty')!
function filter(){
 let count=0
 hosted.querySelectorAll('details').forEach(row=>{
 row.open=false
 row.hidden=!!(price&&price!==row.dataset.price)
 if(!row.hidden)count++
 })
 empty.hidden=count>0
}
function setPrice(val:string){
 price=val
 hosted.querySelectorAll<HTMLButtonElement>('[data-filter=price] button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===val)))
 filter()
}
function reset(){setPrice('')}
hosted.querySelectorAll<HTMLButtonElement>('[data-filter=price] button').forEach(b=>b.onclick=()=>setPrice(b.dataset.value??''))
empty.querySelector('button')!.onclick=()=>{reset();hosted.querySelector<HTMLButtonElement>('[data-filter=price] button')?.focus()}
document.querySelectorAll<HTMLAnchorElement>('[data-start]').forEach(a=>a.onclick=e=>{
 e.preventDefault();reset();show(a.dataset.start==='self'?1:0);select(paths,0);modal.showModal();modal.scrollTop=0
})
const domain=modal.querySelector<HTMLInputElement>('#domain')!
const methods=modal.querySelector<HTMLSelectElement>('#methods')!
function prompt(){
 const name=domain.value.trim().toLowerCase()||'pay.example.com'
 const valid=/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(name)&&name.length<=253
 modal.querySelector<HTMLButtonElement>('[data-copy=agent-prompt]')!.disabled=!valid
 modal.querySelector<HTMLElement>('#agent-error')!.hidden=valid
 domain.setAttribute('aria-invalid',String(!valid))
 modal.querySelector('#agent-prompt')!.textContent=valid?
 'Help me deploy BTCPay Server for '+(methods.selectedIndex?'Bitcoin only':'Bitcoin and Lightning')+' on a dedicated Linux server at '+name+'. Confirm the domain, DNS, disk space and backup plan first. Use the official mainnet Docker instructions at https://docs.btcpayserver.org/Docker/installation/ and https://github.com/btcpayserver/btcpayserver-docker. Show every command and wait for my approval before running it. Stop if the server has existing services or data. Never request, read or store credentials, private keys or seed words. I will register the administrator and configure my wallet myself. Verify HTTPS and explain maintenance and backups.':''
}
domain.oninput=methods.onchange=prompt;prompt()
