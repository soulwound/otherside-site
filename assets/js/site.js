(()=>{
 const bar=document.querySelector('.progress i');
 const btn=document.querySelector('.burger'),menu=document.querySelector('.mobile');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function progress(){if(!bar)return;const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%'}
 addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
 if(btn&&menu){btn.addEventListener('click',()=>{const open=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',String(open));menu.classList.toggle('open',open)});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{btn.setAttribute('aria-expanded','false');menu.classList.remove('open')}))}
 const revealEls=document.querySelectorAll('.reveal');
 const storyEls=document.querySelectorAll('main>section');
 if('IntersectionObserver'in window&&!reduced){
   const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}}),{threshold:.12});
   revealEls.forEach(e=>revealObserver.observe(e));
   const storyObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('story-current');e.target.classList.add('story-ready')}else{e.target.classList.remove('story-current')}}),{threshold:.18});
   storyEls.forEach(e=>{e.classList.add('story-enter');storyObserver.observe(e)});
 }else{revealEls.forEach(e=>e.classList.add('visible'));storyEls.forEach(e=>e.classList.add('story-ready'))}
 if(!reduced&&matchMedia('(min-width:900px)').matches){
   let busy=false;
   function parallax(){document.querySelectorAll('.pin .photo').forEach(el=>{const r=el.parentElement.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));el.style.transform=`scale(${1.035+p*.055}) translate3d(0,${(p-.5)*-24}px,0)`});busy=false}
   addEventListener('scroll',()=>{if(!busy){requestAnimationFrame(parallax);busy=true}},{passive:true});parallax();
 }
 // Functional gallery lightbox with keyboard navigation.
 const cards=[...document.querySelectorAll('[data-lightbox]')],box=document.querySelector('.lightbox');
 if(cards.length&&box){
   const img=box.querySelector('figure img'),caption=box.querySelector('figcaption'),count=box.querySelector('.lightbox-count');
   let index=0;
   function show(i){index=(i+cards.length)%cards.length;const c=cards[index];img.src=c.dataset.lightbox;img.alt=c.querySelector('img')?.alt||'';caption.textContent=c.dataset.caption||'';count.textContent=String(index+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0')}
   function open(i){show(i);box.hidden=false;document.body.style.overflow='hidden';box.querySelector('.lightbox-close').focus()}
   function close(){box.hidden=true;document.body.style.overflow=''}
   cards.forEach((c,i)=>c.addEventListener('click',()=>open(i)));
   box.querySelector('.lightbox-close').addEventListener('click',close);
   box.querySelector('.lightbox-prev').addEventListener('click',()=>show(index-1));
   box.querySelector('.lightbox-next').addEventListener('click',()=>show(index+1));
   box.addEventListener('click',e=>{if(e.target===box)close()});
   addEventListener('keydown',e=>{if(box.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)});
 }
})();