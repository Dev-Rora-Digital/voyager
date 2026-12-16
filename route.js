/* the destination pages: the last leg and stop to pass a third of the way down the screen stay lit on the chart until the next */
{
const chart=document.getElementById('chart'),lit=[...chart.querySelectorAll('[data-on]')],legs=[...document.querySelectorAll('.leg')];
const look=()=>{const past=t=>t.getBoundingClientRect().top<=innerHeight*.32;
 const leg=legs.findLast(past),on=leg?[leg.dataset.leg,[...leg.querySelectorAll('.port')].findLast(past)?.id]:[];
 lit.forEach(m=>m.classList.toggle('on',m.dataset.on.split(' ').some(k=>on.includes(k))))};
addEventListener('scroll',look,{passive:true});addEventListener('resize',look);addEventListener('load',look);look();
chart.classList.add('live');
}
