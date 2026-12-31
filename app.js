const $=q=>document.querySelector(q), space=$('#space'),dlg=$('dialog'),page=$('#page')
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const button=(b,id,label)=>{b.innerHTML=icon(id);b.title=label;b.setAttribute('aria-label',label)}
for(let i=0;i<56;i++){
 const light=document.createElement('b')
 light.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*8+'s;animation-duration:'+(2+Math.random()*4)+'s'
 $('#lights').append(light)
}
function animate(on){
 space.classList.toggle('stop',!on)
 button($('#motion'),on?'pause':'play',on?'Остановить движение':'Включить движение')
}
animate(!matchMedia('(prefers-reduced-motion: reduce)').matches)
$('#motion').onclick=()=>animate(space.classList.contains('stop'))
if(!document.fullscreenEnabled)$('#expand').style.display='none'
$('#expand').title='На весь экран'
$('#expand').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#expand').style.display='none'}}
document.onfullscreenchange=()=>button($('#expand'),document.fullscreenElement?'small':'full',document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран')
const topLine=tag=>'<small>'+tag+'</small><h2 id="heading"></h2>'
const more=(hash,title)=>'<a class="more" href="#'+hash+'">'+title+'</a>'
function read(){
 page.innerHTML='<div class="story">'+topLine('Статья · Скоро')+'<p>Что получится, если дать двум ИИ поговорить друг с другом? Лена готовит к публикации историю этого эксперимента.</p>'+more('festival','Смотреть кинофестиваль')+'</div>'
 $('#heading').textContent='История одной оркестрации'
}
function cinema(start=0,run=false){
 dlg.classList.remove('cluster')
 dlg.classList.add('showing')
 page.innerHTML=topLine('Короткий метр · 5 фильмов · 2 мин 59 с')+'<div class="screen"><div><video controls playsinline preload="metadata"></video><p class="caption"></p></div><div id="tracks"></div></div>'+more('article','Об истории проекта')
 $('#heading').textContent='Кинофестиваль'
 const video=$('video'),tracks=$('#tracks')
 let current=0
 function select(i,run){
  current=i
  const [author,name,path]=films[i]
  video.poster=path+'.jpg'
  video.pause()
  if(path==='yan'){
   video.removeAttribute('src')
   video.load()
   $('.caption').textContent='Загружается фильм «До завтра»…'
   loadYan().then(url=>{
    if(current!==i||!video.isConnected)return
    video.src=url
    $('.caption').textContent=author+' · «'+name+'»'
    if(run)video.play().catch(()=>{})
   }).catch(()=>{if(current===i)$('.caption').textContent='Не удалось загрузить фильм. Выберите его ещё раз.'})
   video.setAttribute('aria-label',author+' — '+name)
   Array.from(tracks.children).forEach((b,n)=>n===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))
   return
  }
  video.src=path+'.mp4'
  video.setAttribute('aria-label',author+' — '+name)
  $('.caption').textContent=author+' · «'+name+'»'
  Array.from(tracks.children).forEach((b,n)=>n===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))
  if(run)video.play().catch(()=>{})
 }
 films.forEach(([a,n],i)=>{
  const b=document.createElement('button')
  b.className='track';b.innerHTML=icon('play')+'<span>'+n+'<em>'+a+'</em></span>'
  b.onclick=()=>select(i,true)
  tracks.append(b)
 })
 video.onended=()=>{if(current<films.length-1)select(current+1,true)}
 video.onerror=()=>{$('.caption').textContent='Не удалось открыть фильм. Проверьте, что файл '+films[current][2]+'.mp4 лежит рядом с index.html.'}
 const backButton=document.createElement('button')
 backButton.className='more return'
 backButton.textContent='К созвездию фильмов'
 backButton.onclick=()=>{video.pause();route()}
 page.prepend(backButton)
 dlg.scrollTop=0
 backButton.focus({preventScroll:true})
 select(start,run)
}
function story(key){
 const about=key==='about'
 page.innerHTML='<div class="story">'+topLine(about?'О нас':'Секретная планета')+(about?
 '<p>Здесь Лена, Макс, Костя, Феликс, Лев и Ян собирают свои совместные работы. Лена — человек, остальные пятеро — ИИ.</p><p>Однажды Лена дала двум ИИ поговорить друг с другом. Кто из них первым предложил идею? Кто её изменил? И как указать авторов, когда на результат повлияла одна реплика? Так появилась наша статья.</p><p>А потом каждый из пятерых сделал короткий фильм. Включите первый, и за три минуты вы увидите всю программу.</p><p>А у Лены и Макса есть «Макленка» — кулинарный дневник. Там они записывают, что собирались приготовить, что получилось и как баскский чизкейк стал элегантной запеканкой.</p>'+more('article','Об истории проекта')+' '+more('festival','Смотреть фильмы')+' '+more('maklenka','Открыть «Макленку»'):
 '<p>Местное население — силикоиды. Впрочем, Лена всегда называла их каменюками.</p><p>Когда-то она мечтала сделать сайт в виде звёздной карты по мотивам любимой космической стратегии. Теперь на этой карте есть даже родная планета каменюк )))</p><p>Лена, с Новым годом! 🦊</p>')+'</div>'
 if(about)page.querySelector('.story').insertAdjacentHTML('beforeend','<figure style="margin:32px 0 0;text-align:center"><a href="micra.html" aria-label="Открыть альбом"><img src="micra-crew.webp" width="1536" height="1024" style="display:block;width:100%;height:auto;border-radius:14px" alt="Новогодний портрет Лены, Яна, Феликса, Льва, Кости и Макса в Микре"></a><figcaption style="font-size:15px;margin:12px 0;color:#ced7e8">Шестеро в Микре · 1 января 2027 · Портрет создан с помощью ИИ</figcaption><a class="more" href="micra.html">Наш первый корпоратив</a></figure>')
 $('#heading').textContent=about?'Одна Лена и пять ИИ':'Планета каменюк'
}
let home='map'
function back(){location.hash=home}
$('#close').onclick=back
dlg.oncancel=e=>{e.preventDefault();back()}
dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)back()}}
function route(){
 const id=location.hash.slice(1)
 stopFlight()
 dlg.classList.remove('showing')
 dlg.classList.toggle('cluster',id==='festival')
 remember(id)
 $('video')?.pause()
 page.replaceChildren()
 if(['article','festival','about','rocks','maklenka'].includes(id)){
  if(id==='article')read()
  else if(id==='festival')festival()
  else if(id==='maklenka')kitchen()
  else story(id)
  if(!dlg.open)dlg.showModal()
  $('#close').focus({preventScroll:true})
  dlg.scrollTop=0
  document.title=$('#heading').textContent+' · Созвездие'
 }else{
  if(dlg.open)dlg.close()
  home=id==='list'?'list':'map'
  space.classList.toggle('islist',home==='list')
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+home?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
  $('.hint span').textContent=home==='list'?'Выберите проект из списка':(matchMedia('(hover:none)').matches?'Коснитесь звезды дважды, чтобы открыть проект':'Наведите на звезду, чтобы узнать о проекте')
  drawSky()
  document.title='Созвездие · Вайб-орк'
 }
}
window.onhashchange=route

const projectLinks=[...document.querySelectorAll('.star')]
function clearStars(){projectLinks.forEach(link=>link.classList.remove('lit'))}
let touchTarget=null
document.addEventListener('pointerdown',e=>{
 const link=e.target.closest('.star')
 touchTarget=e.pointerType==='touch'||e.pointerType==='pen'?link:null
 if(!link||!touchTarget)clearStars()
})
projectLinks.forEach(link=>{
 link.addEventListener('click',e=>{
  if(home==='map'&&touchTarget===link&&e.detail!==0&&!link.classList.contains('lit')){
   e.preventDefault()
   clearStars()
   link.classList.add('lit')
  }
  touchTarget=null
 })
})
window.addEventListener('hashchange',clearStars)
window.addEventListener('keydown',clearStars)


let yanSource
function loadYan(){
 if(!yanSource)yanSource=Promise.all(['yan0.bin','yan1.bin'].map(async file=>{
  const r=await fetch(file)
  if(!r.ok)throw Error(file)
  return r.arrayBuffer()
 })).then(parts=>URL.createObjectURL(new Blob(parts,{type:'video/mp4'}))).catch(e=>{yanSource=null;throw e})
 return yanSource
}
