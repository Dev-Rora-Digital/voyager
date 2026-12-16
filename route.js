/* the destination pages: the leg and the stop a third of the way down the screen light up on the chart */
{
const chart=document.getElementById('chart'),on={};
const light=()=>chart.querySelectorAll('[data-on]').forEach(m=>m.classList.toggle('on',m.dataset.on.split(' ').some(k=>k===on.leg||k===on.port)));
const seen=new IntersectionObserver(es=>{es.forEach(({target:t,isIntersecting})=>{const k=t.dataset.leg?'leg':'port',v=t.dataset.leg||t.id;
 if(isIntersecting)on[k]=v;else if(on[k]===v)on[k]=''});light()},{rootMargin:'-31% 0px -68%'});
document.querySelectorAll('.leg,.port').forEach(t=>seen.observe(t));
chart.classList.add('live');
}
