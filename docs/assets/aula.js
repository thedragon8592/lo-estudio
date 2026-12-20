// Decorado en capas. Las coordenadas de fuga separan el aula y la ciudad.
export function aula(){
 const panel=(w,h)=>{const b=document.createElement('canvas'); b.width=w;b.height=h;return b}
 const fondo=panel(1630,1100), g=fondo.getContext('2d')
 let sem=88433
 const rnd=()=>((sem=(sem*48271)%2147483647)/2147483647)
 function grad(x,y,X,Y,...c){const z=g.createLinearGradient(x,y,X,Y);c.forEach((k,i)=>z.addColorStop(i/(c.length-1),k));return z}
 function r(x,y,w,h,c,d=0){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,d);g.fill()}
 function poly(c,...a){g.fillStyle=c;g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.closePath();g.fill()}
 function l(c,s,...a){g.lineCap='round';g.strokeStyle=c;g.lineWidth=s;g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.stroke()}
 function dot(x,y,s,c){g.beginPath();g.arc(x,y,s,0,Math.PI*2);g.fillStyle=c;g.fill()}
 r(0,0,1630,1100,grad(0,0,150,980,'#ffb756','#ffebae','#ffc173','#784340'))
 // Ventanas al patio.
 r(0,0,635,694,grad(0,0,0,600,'#2f9dde','#7edafe','#fff5ca'))
 for(let i=0;i<22;i++){
  const x=rnd()*610,y=230+rnd()*175
  dot(x,y,45,'#fffef5');dot(x-59,y+20,46,'#fffdf2');r(x-98,y+10,170,34,'#fffdf2',14)
 }
 for(let i=0;i<10;i++){
  const x=70*i-20,y=rnd()*84+410
  r(x,y,78,238,'#7dc6d3');r(x,y,8,200,'#68afb7')
  for(let k=0;k<9;k++)r(x+19+k%3*18,y+17+Math.floor(k/3)*26,9,14,'#f1f7ce')
 }
 for(let i=0;i<170;i++){
  const x=rnd()*625,y=540+rnd()*129+Math.sin(x*.03)*45
  dot(x,y,16+rnd()*40,['#74b981','#89c566','#bee65b','#f8f485','#5cb38b'][i%5])
 }
 for(const y of [210,560,671]){
  r(0,y,630,24,'#634453');r(0,y+6,630,11,'#628589');r(0,y+11,629,8,'#ffeda9')
 }
 for(const x of [47,242,442,618]){
  r(x-9,-8,24,700,'#3e4555');r(x-2,0,18,686,'#ffdb8b');r(x,0,7,698,'#fffde3')
 }
 r(0,669,690,70,'#ed923a'); r(0,669,679,23,'#fff5bd')
 // Madera y marco.
 r(619,0,76,820,grad(619,0,695,0,'#f6bb53','#ffdf7d','#db8940','#904843'))
 r(692,0,960,75,'#783e38')
 for(let i=0;i<18;i++)r(692+i*60,1,57,72,i%2?'#bb6535':'#da8345')
 r(690,64,940,19,'#773834');r(692,66,930,6,'#ffd881')
 r(690,762,990,308,'#d06f36')
 for(let i=0;i<25;i++){r(691+39*i,760,37,310,'#ed9c48');r(691+39*i,760,4,310,'#ffd385')}
 g.save()
 g.translate(751,195);g.transform(1,-.035,0,1,0,0)
 r(2,12,937,540,'#9d5438',14);r(0,0,926,535,'#663539',9)
 r(4,3,920,525,'#df7737',8);r(8,4,902,7,'#ffd380')
 r(16,15,890,495,'#804943',7)
 r(23,24,874,476,grad(26,32,700,502,'#10383c','#206359','#126260','#073b49'),4)
 for(let i=0;i<1450;i++)r(24+rnd()*820,30+rnd()*453,rnd()*40,1,'#fef8be0b')
 r(-8,507,936,26,'#d66532',3);r(-8,507,925,7,'#ffce79')
 r(633,484,91,24,'#8c6150',3);r(634,484,90,10,'#ffd094');r(586,498,33,8,'#fff6ef',2)
 g.font='bold 74px Caveat, cursive';g.fillStyle='#fffce9c4'
 g.save();g.translate(199,149);g.rotate(.03);g.fillText('2 + 2 = ?',0,0);g.restore()
 const chalk='#fffce7ab'
 l(chalk,4,576,189,658,77,714,189,576,189);l(chalk,3,658,78,658,178);l(chalk,2,658,171,677,171,677,188)
 l('#ffce70c4',4,85,180,105,126,122,182,81,151,139,146,85,180)
 for(let i=0;i<4;i++)l(chalk,3,75,273+i*42,147+(i%2)*70,273+i*42)
 l(chalk,4,566,358,723,228,660,405,631,337,723,228,598,319,566,358)
 g.restore()
 // Reloj y láminas de ciencias.
 const cx=1174,cy=102
 dot(cx+5,cy+6,62,'#a96038');dot(cx,cy,62,'#4a3c42');dot(cx,cy,55,'#fff4cf')
 for(let i=0;i<12;i++)dot(cx+Math.cos(i*Math.PI/6)*46,cy+Math.sin(i*Math.PI/6)*46,3,'#563a35')
 l('#653939',6,cx-26,cy-20,cx,cy,cx+28,cy-26);dot(cx,cy,6,'#fb553d')
 // Mesa, cuadernos y estantería que dan profundidad a la toma.
 r(1210,613,468,371,'#844738');r(1224,638,405,276,'#4a3540')
 for(let j=0;j<2;j++){
  for(let i=0;i<14;i++){
   let y=770+j*140,h=72+rnd()*53,x=1236+27*i
   r(x,y-h,25,h,['#df8243','#eb6245','#46a597','#f9c244','#478ca6','#ffdf8e'][(i+j)%6],3)
   r(x+3,y-h+8,19,5,'#fff7ccac');r(x+7,y-34,10,22,'#faedcbbc',2)
  }
  r(1219,770+j*140,402,15,'#c0743c')
 }
 r(1190,605,460,19,'#ffc267')
 for(let i=0;i<20;i++){
  g.save();g.translate(1428,533);g.rotate((rnd()-.5)*2.6)
  g.beginPath();g.ellipse(0,-64,20,48+rnd()*44,0,0,7);g.fillStyle=['#70b53b','#488857','#9eba37','#77cb4a'][i%4];g.fill();g.restore()
 }
 poly('#fc7533',1379,525,1478,525,1462,605,1394,605);r(1369,519,118,17,'#ffa044',6)
 for(const [x,y] of [[-72,752],[816,821],[1420,870]]){
  poly('#ffbf64',x,y,x+410,y,x+507,y+103,x-80,y+103)
  r(x-80,y+103,587,39,'#ac5233'); r(x-81,y+103,589,9,'#ffda91')
  for(let i=0;i<3;i++){r(x+124+i*10,y-22*i,173,22,['#9d3a27','#2c70a9','#d8513d'][i],3);r(x+129+10*i,y-22*i+5,166,12,'#ffebad')}
 }
 // Sombras oblicuas de las hojas de la ventana.
 poly('#ee712014',0,0,120,0,830,1100,0,1100)
 poly('#fffbe527',33,0,191,0,1360,1100,1058,1100)
 poly('#fffade27',251,0,386,0,1520,1100,1422,1100)
 let a=g.createRadialGradient(194,402,35,194,402,610)
 a.addColorStop(0,'#ffffd892');a.addColorStop(.44,'#fff27d30');a.addColorStop(1,'#ffc64800')
 r(0,0,1380,1100,a)
 // Banderines.
 g.beginPath();g.moveTo(6,18);g.quadraticCurveTo(341,273,749,-18);g.lineWidth=6;g.strokeStyle='#694232';g.stroke()
 for(let i=0;i<9;i++){
  const t=.09+i*.095,x=6+670*t+73*t*t,y=18+510*t-546*t*t
  g.save();g.translate(x,y);g.rotate(Math.atan2(510-1092*t,670+146*t))
  const c=['#f8653b','#ffcc2a','#389ca2','#ed5339'][i%4]
  poly(c,-25,0,24,0,0,63);l('#fff2a485',3,-23,2,21,2);g.restore()
 }
 return fondo
}
