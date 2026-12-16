
'use strict'
const one=(q,root=document)=>root.querySelector(q);
const all=(q,root=document)=>Array.from(root.querySelectorAll(q));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mast=one('.mast'),menu=one('#menu'),nav=one('#nav'),dropdown=one('.navservices');
function pin(){mast.classList.toggle('pinned',scrollY>10)}
addEventListener('scroll',pin,{passive:true});pin();
function setMenu(value){
  nav.classList.toggle('visible',value)
  menu.setAttribute('aria-expanded',String(value))
  menu.setAttribute('aria-label',value?'Close menu':'Open menu')
  if(!value) dropdown.open=false
}
menu.onclick=()=>setMenu(!nav.classList.contains('visible'))
document.addEventListener('click',e=>{
  if(!mast.contains(e.target)||e.target.closest('.navigation a'))setMenu(false)
  else if(!dropdown.contains(e.target))dropdown.open=false
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(dropdown.open){dropdown.open=false;one('summary',dropdown).focus()}
    else if(nav.classList.contains('visible')){setMenu(false);menu.focus()}
  }
})
mast.addEventListener('focusout',e=>{
  if(e.relatedTarget&&!mast.contains(e.relatedTarget))setMenu(false)
  else if(e.relatedTarget&&!dropdown.contains(e.relatedTarget))dropdown.open=false
})
const cover=one('.cover')
if(cover&&matchMedia('(hover:hover)').matches&&!reduced.matches){
  const hero=one('.hero')
  hero.addEventListener('pointermove',e=>{
    const r=hero.getBoundingClientRect()
    cover.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*16+'px')
    cover.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*12+'px')
  })
  hero.addEventListener('pointerleave',()=>{cover.removeAttribute('style')})
}
const tabs=all('[data-service]')
function selectTab(index,scroll){
  tabs.forEach((t,i)=>{
    t.setAttribute('aria-selected',String(i===index))
    t.tabIndex=i===index?0:-1
    one('#panel-'+i).hidden=i!==index
  })
  if(scroll){
    history.replaceState({...history.state,currentTab:index},'', '#capabilities')
    one('#capabilities').scrollIntoView({block:'start'})
  }
}
if(tabs.length){
 selectTab(history.state?.currentTab||0,false)
 tabs.forEach((tab,i)=>{
   tab.addEventListener('click',e=>{
     if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
     e.preventDefault()
     selectTab(i,true)
   })
   tab.addEventListener('keydown',e=>{
     const to={ArrowLeft:(i+3)%4,ArrowRight:(i+1)%4,Home:0,End:3,' ':i}
     if(Object.hasOwn(to,e.key)){
       e.preventDefault()
       tabs[to[e.key]].focus({preventScroll:true})
       selectTab(to[e.key],true)
     }
   })
 })
}
all('dialog').forEach(d=>{
 one('[data-close]',d).addEventListener('click',()=>d.close())
 d.addEventListener('click',e=>{if(e.target===d)d.close()})
})
function revealDetail(){
  const target=document.getElementById(location.hash.slice(1))
  if(target?.matches('.details details')){
    target.open=true
    target.scrollIntoView({block:'start',behavior:'instant'})
  }
}
revealDetail()
addEventListener('hashchange',revealDetail)
const film=one('#reel')
if(film){
 const video=one('video',film)
 one('[data-reel]').onclick=()=>{
   film.showModal()
   video.play().catch(()=>{video.controls=true})
 }
 film.onclose=()=>{video.pause();if(video.readyState)video.currentTime=0}
}
const lightbox=one('#lightbox')
if(lightbox){
 const photos=all('[data-photo]'),filters=all('[data-filter]'),more=one('[data-more]'),large=one('#large')
 let collection=photos.slice(),expanded=false,current=0
 function refresh(){
   photos.forEach(p=>{const i=collection.indexOf(p);p.hidden=i===-1||(!expanded&&i>=6)})
   more.closest('.more').hidden=collection.length<=6
   more.firstChild.nodeValue=expanded?'Show fewer photos ':'View all '+collection.length+' photos '
   more.setAttribute('aria-expanded',String(expanded))
   one('svg',more).style.transform=expanded?'rotate(45deg)':''
 }
 filters.forEach(button=>button.onclick=()=>{
   filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
   collection=photos.filter(p=>button.dataset.filter==='All'||p.dataset.group===button.dataset.filter)
   expanded=false
   refresh()
 })
 more.onclick=()=>{
   expanded=!expanded
   refresh()
   if(!expanded)one('#gallery').scrollIntoView()
   else collection[6]?.focus({preventScroll:true})
 }
 function slide(i){
   current=(i+collection.length)%collection.length
   const photo=collection[current],alt=one('img',photo).alt
   large.src=photo.href;large.alt=alt
   one('.caption span').textContent=alt
   one('.caption small').textContent=(current+1)+' / '+collection.length
 }
 photos.forEach(photo=>photo.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault();slide(collection.indexOf(photo));lightbox.showModal()
 })
 one('[data-prev]').onclick=()=>slide(current-1)
 one('[data-next]').onclick=()=>slide(current+1)
 lightbox.addEventListener('keydown',e=>{
   if(e.key==='ArrowRight')slide(current+1)
   if(e.key==='ArrowLeft')slide(current-1)
 })
 let startX=0,startY=0
 large.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true})
 large.addEventListener('touchend',e=>{
   const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY
   if(Math.abs(dx)>54&&Math.abs(dx)>Math.abs(dy)*1.8)slide(current+(dx<0?1:-1))
 },{passive:true})
 refresh()
}
const form=one('#brief')
if(form){
 const interest=form.elements.service,contact=one('[data-email]'),focus=one('#focus'),note=one('.note')
 function update(){
   focus.hidden=interest.selectedIndex!==1
   contact.textContent=(interest.selectedIndex===3?'solutions':'hello')+'@relativconnect.com'
   form.action=contact.href='mailto:'+contact.textContent
   note.textContent='Review and send the brief in your email app.'
 }
 interest.onchange=update;update()
 const draft=()=>{
  const data=new FormData(form)
  return ['Hello Relativ Connect,','',data.get('message').trim(),'','Interested in '+interest.value,...(!focus.hidden?['Focus: '+data.get('focus')]:[]),'',data.get('name').trim(),data.get('company').trim(),data.get('email').trim()].filter((v,i)=>v||[1,3].includes(i)).join('\n')
 }
 const valid=()=>{
   for(const field of [form.elements.name,form.elements.message]){
     field.setCustomValidity(field.value.trim()?'':'Please complete this field.')
     field.oninput=()=>field.setCustomValidity('')
   }
   return form.reportValidity()
 }
 form.onsubmit=e=>{
   e.preventDefault()
   if(!valid())return
   note.textContent='Send the draft in your email app. If it didn’t open, copy the brief and email it to '+contact.textContent+'.'
   location.href=contact.href+'?subject='+encodeURIComponent(interest.value+' enquiry from '+form.elements.name.value.trim())+'&body='+encodeURIComponent(draft())
 }
 one('.copy').onclick=async()=>{
   if(!valid())return
   try{
     await navigator.clipboard.writeText(draft())
     note.textContent='Brief copied. Paste it into an email to '+contact.textContent+'.'
   }catch{
     const text=document.createElement('textarea')
     text.readOnly=true;text.value=draft()
     note.textContent='Select and copy your brief, then email it to '+contact.textContent+'.'
     note.append(text);text.select()
   }
 }
}

