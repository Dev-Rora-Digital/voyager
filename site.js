/* shared by every page: solid header on scroll, full-screen menu */
{
const top=document.getElementById('top'),menu=document.getElementById('menu');
const onS=()=>top.classList.toggle('solid',scrollY>40);
addEventListener('scroll',onS,{passive:true});onS();
document.getElementById('menu-open').addEventListener('click',()=>menu.showModal());
document.getElementById('menu-close').addEventListener('click',()=>menu.close());
menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.close()});
matchMedia('(min-width:1021px)').addEventListener('change',e=>e.matches&&menu.close());
}
