/* shared by every page: solid header on scroll, mega menu, full-screen menu */
{
const top=document.getElementById('top'),menu=document.getElementById('menu');
const onS=()=>top.classList.toggle('solid',scrollY>40);
addEventListener('scroll',onS,{passive:true});onS();

/* the mega menu: one list feeds the header panels and the full-screen menu.
   Each link is [page, name, one line, photo] */
const mega={
 'destinations.html':{all:'All destinations, south to north',groups:[
  ['Washington',[
   ['seattle-puget-sound','Seattle and Puget Sound','Locks, skyline and small harbors','space-needle.webp'],
   ['san-juan-islands','San Juan Islands','Quiet coves and orcas','orcas.webp']]],
  ['British Columbia',[
   ['british-columbia','Victoria and Vancouver','Two cities, and islands between','victoria.webp'],
   ['desolation-sound','Desolation Sound','Waterfalls and warm water','toba-inlet.webp']]],
  ['Alaska',[
   ['southeast-alaska','Southeast Alaska','Glaciers, whales and bears','dawes-glacier.webp']]]]},
 'experiences.html':{all:'All experiences, by time and guests',groups:[
  ['An evening or a day',[
   ['sunset-cruise','Sunset cruise','','bridge-sunset.webp'],
   ['champagne-brunch','Champagne brunch','','brunch-dessert.webp'],
   ['dinner-extravaganza','Dinner extravaganza','','fresh-pasta.webp'],
   ['spa-on-the-seas','Spa on the seas','','spa-massage.webp'],
   ['party-at-the-dock','Party at the dock','','dock-night.webp'],
   ['lake-washington-tour','Lake Washington tour','','hunts-point.webp']]],
  ['Big occasions',[
   ['weddings-engagements','Weddings and engagements','','couple-sunset.webp'],
   ['seafair','Seafair','','hydroplanes.webp'],
   ['holiday-cruises','Holiday parades and cruises','','parade-boat.webp']]],
  ['Longer voyages',[
   ['seattle-puget-sound','Seattle and Puget Sound','','gig-harbor.webp'],
   ['san-juans-to-alaska','The San Juans to Alaska','','chatterbox-falls.webp']]]]}};
const page=location.pathname.split('/').pop().replace('.html','');
const link=([href,name,line,photo])=>`<li><a href="${href}.html" data-photo="${photo}"${href===page?' aria-current="page"':''}>${name}${line?`<small>${line}</small>`:''}</a></li>`;
const lists=m=>m.groups.map(([name,links])=>`<div><p>${name}</p><ul>${links.map(link).join('')}</ul></div>`).join('');
const down='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>';
const items=[];
const show=(item,on)=>{clearTimeout(item.wait);
 if(on)items.forEach(i=>i!==item&&show(i,false));
 item.li.classList.toggle('open',on);item.btn.setAttribute('aria-expanded',on);
 top.classList.toggle('mega-open',items.some(i=>i.li.classList.contains('open')));
 if(on&&!item.img.getAttribute('src'))item.img.src='assets/'+item.first};
Object.entries(mega).forEach(([href,m],n)=>{
 const a=top.querySelector(`.bar li>a[href="${href}"]`),li=a.parentElement,name=a.textContent;
 a.insertAdjacentHTML('afterend',`<button class="drop" aria-expanded="false" aria-controls="mega-${n}" aria-label="${name} menu">${down}</button>
<div class="mega" id="mega-${n}"><div class="cols">${lists(m)}</div><img alt="" width="600" height="400"><a class="all" href="${href}">${m.all} <svg class="icon"><use href="#i-go"/></svg></a></div>`);
 const panel=li.querySelector('.mega'),item={li,btn:li.querySelector('.drop'),img:panel.querySelector('img'),first:m.groups[0][1][0][3],wait:0};
 items.push(item);li.classList.add('has-mega');
 /* a mouse opens it on hover; touch and keyboard use the arrow button */
 li.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clearTimeout(item.wait);item.wait=setTimeout(()=>show(item,true),90)});
 li.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;clearTimeout(item.wait);item.wait=setTimeout(()=>show(item,false),220)});
 /* with a mouse the panel is already open from hovering, so a click must not shut it */
 item.btn.addEventListener('click',e=>show(item,e.pointerType==='mouse'||!li.classList.contains('open')));
 li.addEventListener('focusout',e=>{if(e.relatedTarget&&!li.contains(e.relatedTarget))show(item,false)});
 const preview=e=>{const l=e.target.closest('[data-photo]');if(l)item.img.src='assets/'+l.dataset.photo};
 panel.addEventListener('pointerover',preview);panel.addEventListener('focusin',preview);
 /* the same links, folded, in the full-screen menu */
 menu.querySelector(`li>a[href="${href}"]`).insertAdjacentHTML('afterend',`<details><summary>See all ${name.toLowerCase()} ${down}</summary><div class="cols">${lists(m)}</div></details>`);
});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const item=items.find(i=>i.li.classList.contains('open'));
 if(item){if(item.li.contains(document.activeElement))item.btn.focus();show(item,false)}});
document.addEventListener('pointerdown',e=>items.forEach(i=>i.li.contains(e.target)||show(i,false)));

document.getElementById('menu-open').addEventListener('click',()=>menu.showModal());
document.getElementById('menu-close').addEventListener('click',()=>menu.close());
menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.close()});
matchMedia('(min-width:1021px)').addEventListener('change',e=>{if(e.matches)menu.close();else items.forEach(i=>show(i,false))});

/* entrances on scroll: each block rises once, the first time it is seen. The animation itself holds the
   block hidden, so without this script everything simply shows. Parts with motion of their own are left out. */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const blocks='h2,h3,p,li,article,figure,details,form,.ask,.bill,.btn,.more,dl>div,section>img,.date';
 const own='.sky,.stop,.rail,.ship,.below,.quotes,.hull,.inside,.picker,.chart';
 const waiting=new Map(),seen=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{
  const rise=waiting.get(e.target);seen.unobserve(e.target);waiting.delete(e.target);
  rise.effect.updateTiming({delay:Math.min(i,5)*70});rise.play()}),{rootMargin:'0px 0px -6%'});
 document.querySelectorAll('main>section:not(:first-of-type)').forEach(s=>s.querySelectorAll(blocks).forEach(b=>{
  if(b.closest(own)||b.parentElement.closest(blocks))return;
  const rise=b.animate({opacity:[0,1],transform:['translateY(28px)','none']},{duration:800,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
  rise.pause();waiting.set(b,rise);seen.observe(b)}));
 addEventListener('beforeprint',()=>waiting.forEach(r=>r.finish()));
}
}
