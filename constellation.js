// Координаты берём с самой карты, включая её узкую раскладку.
const dots={maklenka:$('.amber'),article:$('.gold'),festival:$('.ice'),about:$('.violet')}
const arc=$('.path')
const visited=new Set()
let reveal=false,flight=null
try{for(const key of JSON.parse(sessionStorage.getItem('sky-visited')||'[]'))if(Object.hasOwn(dots,key))visited.add(key)}catch{}
function remember(key){
 if(!Object.hasOwn(dots,key)||visited.has(key))return
 visited.add(key)
 if(visited.size>1)reveal=true
 try{sessionStorage.setItem('sky-visited',JSON.stringify([...visited]))}catch{}
}
function trace(a,b){
 const box=space.getBoundingClientRect()
 function point(k){
  const r=dots[k].getBoundingClientRect()
  return [r.left+r.width/2-box.left,r.top+r.height/2-box.top]
 }
 const [x,y]=point(a),[u,v]=point(b)
 const bend=Math.min(95,Math.hypot(u-x,v-y)*.19)
 const cx=(x+u)/2+(a==='about'&&b==='article'?bend:0)
 const cy=(y+v)/2-(a==='about'&&b==='article'?0:bend)
 return 'M'+x+' '+y+' Q'+cx+' '+cy+' '+u+' '+v
}
function stopFlight(){if(flight){flight.remove();flight=null}}
function drawSky(){
 stopFlight()
 arc.replaceChildren()
 if(home!=='map')return
 for(const [a,b] of [['maklenka','article'],['maklenka','festival'],['article','festival'],['about','article'],['about','festival']]){
  const known=visited.has(a)&&visited.has(b)
  if(!known&&(a==='about'||a==='maklenka'&&b==='article'))continue
  const line=document.createElementNS(arc.namespaceURI,'path')
  line.setAttribute('d',trace(a,b))
  if(known)line.classList.add('found')
  if(known&&reveal&&!space.classList.contains('stop'))line.classList.add('bloom')
  arc.append(line)
 }
 reveal=false
}
function spark(from){
 if(home!=='map'||dlg.open||space.classList.contains('stop'))return
 stopFlight()
 const dot=document.createElement('i')
 flight=dot
 const reverse=from==='festival'
 dot.className='spark'
 dot.style.offsetPath='path("'+trace(from==='festival'?'article':from,'festival')+'")'
 if(reverse){dot.classList.add('reverse');dot.style.animationDirection='reverse'}
 space.append(dot)
 dot.onanimationend=()=>{dot.remove();if(flight===dot)flight=null}
}
for(const [k,link] of Object.entries(dots)){
 link.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')spark(k)})
 link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))spark(k)})
 link.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!link.classList.contains('lit'))spark(k)})
}
window.addEventListener('resize',drawSky)
$('#motion').addEventListener('click',stopFlight)
function festival(){
 page.innerHTML=topLine('Короткий метр · Декабрь 2026')+
 '<div class="filmSky"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="11,48 30,16 49,52 70,25 88,60"/><polyline class="narrow" points="26,8 74,18 28,43 73,54 31,75"/></svg></div>'+
 '<div class="programme"><button class="more">'+icon('play')+' Смотреть все пять фильмов</button><span>2 мин 59 с</span></div>'
 $('#heading').textContent='Кинофестиваль'
 const sky=$('.filmSky')
 const locations=[[11,48],[30,16],[49,52],[70,25],[88,60]]
 films.forEach(([author,title],i)=>{
  const star=document.createElement('button')
  star.className='movie'
  star.style.cssText='--left:'+locations[i][0]+'%;--top:'+locations[i][1]+'%;--delay:'+(i*.08)+'s'
  star.innerHTML='<i></i><span><em>'+author+'</em>'+title+'</span>'
  star.onclick=()=>cinema(i,true)
  sky.append(star)
 })
 $('.programme button').onclick=()=>cinema(0,true)
}

route()


