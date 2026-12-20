const $=s=>document.getElementById(s)
const svg=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>'
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const item=a=>a[Math.floor(Math.random()*a.length)]
const names={escolar:'Juanito',profesora:'Profesora',companera:'Compañera',fbi:'Agente',gorra:'Gorra',cientifica:'Científica',policia:'Policía',director:'Director',uniforme:'Uniforme',docente:'Docente',joven:'Joven',vestido:'Vestido',cientifico:'Científico',papa:'Papá',guardaespaldas:'Guardaespaldas'}
const ids=Object.keys(names)
const colors=['#ffda52','#ffac98','#abddc9','#b9cafa','#ffc077','#d1b8f1','#92d6f3','#f5d080']
const moods={auto:'Automática',neutral:'Neutral',proud:'Orgullo',grin:'Sonrisa',laugh:'Risa',sly:'Picardía',wink:'Guiño',shock:'Sorpresa',panic:'Pánico',sad:'Tristeza',rage:'Enojo'}
const lights={dia:'Día',noche:'Noche',laboratorio:'Laboratorio',exterior:'Exterior'}
const lenses={cuerpo:'General',cara:'Rostro',viaje:'Recorrido',carrera:'Carrera'}
const clock=v=>'0:'+String(Math.floor(v)).padStart(2,'0')
function bar(id,v){
 const e=$(id);e.value=v;e.style.setProperty('--pos',(v/Number(e.max)*100)+'%')
 e.setAttribute('aria-valuetext',clock(v/30))
}
function icon(id,name,label){const el=$(id);el.querySelector('use').setAttribute('href','#'+name);el.setAttribute('aria-label',label);el.title=label}
function menu(open){$('nav').classList.toggle('open',open);$('menubtn').setAttribute('aria-expanded',String(open))}
$('menubtn').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menubtn'))menu(false)})
function currentNav(){
 let active='#inicio'
 for(const a of $('nav').children){if(document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.39)active=a.hash}
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-5)active='#preguntas'
 for(const a of $('nav').children){a.classList.toggle('active',a.hash===active)}
}
addEventListener('scroll',currentNav,{passive:true})
currentNav()

// El avión de papel. Reloj y partitura de efectos generados en el navegador.
let artist,init,playing=false,frame=0,music=false,ctx,startTime,raf,movieBusy=false
const tones=[[0,523,.19],[6,659,.14],[10,783,.25],[23,784,.2],[28,880,.20],[41,315,.42,1320],[53,1380,.38,580],[69,587,.1],[75,740,.13],[82,988,.17],[95,270,.15,180],[104,180,.18,125],[112,880,.63,257],[137,385,.22,700],[148,730,.5,155],[168,587,.10],[172,554,.12],[179,392,.11],[193,165,.18,91],[199,138,.13],[211,784,.12],[219,988,.14],[230,1175,.22],[242,988,.15],[249,784,.22],[263,523,.48],[267,659,.39],[271,784,.36],[276,1046,.44]]
function soundBetween(from,to){
 if(!music||!ctx)return
 for(const [f,n,len,end] of tones) if(f>from&&f<=to){
  const time=ctx.currentTime,g=ctx.createGain(),o=ctx.createOscillator()
  o.type=end?'sine':'triangle';o.frequency.setValueAtTime(n,time)
  if(end)o.frequency.exponentialRampToValueAtTime(end,time+len)
  g.gain.setValueAtTime(.0001,time);g.gain.exponentialRampToValueAtTime(.055,time+.012);g.gain.exponentialRampToValueAtTime(.0001,time+len)
  o.connect(g).connect(ctx.destination);o.start(time);o.stop(time+len+.005)
 }
}
function prepare(){
 if(!init)init=import('./assets/historia.js').then(async m=>{artist=await m.teatro($('film'));artist(frame/30)})
 return init
}
function filmState(flag){
 playing=flag
 icon('filmplay',playing?'pause':frame>=300?'replay':'play',playing?'Pausar corto':frame>=300?'Volver a ver':'Reproducir corto')
 $('watch').querySelector('span').textContent=playing?'Pausar corto':frame>=300?'Repetir corto':'Ver el corto'
}
function paint(f,fx=false){
 if(fx)soundBetween(frame,f)
 frame=f;artist?.(frame/30);bar('seek',frame);$('clock').textContent=clock(frame/30)+' / 0:10'
}
function movieLoop(now){
 if(!playing)return
 const f=Math.max(0,Math.min(300,Math.floor((now-startTime)*.03)))
 if(f!==frame)paint(f,true)
 if(f===300){filmState(false);return}
 raf=requestAnimationFrame(movieLoop)
}
function pauseFilm(){cancelAnimationFrame(raf);filmState(false)}
async function playFilm(){
 if(movieBusy)return
 if(playing){pauseFilm();return}
 movieBusy=true
 try{
  await prepare()
  if(frame>=300)paint(0)
  stopLive()
  if(!frame)soundBetween(-1,0)
  startTime=performance.now()-frame*1000/30;filmState(true);raf=requestAnimationFrame(movieLoop)
 }catch(e){document.querySelector('.film-badge span').textContent='Vuelve a cargar el corto';init=null}
 finally{movieBusy=false}
}
$('filmplay').onclick=$('film').onclick=playFilm
$('watch').onclick=()=>{if(!playing&&innerWidth<731)$('movie').scrollIntoView({block:'center'});playFilm()}
$('seek').oninput=async e=>{const f=+e.currentTarget.value;pauseFilm();await prepare();paint(f);filmState(false)}
$('sound').onclick=async()=>{
 ctx??=new (window.AudioContext||window.webkitAudioContext)()
 if(!music)await ctx.resume();else await ctx.suspend()
 music=!music
 $('sound').setAttribute('aria-pressed',String(music));icon('sound',music?'vol':'mute',music?'Silenciar':'Activar sonido')
 if(music&&!playing)playFilm()
}
function large(){return $('movie').classList.contains('enlarged')||document.fullscreenElement}
function setExpand(){icon('expand','pantalla',large()?'Salir de pantalla completa':'Pantalla completa')}
$('expand').onclick=async()=>{
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(!large()&&$('movie').requestFullscreen){try{await $('movie').requestFullscreen();return}catch{}}
 $('movie').classList.toggle('enlarged')
 setExpand()
}
document.addEventListener('fullscreenchange',setExpand)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){menu(false);$('movie').classList.remove('enlarged');setExpand()}
 if(e.code==='Space'&&large()&&!e.target.closest('button,input')){e.preventDefault();playFilm()}
})
new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&playing&&!large())pauseFilm()}).observe($('movie'))
if('requestIdleCallback'in window)requestIdleCallback(()=>prepare().catch(()=>{init=null}),{timeout:3500})
else setTimeout(()=>prepare().catch(()=>{init=null}),1700)

// La sesión usa el mismo reparto y el motor compilado de la versión 2.1.
const base={izq:'escolar',der:'profesora',encuadre:'carrera',gesto:'auto',sombras:true}
let opts={...base},pal='dia',f=47,scene=null,ready=false,redraw=false,isDrawing=false,live=false,startLive=0,liveRaf,loadingTimer,version=0,seen=false
let requestedPlay=false
function controls(group,options,icons=[]){
 $(group).innerHTML=Object.entries(options).map(([k,n],i)=>'<button data-id="'+k+'">'+(icons[i]?svg(icons[i]):'')+n+'</button>').join('')
}
controls('light',lights,['sun','moon','lab','tree'])
controls('lens',lenses)
function choices(obj){return Object.entries(obj).map(([k,n])=>'<option value="'+k+'">'+n+'</option>').join('')}
$('first').innerHTML=choices(names)
$('second').innerHTML='<option value="">Sin acompañante</option>'+choices(names)
$('emotion').innerHTML=choices(moods)
$('cast').innerHTML=ids.map((id,i)=>'<button data-id="'+id+'" style="--bg:'+colors[i%colors.length]+'" aria-label="Elegir a '+names[id]+'"><img src="assets/'+id+'.webp" alt=""><span>'+names[id]+'</span>'+svg('check')+'</button>').join('')
function moveCast(n){
 const c=$('cast')
 const max=c.scrollWidth-c.clientWidth
 const to=(n<0&&c.scrollLeft<5)?max:(n>0&&c.scrollLeft>max-5)?0:c.scrollLeft+n*c.clientWidth*.83
 c.scrollTo({left:to,behavior:motion.matches?'instant':'smooth'})
}
$('prev').onclick=()=>moveCast(-1)
$('next').onclick=()=>moveCast(1)
function buttons(el,key){for(const b of $(el).children)b.setAttribute('aria-pressed',b.dataset.id===key?'true':'false')}
function meter(){
 bar('pseek',f);$('pclock').textContent=clock(f/30)+' / 0:05'
}
function sync(){
 buttons('cast',opts.izq);buttons('light',pal);buttons('lens',opts.encuadre)
 $('first').value=opts.izq;$('second').value=opts.der
 for(const o of $('second').options)o.disabled=o.value===opts.izq
 $('emotion').value=opts.gesto;$('shade').checked=opts.sombras
 $('full').href='estudio/completo.html?'+new URLSearchParams({luz:pal,izq:opts.izq,der:opts.der,gesto:opts.gesto,vista:opts.encuadre,sombras:opts.sombras?'1':'0',f})
 const c=$('cast'),choice=c.querySelector('[aria-pressed="true"]')
 if(choice.offsetLeft-c.offsetLeft<c.scrollLeft||choice.offsetLeft-c.offsetLeft+choice.offsetWidth>c.scrollLeft+c.clientWidth){
  c.scrollTo({left:choice.offsetLeft-c.offsetLeft-c.clientWidth*.44,behavior:motion.matches?'instant':'smooth'})
 }
 meter()
}
function failure(){
 stopLive()
 ready=false;clearTimeout(loadingTimer)
 $('loading').hidden=false
 $('loading').innerHTML='No se pudo abrir la escena 3D. Comprueba WebGL 2 y tu conexión. <button id="retry">Reintentar</button>'
 $('retry').onclick=load
 $('snap').disabled=true
 $('mount').replaceChildren()
 scene=null
}
function load(){
 seen=true
 version++;clearTimeout(loadingTimer)
 if(live)stopLive()
 ready=false;redraw=false;isDrawing=false
 $('loading').textContent='Preparando el estudio…';$('loading').hidden=false
 $('snap').disabled=true
 const el=document.createElement('iframe')
 el.title='Visor de la toma 3D'
 el.style.opacity='0';el.setAttribute('tabindex','-1')
 el.src='estudio/escena.html?luz='+pal+'&w='+(innerWidth>760?540:360)
 scene=el;$('mount').replaceChildren(el)
 loadingTimer=setTimeout(()=>{if(!ready)failure()},90000)
}
window.addEventListener('message',e=>{
 if(!scene||e.origin!==location.origin||e.source!==scene.contentWindow)return
 if(e.data.type==='listo-lo'){ready=true;draw()}
 if(e.data.type==='error-lo')failure()
})
async function draw(){
 if(!ready)return
 if(isDrawing){redraw=true;return}
 isDrawing=true
 const v=version
 try{
  do{
   redraw=false
   await scene.contentWindow.renderFrame(f,{...opts})
   if(v!==version||!scene)return
   $('loading').hidden=true;scene.style.opacity='1';$('snap').disabled=false;clearTimeout(loadingTimer)
   if(requestedPlay&&!live&&!document.hidden){
    requestedPlay=false
    const box=$('preview').getBoundingClientRect()
    if(box.bottom>0&&box.top<innerHeight)toggleLive()
   }
  }while(redraw)
 }catch(e){if(v===version)failure()}
 finally{if(v===version)isDrawing=false}
}
function stopLive(){
 requestedPlay=false;live=false;cancelAnimationFrame(liveRaf)
 icon('pplay','play','Reproducir escena')
}
function loopLive(ts){
 if(!live)return
 if(!isDrawing){
  const frame=Math.floor(Math.max(0,ts-startLive)*.03)%150
  if(frame!==f){f=frame;meter();draw()}
 }
 liveRaf=requestAnimationFrame(loopLive)
}
function toggleLive(){
 if(live){stopLive();return}
 if(!scene)load()
 pauseFilm();live=true;startLive=performance.now()-f*1000/30
 icon('pplay','pause','Pausar escena')
 liveRaf=requestAnimationFrame(loopLive)
}
$('pplay').onclick=toggleLive
for(const b of document.querySelectorAll('a[href="#demo"]'))b.addEventListener('click',()=>{
 pauseFilm()
 if(!scene)load()
 if(!motion.matches&&!live){
  if(ready)toggleLive()
  else requestedPlay=true
 }
})
$('pseek').oninput=e=>{stopLive();f=+e.target.value;sync();draw()}
$('snap').onclick=async()=>{
 if(!ready||!scene)return
 stopLive()
 const link=document.createElement('a')
 link.download='LO-'+opts.izq+'-'+pal+'-'+f+'.png'
 link.href=scene.contentWindow.snapshot();link.click()
}
$('full').addEventListener('click',()=>{stopLive();sync()})
function update(reload=false){
 $('note').textContent=opts.encuadre==='cara'?'El primer plano sigue al protagonista.':''
 sync()
 if(reload||!scene)load();else draw()
}
function protagonist(id){
 if(id===opts.der)opts.der=opts.izq
 opts.izq=id;update()
}
$('first').onchange=e=>protagonist(e.target.value)
$('second').onchange=e=>{opts.der=e.target.value;if(!opts.der&&opts.encuadre==='viaje')opts.encuadre='cuerpo';if(opts.der&&opts.encuadre==='cara')opts.encuadre='cuerpo';update()}
$('emotion').onchange=e=>{opts.gesto=e.target.value;update()}
$('shade').onchange=e=>{opts.sombras=e.target.checked;update()}
function pick(id,cb){$(id).onclick=e=>{const b=e.target.closest('[data-id]');if(b)cb(b.dataset.id)}}
pick('cast',protagonist)
pick('light',id=>{if(id!==pal){pal=id;update(true)}})
pick('lens',id=>{
 if(id==='viaje'&&!opts.der)opts.der=opts.izq==='profesora'?'escolar':'profesora'
 opts.encuadre=id
 if(!live)f=id==='viaje'?65:id==='carrera'?47:39
 update()
})
$('mix').onclick=()=>{
 stopLive()
 const a=item(ids.filter(i=>i!==opts.izq)),b=item(ids.filter(i=>i!==a))
 opts={...base,izq:a,der:b,gesto:item(Object.keys(moods)),encuadre:item(Object.keys(lenses))}
 f=Math.floor(Math.random()*148)
 const prior=pal;pal=item(Object.keys(lights))
 update(prior!==pal)
}
$('clear').onclick=()=>{
 stopLive();const change=pal!=='dia'
 opts={...base};pal='dia';f=47;update(change)
}
sync()
new IntersectionObserver(([e],obs)=>{if(e.isIntersecting&&!seen){load();obs.disconnect()}},{rootMargin:'90px'}).observe($('mesa'))
new IntersectionObserver(([e])=>{if(!e.isIntersecting)stopLive()}).observe($('preview'))
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopLive();pauseFilm()}})
