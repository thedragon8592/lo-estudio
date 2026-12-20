import { crearRostro, interpolarRostro, fox, datos } from './actores.js'
import { aula } from './aula.js'

const T={CanvasTexture:class { constructor(image){this.image=image} }}
const {sin,cos,PI}=Math
const clamp=t=>Math.max(0,Math.min(1,t)),mix=(a,b,t)=>a+(b-a)*t
function ease(a,b,t){const v=clamp((t-a)/(b-a));return v*v*(3-2*v)}
const blink=(t,...centers)=>Math.max(...centers.map(c=>1-ease(.014,.10,Math.abs(t-c))))
async function asset(url){let img=new Image;img.src=url;await img.decode();return img}

export async function actor(id,meta=datos[id],src='./assets/'){
 const rostro=crearRostro(T,{...meta.traje,size:768})
 const img={}
 await Promise.all(meta.piezas.map(async k=>{
  const im=await asset(src+id+'-'+k+'.png')
  const canvas=document.createElement('canvas')
  canvas.width=im.width;canvas.height=im.height
  const c=canvas.getContext('2d');c.drawImage(im,0,0)
  // Modelado cálido para la luz de la ventana y rebote frío del aula.
  const x=im.width*.5,w=k==='body'?188:268
  let shadow=c.createLinearGradient(x-w,0,x+w,0)
  for(const [p,h] of [[0,'#ffbe544d'],[.09,'#ffc55508'],[.56,'#d75e3400'],[.81,'#8f5b7124'],[.96,'#41305247'],[1,'#36244563']])shadow.addColorStop(p,h)
  c.globalCompositeOperation='source-atop'
  c.fillStyle=shadow;c.fillRect(0,0,canvas.width,canvas.height)
  if(k==='head'||k==='backhair'){
   let shine=c.createRadialGradient(313,287,16,330,298,270)
   shine.addColorStop(0,'#ffd48359');shine.addColorStop(1,'#ff9e2d00')
   c.fillStyle=shine;c.fillRect(0,0,canvas.width,canvas.height)
  }else if(k==='body'){
   let under=c.createRadialGradient(x,95,55,x,96,185)
   under.addColorStop(0,'#251b42b0');under.addColorStop(1,'#301b4400')
   c.fillStyle=under;c.fillRect(0,0,canvas.width,canvas.height)
  }
  img[k]=canvas
 }))
 return (g,x,y,R,face,tilt=0,move={},onlyHead=false)=>{
  g.save();g.translate(x,y);g.scale(R,R)
  function hair(back){
   g.save();g.rotate(tilt)
   if(back){
    if(img.backhair)g.drawImage(img.backhair,-2,-1.88,4,4)
   }else{
    g.drawImage(img.head,-2,-2,4,4)
    rostro.draw(face)
    g.drawImage(rostro.texture.image,-2,-2,4,4)
    if(img.hat)g.drawImage(img.hat,-2.3,-3.15,4.6,5.4)
   }
   g.restore()
  }
  function arm(n,fwd){
   const {hand,elbow}=move[n]||{}
   if(!hand||!elbow)return
   g.beginPath();g.lineWidth=.091;g.strokeStyle='#291e29';g.lineCap=g.lineJoin='round'
   g.moveTo(n==='left'?-.4:.4,1.1);g.lineTo(...elbow);g.lineTo(...hand);g.stroke()
   g.fillStyle='#291e29';g.beginPath();g.arc(...hand,fwd?.114:.099,0,2*PI);g.fill()
  }
  hair(true)
  if(!onlyHead){
   g.save();g.rotate(move.lean||0)
   g.strokeStyle='#2b1f2b';g.lineWidth=.105;g.lineCap=g.lineJoin='round'
   for(const side of [-1,1]){
    const hip=meta.traje.bodyh+.19
    g.beginPath();g.moveTo(side*.27,hip-.26);g.lineTo(side*.31,hip+.56);g.lineTo(side*.39,hip+1.42);g.stroke()
   }
   for(const side of ['left','right'])if(!move[side]?.front)arm(side,false)
   g.drawImage(img.body,-3,-.27,6,5.55)
   for(const side of ['left','right'])if(move[side]?.front)arm(side,true)
   g.restore()
  }
  hair(false);g.restore()
 }
}
function plane(g,x,y,s,a){
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,s)
 function tri(c,...v){g.beginPath();for(let i=0;i<v.length;i+=2)g.lineTo(v[i],v[i+1]);g.closePath();g.lineWidth=5;g.lineJoin='round';g.strokeStyle='#332332';g.fillStyle=c;g.fill();g.stroke()}
 tri('#c4d0e3',-44,15,-46,78,147,-40)
 tri('#fffefa',-133,-35,147,-40,-44,15)
 tri('#ffffff',-72,31,147,-40,2,79)
 tri('#8b9fbc',-72,31,-46,78,-33,47)
 g.restore()
}
function marks(g,x,y,s,rot=0){
 g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s)
 for(let j=-1;j<2;j++){
  g.save();g.rotate(j*.47);g.fillStyle='#ffdb40';g.strokeStyle='#33202d';g.lineWidth=6
  g.beginPath();g.moveTo(-4,-25);g.lineTo(-10,-(j?76:104));g.lineTo(14,-(j?72:97));g.lineTo(4,-25);g.closePath();g.lineJoin='round';g.fill();g.stroke();g.restore()
 }
 g.restore()
}
const happy={emotion:'grin',eo:.88,ew:.55,arc:0,mo_open:.78,mo_teeth:.83,mo_smile:.94,brow:.056,mo_wide:1.04}
const foxy=new Map()
function zorrito(g,x,y,w,t,expr,mode='sit'){
 const ft=Math.floor(t*22)%40, k=expr+ft+mode
 if(!foxy.has(k)){
  if(foxy.size>5)foxy.delete(foxy.keys().next().value)
  foxy.set(k,fox({mode,expr,facing:-1},ft/22))
 }
 g.drawImage(foxy.get(k),x-w/2,y-w*.666,w,w*.9583)
}

export async function teatro(canvas){
 const [boy,teach]=await Promise.all([actor('escolar'),actor('profesora'),document.fonts.load('bold 60px Caveat').catch(()=>{})])
 const bg=aula(),g=canvas.getContext('2d')
 // La toma se dibuja a su resolución original y conserva el mismo encuadre en móvil.
 const W=1350,H=900
 function draw(t){
  let launch=ease(1.45,2.23,t),drama=ease(3.1,3.72,t),fall=ease(5.4,6.23,t),end=ease(7.45,7.85,t)
  const zoom=1+.085*ease(0,2.3,t)+.26*drama-.28*ease(5.6,6.57,t)+.15*end
  const pan=258*drama-230*ease(5.8,6.9,t)+76*end
  g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
  g.fillStyle='#ffc064';g.fillRect(0,0,W,H)
  g.save()
  g.translate(675,452);g.rotate(-.042+sin(t*1.7)*.011)
  g.scale(1+(zoom-1)*.5,1+(zoom-1)*.5)
  g.drawImage(bg,-810-pan*.34+sin(t*1.13)*32,-538+cos(t*1.7)*7)
  g.restore()
  for(let i=0;i<28;i++){
   g.fillStyle='rgba(255,253,205,'+(.34+.24*sin(t*4+i))+')';g.beginPath()
   g.arc((70+i*157+sin(t+i)*21)%1330,(i*203+850-Math.floor(t*16))%920,2+i%4,0,PI*2);g.fill()
  }
  g.save()
  g.translate(W*.5,H*.5);g.scale(zoom,zoom);g.translate(-W*.5-pan,-H*.5-end*90)
  const ty=360+sin(2*t+2)*8+26*fall-38*ease(3.33,3.56,t)+39*ease(3.58,3.96,t)
  const tx=984+32*sin(t*1.45)-44*drama+283*ease(5.32,6.44,t)
  const tu=ease(2.18,2.48,t), shock=ease(3.87,4.14,t)
  const tf=interpolarRostro('rage','shock',tu)
  const tell=interpolarRostro(tf,'sly',ease(5.25,5.97,t))
  teach(g,tx,ty,165,{...tell,blink:blink(t,.9,2.7,4.5,6.2,8.8),turn:-.55+.63*tu-.70*fall,look:-.87+.68*tu-.49*end,lookY:-.86*shock+1.7*fall,vein:0},.10-.23*tu+.15*fall,{
   left:{elbow:[-.69,1.84],hand:[-1.04-.26*sin(t*4),1.38-.94*tu],front:true},
   right:{elbow:[.92,1.39],hand:[.57,1.92]},lean:.075
  })
  if(t<2.1)marks(g,tx+140,ty-151,.84+.06*sin(t*10),.78)
  if(t>3.5&&t<4.67)marks(g,tx+189,ty-67,Math.min(1,(t-3.5)*7),1.16)
  const x=440-50*launch+93*fall+sin(t*3)*14,y=394+sin(t*3.1)*14+42*ease(1.2,1.45,t)-63*launch+49*fall
  const ht=.06*sin(t*3)-.12+.28*launch-.18*fall
  let e=interpolarRostro(happy,'sly',ease(.89,1.3,t))
  e=interpolarRostro(e,'shock',ease(2.59,2.86,t))
  e=interpolarRostro(e,'panic',ease(4.45,4.82,t))
  e=interpolarRostro(e,'laugh',ease(7.27,7.66,t))
  boy(g,x,y+end*12*sin(t*21),222,{...e,blink:blink(t,.65,1.35,2.38,4.24,6.21),turn:.44-.73*launch+1.0*drama,look:.48-1.35*launch+1.79*drama,lookY:-.58*drama+1.3*fall},ht,{
   lean:-.11+.13*launch,
   left:{hand:[-1.36+.42*launch,.39-.14*sin(5*t)-.71*launch],elbow:[-.99,1.53-.45*launch]},
   right:{hand:[1.16+.18*launch,1.03-.18*cos(t*4)-1.25*launch+.75*fall],elbow:[.96+.24*launch,1.57-.32*launch],front:true}
  })
  const fx=1158-82*ease(2,4,t)-121*fall,fy=821+45*sin(.92*t)-24*end
  zorrito(g,fx,fy,700+230*end,t, t>7.7?'wink':t>3.41?'shock':'happy_play')
  // Avión de papel en vuelo. Su sombra y tamaño cambian hasta el aterrizaje.
  const poses=[
   [0,157,299,.86,-.53],[.74,158,318,.9,-.38],[1.34,77,450,.72,-.66],
   [1.82,204,132,.62,-.8],[2.27,513,71,.79,.13],[2.94,1052,69,.58,.29],
   [3.5,1347,348,.9,1.07],[3.85,1258,551,1.05,2.76],[4.25,997,566,1.32,3.44],
   [4.78,624,366,.97,4.18],[5.18,716,97,.65,6.36],[5.65,990,215,.68,7.8],
   [6.48,fx-52,fy-312,.74,9.43],[7.2,fx-61,fy-318,.74,9.34],[7.78,fx-54,fy-398,.87,9.33],[12,fx-54,fy-408,.88,9.31]]
  function path(at){
   let j=poses.findIndex(k=>k[0]>=at);if(j<=0)return poses[0].slice(1)
   let a=poses[j-1],b=poses[j],u=(at-a[0])/(b[0]-a[0])
   return b.slice(1).map((v,i)=>{let k=i+1,p=poses[Math.max(j-2,0)][k],q=poses[Math.min(j+1,poses.length-1)][k]
    return .5*(2*a[k]+(-p+v)*u+(2*p-5*a[k]+4*v-q)*u*u+(-p+3*a[k]-3*v+q)*u*u*u)})
  }
  if(t>1.4&&t<6.48){
   g.save();g.strokeStyle='#fffce4';g.lineWidth=7;g.setLineDash([15,19]);g.beginPath()
   for(let s=t-.46;s<t-.07;s+=.02){let [X,Y]=path(s);g.lineTo(X,Y)}
   g.stroke();g.restore()
  }
  let [px,py,s,ang]=path(t)
  plane(g,px,py,s,ang)
  if(t>6.34)marks(g,fx+156,fy-313,.88+sin(t*12)*.12,1.12)
  g.restore()
  // Brillo de la ventana.
  let luz=g.createRadialGradient(0,50,30,0,50,590);luz.addColorStop(0,'#fff8ba82');luz.addColorStop(1,'#ffcd5b00')
  g.fillStyle=luz;g.fillRect(0,0,W,H)
 }
 return draw
}
