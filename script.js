(function(){
var $=function(i){return document.getElementById(i)};
// petals
var pw=$('petals');
for(var i=0;i<16;i++){var p=document.createElement('div');p.className='p';
p.style.left=Math.random()*100+'%';p.style.setProperty('--dx',(Math.random()*120-60)+'px');
p.style.animationDuration=(9+Math.random()*9)+'s';p.style.animationDelay=(-Math.random()*14)+'s';
p.style.transform='scale('+(.6+Math.random()*.8)+')';pw.appendChild(p)}
var road=document.querySelector('.road');window.addEventListener('scroll',function(){road.style.setProperty('--off',(-window.scrollY)+'px')},{passive:true});
for(var q=0;q<18;q++){var sp=document.createElement('div');sp.className='s';sp.style.left=(6+Math.random()*88)+'%';sp.style.top=(Math.random()*100)+'%';sp.style.animationDelay=(-Math.random()*3)+'s';sp.style.animationDuration=(2.4+Math.random()*2.5)+'s';pw.appendChild(sp)}
// open book
var book=$('book'),opened=false;
function openBook(){if(opened)return;opened=true;book.classList.add('open');$('tap').style.opacity=0;
setTimeout(function(){$('cover').style.transition='opacity 1.2s';$('cover').style.opacity=0},1500);
setTimeout(function(){$('cover').classList.add('done');document.body.classList.remove('lock');reveal()},2700)}
book.addEventListener('click',openBook);
book.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')openBook()});
// reveal on scroll
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15}):null;
function reveal(){[].forEach.call(document.querySelectorAll('.rv'),function(s){io?io.observe(s):s.classList.add('in')})}
// tassel
var tas=$('tas'),paper=$('paper'),done=false,sy=0,drag=false,moved=0;
function unroll(){if(done)return;done=true;paper.classList.add('on');tas.classList.add('gone');$('hint').style.display='none';$('rod2').style.display='block'}
tas.addEventListener('pointerdown',function(e){drag=true;moved=0;sy=e.clientY;tas.setPointerCapture(e.pointerId)});
tas.addEventListener('pointermove',function(e){if(!drag)return;moved=Math.max(0,e.clientY-sy);tas.style.transition='none';tas.style.transform='translateY('+Math.min(moved,70)+'px)';if(moved>50){drag=false;tas.style.transition='';tas.style.transform='';unroll()}});
tas.addEventListener('pointerup',function(){var tap=drag&&moved<6;drag=false;tas.style.transition='';tas.style.transform='';if(tap)unroll()});
tas.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')unroll()});
// countdown
var T=new Date('2026-12-18T11:35:00+05:30').getTime();
function pad(n){return n<10?'0'+n:''+n}
function tick(){var s=Math.max(0,Math.floor((T-Date.now())/1000));
$('d').textContent=Math.floor(s/86400);$('h').textContent=pad(Math.floor(s%86400/3600));$('m').textContent=pad(Math.floor(s%3600/60));$('s').textContent=pad(s%60)}
tick();setInterval(tick,1000);
// calendar
$('cal').addEventListener('click',function(){var b=this;setTimeout(function(){b.textContent='Added to calendar';b.classList.add('ok')},600)});
// dots
var rail=$('rail'),dots=$('dots').children;
rail.addEventListener('scroll',function(){var c=rail.children,mid=rail.scrollLeft+rail.clientWidth/2,best=0,bd=1e9;
for(var i=0;i<c.length;i++){var d=Math.abs(c[i].offsetLeft+c[i].offsetWidth/2-mid);if(d<bd){bd=d;best=i}}
for(var j=0;j<dots.length;j++)dots[j].classList.toggle('a',j===best)},{passive:true});
})();
