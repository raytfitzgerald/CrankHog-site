/* pokeHog campaign plan: Jackson's pixel mockups, drawn by code. */
{
{
/* ================= pixel engine for the mockups ================= */
const W=320,H=180,NIGHT='#111d36';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hash=(x,y,s=0)=>{const n=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return n-Math.floor(n)};
const vn=(x,y,s=0)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,a=hash(xi,yi,s),b=hash(xi+1,yi,s),c=hash(xi,yi+1,s),d=hash(xi+1,yi+1,s),u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y,s=0)=>vn(x,y,s)*.55+vn(x*2.1,y*2.1,s+3)*.3+vn(x*4.3,y*4.3,s+7)*.15;
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function cv(w=W,h=H){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return [c,g]}
function paint(g,w,h,fn){const d=g.createImageData(w,h),a=d.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=fn(x,y);if(!c)continue;const i=(y*w+x)*4;a[i]=c[0];a[i+1]=c[1];a[i+2]=c[2];a[i+3]=255}g.putImageData(d,0,0)}
function ell(g,cx,cy,rx,ry,col){g.fillStyle=col;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry))));g.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}}
function poly(g,pts,col){g.fillStyle=col;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))g.lineTo(p[0],p[1]);g.closePath();g.fill()}
function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function atop(g,fn){g.save();g.globalCompositeOperation='source-atop';fn();g.restore()}
function dith(g,x0,y0,w,h,col,phase=0){g.fillStyle=col;for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(((x+y+phase)&1)===0)g.fillRect(x,y,1,1)}
/* crisp alpha, then a one-pixel Night outline round the sprite */
function outline(c,col=NIGHT){const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h),a=d.data,[r,gg,b]=rgb(col);
 for(let i=3;i<a.length;i+=4)a[i]=a[i]>110?255:0;
 const solid=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&a[(y*w+x)*4+3]===255,mark=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!solid(x,y)&&(solid(x-1,y)||solid(x+1,y)||solid(x,y-1)||solid(x,y+1)))mark.push((y*w+x)*4);
 for(const i of mark){a[i]=r;a[i+1]=gg;a[i+2]=b;a[i+3]=255}g.putImageData(d,0,0);return c}
function shadow(g,cx,cy,rx,ry,a=.28){ell(g,cx,cy,rx,ry,`rgba(17,29,54,${a})`)}
const font=(px)=>`${px}px "Press Start 2P", monospace`;
function txt(g,s,x,y,col,px=8,align='left'){g.font=font(px);g.textBaseline='top';g.textAlign=align;g.fillStyle=col;g.fillText(s,x,y)}
function txtO(g,s,x,y,col,o=NIGHT,px=8,align='left'){g.font=font(px);g.textBaseline='top';g.textAlign=align;g.fillStyle=o;for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[1,1]])g.fillText(s,x+dx,y+dy);g.fillStyle=col;g.fillText(s,x,y)}
/* a rounded pixel panel in the app's Night chrome */
function panel(g,x,y,w,h,fill='rgba(24,39,64,.94)',edge='#4c5d75',hi='rgba(119,195,255,.25)'){g.fillStyle=fill;g.fillRect(x+2,y,w-4,h);g.fillRect(x,y+2,w,h-4);g.fillRect(x+1,y+1,w-2,h-2);
 g.fillStyle=edge;g.fillRect(x+2,y,w-4,1);g.fillRect(x+2,y+h-1,w-4,1);g.fillRect(x,y+2,1,h-4);g.fillRect(x+w-1,y+2,1,h-4);g.fillRect(x+1,y+1,1,1);g.fillRect(x+w-2,y+1,1,1);g.fillRect(x+1,y+h-2,1,1);g.fillRect(x+w-2,y+h-2,1,1);
 g.fillStyle=hi;g.fillRect(x+2,y+1,w-4,1)}
function bar(g,x,y,w,h,f,a,b,back='#0b1427'){rect(g,x,y,w,h,back);const fw=Math.round((w-2)*f);const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(x+1,y+1,fw,h-2);rect(g,x+1,y+1,fw,1,'rgba(255,255,255,.45)');for(let i=x+1+Math.round((w-2)/10);i<x+w-1;i+=Math.round((w-2)/10))rect(g,i,y+1,1,h-2,'rgba(11,20,39,.35)')}

/* ================= the cast ================= */
function pig(o){const [c,g]=cv(26,32);const hide=o.hide,sh=o.shade;
 rect(g,8,24,4,5,o.pants);rect(g,14,24,4,5,o.pants);rect(g,7,28,5,2,'#2a2a3a');rect(g,14,28,5,2,'#2a2a3a');
 ell(g,13,21,8,5,o.shirt);ell(g,4,21,2,3,hide);ell(g,22,21,2,3,hide);
 if(o.apron){rect(g,9,18,9,8,'#f4f1e6');rect(g,9,18,9,1,'#d8cfb8')}
 if(o.vest){rect(g,6,17,4,8,'#26262e');rect(g,16,17,4,8,'#26262e');for(let i=0;i<5;i++)rect(g,12+(i&1),18+i,1,1,'#c9c9cf')}
 poly(g,[[4,8],[5,0],[11,5]],hide);poly(g,[[15,5],[21,0],[22,8]],hide);
 ell(g,13,12,9,8,hide);
 rect(g,6,3,2,3,sh);rect(g,19,3,2,3,sh);
 if(o.bun)ell(g,13,4,4,3,o.bun);
 if(o.cap){g.save();g.beginPath();g.rect(0,0,26,7);g.clip();ell(g,13,7,9,5,'#77c3ff');g.restore();rect(g,3,6,20,2,'#4790d8');rect(g,10,2,1,5,'#e0383b');rect(g,12,2,1,5,'#ffffff');rect(g,14,2,1,5,'#e0383b');rect(g,9,2,8,1,'rgba(255,255,255,.45)')}
 atop(g,()=>{ell(g,18,16,8,6,'rgba(60,20,50,.22)');ell(g,15,25,8,3,'rgba(17,29,54,.25)');ell(g,9,8,4,2,'rgba(255,255,255,.35)');rect(g,8,18,2,1,'rgba(255,255,255,.3)')});
 ell(g,13,15,4,2,sh);rect(g,11,15,1,1,'#5a2a3a');rect(g,15,15,1,1,'#5a2a3a');rect(g,11,14,5,1,'rgba(255,255,255,.3)');
 rect(g,8,10,2,3,NIGHT);rect(g,17,10,2,3,NIGHT);rect(g,8,10,1,1,'#fff');rect(g,17,10,1,1,'#fff');
 if(o.brow){rect(g,7,8,4,1,NIGHT);rect(g,16,8,4,1,NIGHT)}
 rect(g,5,13,2,1,'rgba(200,90,110,.45)');rect(g,20,13,2,1,'rgba(200,90,110,.45)');
 if(o.tusk){rect(g,9,16,1,2,'#f4f1e6');rect(g,17,16,1,2,'#f4f1e6')}
 return outline(c)}
const LOIN=pig({hide:'#e9a2ab',shade:'#c8818d',shirt:'#d7b24a',pants:'#3b4a6b',cap:true});
const MARJ=pig({hide:'#d9a06a',shade:'#b07a40',shirt:'#7a5aa8',pants:'#4a3a5a',apron:true,bun:'#7a4e2e'});
const BRAN=pig({hide:'#7d6455',shade:'#5a4034',shirt:'#4a4a52',pants:'#2a2a33',vest:true,brow:true,tusk:true});
function riderBack(){const [c,g]=cv(28,44);
 rect(g,12,26,4,17,'#22262e');rect(g,13,27,1,14,'#4a5060');
 rect(g,6,22,16,8,'#9a6a48');for(let i=8;i<22;i+=4)rect(g,i,22,1,8,'#7a5034');rect(g,6,22,16,1,'#c08a5a');
 ell(g,10,21,2,2,'#9c8b74');ell(g,17,21,2,2,'#9c8b74');
 rect(g,2,9,24,2,'#3a3448');rect(g,12,2,4,8,'#22262e');
 ell(g,14,16,7,6,'#d7b24a');rect(g,4,10,3,6,'#e9a2ab');rect(g,21,10,3,6,'#e9a2ab');
 ell(g,14,8,7,6,'#e9a2ab');poly(g,[[6,6],[7,0],[11,4]],'#e9a2ab');poly(g,[[17,4],[21,0],[22,6]],'#e9a2ab');
 g.save();g.beginPath();g.rect(0,0,28,9);g.clip();ell(g,14,8,8,6,'#77c3ff');g.restore();rect(g,13,3,1,6,'#e0383b');rect(g,15,3,1,6,'#fff');
 atop(g,()=>{ell(g,19,17,6,6,'rgba(17,29,54,.22)');ell(g,10,6,3,2,'rgba(255,255,255,.35)')});
 return outline(c)}
const RIDER=riderBack();
function boar(){const [c,g]=cv(92,62);const B='#6b4a33';
 rect(g,62,40,7,16,'#4a3324');rect(g,28,40,7,16,'#4a3324');
 rect(g,80,22,3,2,'#5a3e2a');rect(g,82,19,2,4,'#5a3e2a');
 ell(g,52,30,29,16,B);ell(g,22,32,14,12,B);ell(g,9,36,8,6,'#8a6650');
 rect(g,70,40,7,17,'#5a3e2a');rect(g,36,40,7,17,'#5a3e2a');
 for(let x=20;x<76;x+=4){const t=(x-52)/29,top=30-16*Math.sqrt(Math.max(0,1-t*t));poly(g,[[x,top+3],[x+2,top-6-(x%8===0?3:0)],[x+5,top+3]],'#2e2018')}
 poly(g,[[17,22],[22,10],[29,21]],'#5a3e2a');poly(g,[[20,20],[22,14],[26,20]],'#8a6650');
 atop(g,()=>{ell(g,56,40,32,10,'#4e3424');dith(g,24,34,60,3,'#4e3424');ell(g,44,19,18,4,'#8f6a4c');ell(g,17,26,7,3,'#8f6a4c');ell(g,26,42,10,4,'#4e3424');
  rect(g,62,54,7,3,'#1e140e');rect(g,28,54,7,3,'#1e140e');rect(g,70,55,7,3,'#1e140e');rect(g,36,55,7,3,'#1e140e');
  for(let i=0;i<5;i++)rect(g,46+i,23+i,1,1,'#a3806a')});
 rect(g,14,29,4,3,'#f4f1e6');rect(g,15,30,2,2,NIGHT);rect(g,15,30,1,1,'#e0383b');rect(g,12,27,7,1,NIGHT);rect(g,13,26,3,1,NIGHT);
 rect(g,2,34,1,2,'#2e2018');rect(g,2,38,1,2,'#2e2018');
 rect(g,7,41,2,1,'#f4f1e6');rect(g,5,40,2,1,'#f4f1e6');rect(g,4,38,1,2,'#f4f1e6');rect(g,4,37,1,1,'#d8cfb8');
 return outline(c)}
const BOAR=boar();
function mouse(){const [c,g]=cv(58,44);
 g.strokeStyle='#8a7a64';g.lineWidth=2;g.beginPath();g.moveTo(12,32);g.bezierCurveTo(-2,34,0,18,8,20);g.stroke();
 ell(g,26,28,17,12,'#9c8b74');ell(g,41,22,11,10,'#9c8b74');ell(g,46,11,5,5,'#8a7a64');ell(g,36,10,7,7,'#9c8b74');ell(g,36,10,4,4,'#c9a98a');
 ell(g,51,24,5,4,'#b39f86');ell(g,20,39,4,2,'#c9a98a');ell(g,32,39,4,2,'#c9a98a');
 atop(g,()=>{ell(g,28,36,20,6,'#7a6b58');ell(g,30,17,10,3,'#bba98f');ell(g,32,32,9,4,'#c4b49b');dith(g,12,30,30,2,'#7a6b58');ell(g,44,15,5,2,'#bba98f')});
 rect(g,54,22,3,3,'#3a2a22');rect(g,54,22,1,1,'#7a6a62');rect(g,44,18,3,4,NIGHT);rect(g,45,18,1,1,'#fff');
 return outline(c)}
const MOUSE=mouse();
function pigeon(f){const [c,g]=cv(24,20);
 ell(g,11,11,7,5,'#8e9bb0');ell(g,17,7,4,4,'#8e9bb0');rect(g,20,7,3,2,'#c9a06a');
 if(f)poly(g,[[6,10],[10,1],[14,9]],'#a9b4c6');else poly(g,[[5,11],[11,16],[15,11]],'#a9b4c6');
 poly(g,[[3,12],[0,10],[0,14]],'#6e7a8e');
 atop(g,()=>{ell(g,16,10,3,2,'#5a9a7a');rect(g,15,9,2,1,'#8c69c5');ell(g,12,14,6,2,'#6e7a8e')});
 rect(g,17,6,1,1,'#e8862c');return outline(c)}
const PIP=[pigeon(0),pigeon(1)];
function tree(s=0){const [c,g]=cv(40,50);
 rect(g,17,32,7,15,'#6e4a2c');rect(g,21,32,3,15,'#4e3320');rect(g,15,45,11,2,'#6e4a2c');
 ell(g,20,20,16,14,'#3f8f3a');ell(g,11,25,9,8,'#3f8f3a');ell(g,29,25,9,8,'#3f8f3a');ell(g,20,11,11,9,'#3f8f3a');
 atop(g,()=>{ell(g,27,28,16,10,'#2a6430');ell(g,13,11,9,6,'#5aa646');ell(g,11,9,5,3,'#86c95c');
  for(let i=0;i<60;i++){const x=hash(i,s,1)*40|0,y=hash(i,s,2)*36|0;rect(g,x,y,1,1,hash(i,s,3)<.5?'#2a6430':'#5aa646')}});
 return outline(c,'#16301f')}
const TREES=[tree(0),tree(1),tree(2)];
function bush(s){const [c,g]=cv(20,14);ell(g,10,8,9,5,'#3f8f3a');ell(g,6,6,5,4,'#3f8f3a');ell(g,14,6,5,4,'#3f8f3a');
 atop(g,()=>{ell(g,13,11,9,3,'#2a6430');rect(g,5,4,3,1,'#86c95c');if(s){rect(g,7,7,1,1,'#e0383b');rect(g,13,6,1,1,'#e0383b');rect(g,10,9,1,1,'#e0383b')}});return outline(c,'#16301f')}

/* ================= Lowfield, off the bike ================= */
const RIVER=y=>150+2*Math.sin(y/11)+Math.sin(y/4);
function groundLowfield(){const [c,g]=cv();
 const grass=[rgb('#5aa646'),rgb('#64b04c'),rgb('#6cbf4a'),rgb('#4c9a3c'),rgb('#7cc95a')],dirt=[rgb('#b88a58'),rgb('#a47647'),rgb('#caa070'),rgb('#8f6a40')];
 const water=[rgb('#2f6fb8'),rgb('#3f86cf'),rgb('#6fb0e6'),rgb('#dcc48e')],soil=[rgb('#7a4e2c'),rgb('#5e3a20'),rgb('#8a5a34')];
 const onPath=(x,y)=>{const j=(hash(x,y,9)-.5)*2;return (y>62+j&&y<80+j&&x>26&&x<292)||(x>148+j+Math.sin(y/9)*2&&x<170+j+Math.sin(y/9)*2&&y>70&&y<160)};
 paint(g,W,H,(x,y)=>{const ry=RIVER(x);
  if(y>ry){const d=y-ry;if(d<1.5)return water[3];if(d<3)return water[2];const n=fbm(x/12,y/5,4);return n>.62?water[2]:n>.45?water[1]:water[0]}
  if(y>ry-2)return water[3];
  if(x>22&&x<122&&y>92&&y<140){const r=(y-92)%9;return r<3?soil[1]:hash(x,y,5)<.12?soil[2]:soil[0]}
  if(onPath(x,y)){const edge=!onPath(x-1,y)||!onPath(x+1,y)||!onPath(x,y-1)||!onPath(x,y+1);if(edge)return dirt[3];const h=hash(x,y,3);return h<.1?dirt[1]:h>.93?dirt[2]:dirt[0]}
  const n=fbm(x/24,y/24,1),h=hash(x,y,2);let base=n>.55?grass[2]:n>.42?grass[1]:grass[0];
  if(h<.05)return grass[3];if(h>.965)return grass[4];
  if(hash(Math.floor(x/3),Math.floor(y/3),8)>.985){const k=hash(x,y,11);return k<.33?rgb('#f2d24b'):k<.66?rgb('#ffffff'):rgb('#9a7be0')}
  return base});
 // bean rows
 for(let r=0;r<5;r++){const y=96+r*9;for(let x=26;x<118;x+=6){rect(g,x+2,y-3,1,6,'#8a6a48');ell(g,x+2,y-1,2,2,'#3f8f3a');rect(g,x+1,y-2,1,1,'#86c95c');if(hash(x,r,4)>.6)rect(g,x+3,y,1,2,'#9ad66a')}}
 // fence round the beans
 for(let x=22;x<124;x+=8){rect(g,x,86,2,7,'#6e4a2c');rect(g,x,86,2,1,'#9a6a48')}rect(g,22,88,102,1,'#8a5a34');rect(g,22,91,102,1,'#8a5a34');
 // the farmhouse
 shadow(g,74,66,46,5,.3);
 rect(g,30,30,82,34,'#e8dcc0');for(let y=34;y<64;y+=5)for(let x=30+((y/5)&1)*5;x<112;x+=10)rect(g,x,y,1,4,'#d4c6a6');rect(g,30,30,82,1,'#c9b894');
 rect(g,30,30,3,34,'#6e4a2c');rect(g,109,30,3,34,'#6e4a2c');rect(g,30,44,82,2,'#6e4a2c');
 for(let y=6;y<31;y++){const inset=Math.max(0,6-(y-6));const col=(y%4===0)?'#8f3424':(y%4===1?'#c0503a':'#b5452f');rect(g,26+inset,y,90-inset*2,1,col)}
 for(let y=8;y<30;y+=4)for(let x=28;x<116;x+=6)rect(g,x+((y/4)&1)*3,y,1,3,'#9c3a27');rect(g,26,30,90,2,'#6e2a1c');rect(g,32,6,78,1,'#d86a50');
 rect(g,92,0,8,12,'#8a8a90');rect(g,91,0,10,2,'#5a5a64');rect(g,92,3,2,8,'#a8a8b0');
 for(const wx of [40,92]){rect(g,wx,48,12,10,'#6e4a2c');const gr=g.createLinearGradient(0,49,0,57);gr.addColorStop(0,'#cfe9ff');gr.addColorStop(1,'#6fa8dc');g.fillStyle=gr;g.fillRect(wx+1,49,10,8);rect(g,wx+6,49,1,8,'#6e4a2c');rect(g,wx+2,50,2,1,'#fff');rect(g,wx-1,58,14,3,'#8a5a34');for(let i=0;i<6;i++)rect(g,wx+i*2,57,1,1,i&1?'#f2d24b':'#e0383b')}
 rect(g,66,46,12,18,'#5a3a22');rect(g,67,47,10,17,'#7a5034');rect(g,71,47,1,17,'#5a3a22');rect(g,75,55,1,1,'#f2c23a');ell(g,72,46,6,2,'#5a3a22');
 // the barn
 shadow(g,244,68,54,5,.3);
 rect(g,192,26,102,40,'#a8382c');for(let x=194;x<294;x+=4)rect(g,x,26,1,40,'#8a2c22');rect(g,192,26,102,2,'#f4f0e2');rect(g,192,26,2,40,'#f4f0e2');rect(g,292,26,2,40,'#f4f0e2');
 for(let y=4;y<27;y++){const inset=Math.max(0,8-(y-4));rect(g,188+inset,y,110-inset*2,1,y%3===0?'#4a4048':'#6a5a60')}rect(g,188,26,110,2,'#3a3038');
 rect(g,226,38,34,28,'#f4f0e2');rect(g,228,40,30,26,'#7a2a20');g.strokeStyle='#f4f0e2';g.lineWidth=2;g.beginPath();g.moveTo(229,41);g.lineTo(257,65);g.moveTo(257,41);g.lineTo(229,65);g.stroke();rect(g,242,40,2,26,'#f4f0e2');
 rect(g,200,34,10,8,'#f4f0e2');rect(g,201,35,8,6,'#3a2018');rect(g,276,34,10,8,'#f4f0e2');rect(g,277,35,8,6,'#3a2018');
 ell(g,282,74,8,5,'#d7b24a');rect(g,276,72,12,1,'#b8902a');rect(g,276,75,12,1,'#b8902a');ell(g,300,76,6,4,'#d7b24a');rect(g,295,74,10,1,'#b8902a');
 // the loft at the bridge
 shadow(g,280,138,14,3,.3);rect(g,278,112,4,26,'#6e4a2c');rect(g,268,98,24,16,'#e8d3a8');poly(g,[[264,99],[280,86],[296,99]],'#33689f');rect(g,264,98,32,2,'#244d78');
 for(const hx of [272,279,286]){rect(g,hx,104,4,4,'#3a2a22');rect(g,hx-1,108,6,1,'#8a6a48')}
 // the bridge
 shadow(g,160,166,18,4,.25);rect(g,148,146,24,34,'#8a5a34');for(let y=146;y<180;y+=4)rect(g,148,y,24,1,'#6a4226');rect(g,146,144,3,36,'#6a4226');rect(g,171,144,3,36,'#6a4226');for(let y=146;y<180;y+=10){rect(g,145,y,5,3,'#5a3820');rect(g,170,y,5,3,'#5a3820')}
 // trees and bushes
 const tp=[[-10,-14,0],[112,-18,1],[136,-12,2],[300,-16,0],[-12,30,1],[-14,70,2],[296,50,1],[300,92,0],[124,92,2],[190,96,1],[-10,118,0]];
 tp.sort((a,b)=>a[1]-b[1]).forEach(([x,y,k])=>{shadow(g,x+22,y+47,14,3);g.drawImage(TREES[k],x,y)});
 for(const [x,y,k] of [[178,84,1],[200,120,0],[226,118,1],[124,74,0],[248,96,1]])g.drawImage(bush(k),x,y);
 // tall grass where wild pets wait
 for(let y=104;y<142;y+=5)for(let x=214;x<262;x+=4){if(hash(x,y,12)>.2){rect(g,x,y,1,4,'#2a6430');rect(g,x+1,y-1,1,5,'#3f8f3a');rect(g,x+2,y+1,1,3,'#86c95c')}}
 // morning light
 g.save();g.globalCompositeOperation='soft-light';const lg=g.createRadialGradient(40,0,10,40,0,300);lg.addColorStop(0,'rgba(255,230,170,.9)');lg.addColorStop(1,'rgba(40,60,120,.5)');g.fillStyle=lg;g.fillRect(0,0,W,H);g.restore();
 return c}
function dialog(g,t){const y=134;panel(g,6,y,308,42,'rgba(248,246,236,.97)','#111d36','rgba(255,255,255,.9)');
 rect(g,10,y+5,32,32,'#d9c7a0');rect(g,11,y+6,30,30,'#efe3c8');g.save();g.beginPath();g.rect(11,y+6,30,30);g.clip();g.drawImage(MARJ,0,0,26,22,10,y+6,34,29);g.restore();
 panel(g,48,y-7,62,12,'#7a5aa8','#111d36','rgba(255,255,255,.3)');txt(g,'Marjoram',53,y-4,'#fff',6);
 txt(g,'Up. Now. The beans won\u2019t',50,y+11,NIGHT,7);txt(g,'pick themselves, Loin.',50,y+23,NIGHT,7);
 if(Math.floor(t*2)%2===0)poly(g,[[300,y+31],[308,y+31],[304,y+36]],NIGHT)}
const TOWN={bg:null,draw(g,t){if(!this.bg)this.bg=groundLowfield();g.drawImage(this.bg,0,0);
 for(let i=0;i<14;i++){const x=(i*29+t*9)%W,y=RIVER(x)+6+(i*7)%22;rect(g,x|0,y|0,4+(i%3),1,'rgba(220,240,255,.8)')}
 for(let i=0;i<4;i++){const p=((t*.35+i/4)%1),x=96+Math.sin(p*6+i)*4+p*10,y=2-p*20;ell(g,x,y,2+p*4,2+p*3,`rgba(240,240,245,${.7-p*.6})`)}
 shadow(g,150,108,8,2);shadow(g,170,120,8,2);
 g.drawImage(MARJ,137,82+(Math.floor(t*2)%2));g.drawImage(LOIN,157,94+(Math.floor(t*2+1)%2));
 const a=t*1.3,px=280+Math.cos(a)*34,py=86+Math.sin(a)*12;g.drawImage(PIP[Math.floor(t*6)%2],px|0,py|0);
 for(let i=0;i<5;i++){const s=Math.sin(t*3+i)*1.2;rect(g,224+i*7+s|0,102,1,3,'#86c95c')}
 panel(g,6,6,92,14);txt(g,'Lowfield',12,9,'#eff4fa',7);rect(g,82,10,10,6,'#fdc357');txt(g,'1',85,10,NIGHT,6);
 dialog(g,t)}};

/* ================= the Bramblecross road, on the bike ================= */
function groundRoute(){const [c,g]=cv();
 const roadX=y=>160+Math.sin(y/26)*14;
 paint(g,W,H,(x,y)=>{const rx=roadX(y),d=Math.abs(x-rx);
  if(y>26&&y<52){const b=Math.abs(x-160);if(b<26&&y>28&&y<50)return null;const n=fbm(x/10,y/4,6);return y<29||y>49?rgb('#dcc48e'):n>.6?rgb('#6fb0e6'):n>.45?rgb('#3f86cf'):rgb('#2f6fb8')}
  if(d<17){const h=hash(x,y,3);if(d>15.5)return rgb('#8f6a40');if(Math.abs(x-rx)<1&&(y%12)<6)return rgb('#e9d8b0');return h<.12?rgb('#a47647'):h>.95?rgb('#caa070'):rgb('#b88a58')}
  if(d<44){const n=hash(x,y,4);return n<.2?rgb('#2a6430'):n<.55?rgb('#3f8f3a'):n<.9?rgb('#4c9a3c'):rgb('#86c95c')}
  const field=x<rx?((y+((x/6)|0))%10<5):((x+y)%14<7);const n=fbm(x/30,y/30,2);
  if(field)return n>.5?rgb('#c9b25a'):rgb('#b8a04a');return n>.5?rgb('#6cbf4a'):rgb('#5aa646')});
 // hedge tops: a lit edge and a dark foot so they stand up
 for(let y=52;y<H;y++){const rx=roadX(y);rect(g,rx-44|0,y,2,1,'#86c95c');rect(g,rx+42|0,y,2,1,'#86c95c');rect(g,rx-19|0,y,2,1,'#1e4a26');rect(g,rx+17|0,y,2,1,'#1e4a26')}
 for(let y=0;y<26;y++){const rx=roadX(y);for(let x=0;x<W;x++){const d=Math.abs(x-rx);if(d>16&&d<44&&hash(x,y,4)<.6)rect(g,x,y,1,1,hash(x,y,5)<.4?'#2a6430':'#3f8f3a')}}
 // the stone bridge
 shadow(g,160,54,30,3,.35);rect(g,132,26,56,26,'#9a9488');for(let y=28;y<52;y+=4)for(let x=132+((y/4)&1)*4;x<188;x+=8)rect(g,x,y,7,3,'#aaa498');rect(g,132,26,56,2,'#c9c2b4');rect(g,128,24,4,30,'#76705f');rect(g,188,24,4,30,'#76705f');rect(g,128,24,4,2,'#c9c2b4');rect(g,188,24,4,2,'#c9c2b4');
 // toll post and sign
 rect(g,196,52,3,16,'#6e4a2c');rect(g,186,52,24,9,'#e8d3a8');rect(g,186,52,24,1,'#fff');txt(g,'TOLL',190,54,'#8f3424',5);
 [[ -8,60,0],[ -4,118,1],[288,62,2],[292,126,0],[30,-20,1],[262,-22,2]].forEach(([x,y,k])=>{shadow(g,x+22,y+47,14,3);g.drawImage(TREES[k],x,y)});
 g.save();g.globalCompositeOperation='soft-light';const lg=g.createLinearGradient(0,0,0,H);lg.addColorStop(0,'rgba(255,190,120,.8)');lg.addColorStop(1,'rgba(60,60,140,.55)');g.fillStyle=lg;g.fillRect(0,0,W,H);g.restore();
 return c}
const ROUTE={bg:null,draw(g,t){if(!this.bg)this.bg=groundRoute();g.drawImage(this.bg,0,0);
 for(let i=0;i<10;i++){const y=((i*19+t*60)%150)+30;const rx=160+Math.sin(y/26)*14;rect(g,rx-14|0,y|0,1,6,'rgba(255,255,255,.35)');rect(g,rx+13|0,y|0,1,6,'rgba(255,255,255,.35)')}
 shadow(g,152,46,8,2);shadow(g,175,50,18,3);g.drawImage(BRAN,139,18);g.drawImage(BOAR,160,10,46,31);
 const bob=Math.sin(t*5)*1.5;panel(g,143,-1+bob|0,16,15,'#f8f6ec','#111d36');rect(g,150,2+bob|0,2,6,'#be222a');rect(g,150,10+bob|0,2,2,'#be222a');
 const rx=160+Math.sin(150/26)*14;shadow(g,rx,170,9,3);g.drawImage(RIDER,(rx-14)|0,128+(Math.floor(t*8)%2));
 const rust=Math.sin(t*9)*1;for(let i=0;i<6;i++)rect(g,96+i*3+rust|0,104-((i*3)%5),1,3,'#86c95c');if(Math.floor(t*1.5)%3!==0){rect(g,101,107,2,1,'#fdc357');rect(g,105,107,2,1,'#fdc357')}
 g.fillStyle='rgba(17,29,54,.88)';g.fillRect(0,0,W,16);rect(g,0,16,W,1,'#4c5d75');txt(g,'Bramblecross road',6,5,'#eff4fa',6);
 bar(g,150,6,70,5,.54,'#9ad0ff','#4790d8');txt(g,'18:40',226,5,'#fdc357',6);txt(g,'214 W',272,5,'#77c3ff',6);
 panel(g,6,150,214,24,'rgba(248,246,236,.97)','#111d36','rgba(255,255,255,.9)');txt(g,'Brannock steps off the bridge.',12,155,NIGHT,6);txt(g,'Your fight starts in 0:15',12,165,'#be222a',6);
 panel(g,226,150,88,24);txt(g,'Ch 5',232,155,'#9aadc4',5);txt(g,'The bridge',232,164,'#fdc357',5)}};

/* ================= the fight ================= */
function battleBg(){const [c,g]=cv();
 const sky=['#5b8fe0','#6fa0e8','#86b2ef','#a3c6f4','#c4dbf8'];for(let i=0;i<5;i++){rect(g,0,i*14,W,14,sky[i]);if(i<4)dith(g,0,i*14+12,W,2,sky[i+1])}
 const sun=g.createRadialGradient(262,22,2,262,22,40);sun.addColorStop(0,'rgba(255,248,210,1)');sun.addColorStop(.25,'rgba(255,240,190,.7)');sun.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=sun;g.fillRect(200,0,120,70);
 for(let x=0;x<W;x++){const top=Math.round(36+Math.sin(x/29)*9+Math.sin(x/13)*4-Math.abs(Math.sin(x/41))*12);
  rect(g,x,top,1,70-top,'#8193bd');if(top<30)rect(g,x,top,1,Math.max(1,(30-top)/1.5|0)+1,'#f4f8fc');if((x/29|0)%2)rect(g,x,top+6,1,64-top,'#6a7ca8')}
 for(let x=0;x<W;x++){const top=Math.round(58+Math.sin(x/19+1)*5+Math.sin(x/7)*1.5);rect(g,x,top,1,80-top,'#43776a');rect(g,x,top,1,1,'#5f9a80')}
 for(let x=0;x<W;x+=7)if(hash(x,1,3)>.4){ell(g,x,60+Math.sin(x/19+1)*5|0,4,5,'#2f5a52')}
 // Bramblecross on the far bank
 for(let i=0;i<9;i++){const x=150+i*17,h=10+(hash(i,2,1)*8|0);rect(g,x,72-h,13,h,'#d8c8a8');poly(g,[[x-1,72-h],[x+6,64-h],[x+14,72-h]],i%2?'#8f3424':'#6a5a60');rect(g,x+4,74-h+4,3,3,'#3a2a22')}
 rect(g,0,72,W,8,'#5aa646');
 for(let y=80;y<92;y++)for(let x=0;x<W;x++){const n=fbm(x/14,y/3,5);rect(g,x,y,1,1,y<81?'#dcc48e':n>.6?'#a9d4f5':n>.45?'#5b9ad8':'#3f7fc6')}
 // stone arches
 rect(g,138,74,120,8,'#9a9488');for(let i=0;i<4;i++){ell(g,153+i*30,90,11,8,'#2f5f99');rect(g,142+i*30,82,22,1,'#76705f')}rect(g,138,74,120,1,'#c9c2b4');
 for(let y=92;y<H;y++)for(let x=0;x<W;x++){const n=fbm(x/26,y/12,8),h=hash(x,y,9);rect(g,x,y,1,1,h<.05?'#3f8040':h>.97?'#8ccb5a':n>.55?'#6cbf4a':n>.4?'#62b048':'#58a542')}
 const plat=(cx,cy,rx,ry)=>{ell(g,cx,cy+3,rx,ry,'#8a6a40');ell(g,cx,cy,rx,ry,'#b9a258');ell(g,cx,cy-1,rx-3,ry-2,'#cdb66a');dith(g,cx-rx+4,cy+ry-3,rx*2-8,2,'#8a6a40');for(let i=0;i<14;i++){const a=i/14*Math.PI*2,x=cx+Math.cos(a)*(rx-2),y=cy+Math.sin(a)*(ry-1);rect(g,x|0,y-2|0,1,3,'#4c9a3c');rect(g,x+1|0,y-3|0,1,3,'#6cbf4a')}};
 plat(236,92,52,10);plat(84,138,62,12);
 g.save();g.globalCompositeOperation='soft-light';const lg=g.createRadialGradient(262,22,10,262,22,330);lg.addColorStop(0,'rgba(255,236,190,.8)');lg.addColorStop(1,'rgba(50,70,140,.45)');g.fillStyle=lg;g.fillRect(0,0,W,H);g.restore();
 return c}
function chip(g,x,y,label,col){g.font=font(5);const w=g.measureText(label).width+6;panel(g,x,y,w,9,col,'rgba(17,29,54,.6)','rgba(255,255,255,.3)');txt(g,label,x+3,y+2,'#fff',5);return w}
const BATTLE={bg:null,draw(g,t){if(!this.bg)this.bg=battleBg();g.drawImage(this.bg,0,0);
 for(let i=0;i<4;i++){const x=((i*97+t*4)%(W+60))-40,y=8+i*9;for(const [dx,dy,r] of [[0,0,7],[8,-3,8],[17,0,6],[9,2,7]])ell(g,x+dx,y+dy,r,r*.55|0,'rgba(255,255,255,.85)');ell(g,x+9,y+4,14,2,'rgba(200,220,245,.8)')}
 const b=Math.floor(t*2)%2;shadow(g,236,94,34,5,.3);g.drawImage(BOAR,190,34+b);
 // Whirl: wind wrapping the foe
 {const cx=236,cy=66;for(let k=0;k<3;k++)for(let i=0;i<26;i++){const a=t*4+i*.24+k*2.1,r=24+k*7-i*.3,x=cx+Math.cos(a)*r*1.4,y=cy+Math.sin(a)*r*.45-i*.4+k*4;rect(g,x|0,y|0,2,1,`rgba(220,255,240,${(1-i/26)*.9})`)}
  for(let i=0;i<6;i++){const a=t*5+i,x=cx+Math.cos(a)*40,y=cy-6+Math.sin(a)*12;rect(g,x|0,y|0,2,2,i%2?'#86c95c':'#5aa646')}}
 shadow(g,84,141,26,5,.3);g.drawImage(MOUSE,56,104+(1-b));
 // foe card
 panel(g,8,8,132,34);txt(g,'Razorback',14,13,'#eff4fa',7);txt(g,'Lv 14',108,13,'#fdc357',6);chip(g,14,23,'Climb','#cf8020');txt(g,'Brannock',52,25,'#9aadc4',5);bar(g,14,33,120,6,.62,'#8af0a8','#37b858');
 // your card
 panel(g,178,112,134,40);txt(g,'Field mouse',184,117,'#eff4fa',7);txt(g,'Lv 9',282,117,'#fdc357',6);chip(g,184,127,'Spin','#2f9e71');txt(g,'Legs 44/52',218,129,'#bdccde',5);
 bar(g,184,137,122,6,.85,'#8af0a8','#37b858');for(let i=0;i<10;i++){const on=i<5;ell(g,188+i*8,148,2,2,on?'#f2c23a':'#32425a');if(on)rect(g,187+i*8,147,1,1,'#fff3b8')}
 // the ask
 g.fillStyle='rgba(11,20,39,.95)';g.fillRect(0,156,W,24);rect(g,0,156,W,1,'#77c3ff');
 txt(g,'Whirl',6,161,'#eff4fa',8);txt(g,'105+ rpm',6,172,'#9aadc4',5);
 const gx=74,gw=180,gy=161,min=120,max=260,X=v=>gx+Math.round((v-min)/(max-min)*gw);rect(g,gx,gy,gw,9,'#1f2f49');
 const bg=g.createLinearGradient(X(176),0,X(212),0);bg.addColorStop(0,'#2f9e71');bg.addColorStop(.5,'#6add88');bg.addColorStop(1,'#2f9e71');g.fillStyle=bg;g.fillRect(X(176),gy,X(212)-X(176),9);
 for(let v=140;v<=260;v+=20)rect(g,X(v),gy+9,1,2,'#4c5d75');const pw=198+Math.sin(t*3)*3+Math.sin(t*7.3)*1.5;ell(g,X(pw),gy+4,3,6,'rgba(255,255,255,.25)');rect(g,X(pw)-1,gy-2,3,13,'#ffffff');
 txt(g,'176',X(176)-6,gy+11,'#9aadc4',5);txt(g,'212 W',X(212)-4,gy+11,'#9aadc4',5);txt(g,Math.round(pw)+' W',X(pw),gy-1,NIGHT,5,'center');
 panel(g,262,159,52,18,'#182740','#6add88');txt(g,'0:22',288,162,'#fdc357',7,'center');txt(g,'108 rpm',288,171,'#6add88',5,'center');
 txtO(g,'Clean 1.06',236,104-((t*8)%10),'#6add88',NIGHT,6,'center')}};

/* ================= the valley ================= */
const REG=[
 ['Kerrow Keep',50,12,'The Hogfather','Everything at once','All four',true],
 ['The Spine',73,20,'Whoever pays the guides','Very long climbing days','Climb',false],
 ['Halden',30,31,'Warden-General Merrow','Group rides, formation','Diesel',true],
 ['Bridgewater',60,42,'Baron Lucan Vey','Intervals: every bridge an effort','Spin',true],
 ['The Pan',83,52,'The Dacre twins','Sprints, short and brutal','Sprint',true],
 ['Gloamwood',25,55,'Sable','Steady endurance, lights on','Diesel',true],
 ['The Sawtooth',70,64,'Mother Agathe','Threshold climbs, low cadence','Climb',true],
 ['Bramblecross',42,71,'Tobin Fell','Tempo between hedges','Climb and Diesel',false],
 ['Lowfield',54,82,'Nobody','Short flat rides, the basics','Any',false],
 ['The Reach',22,88,'Nobody','Long, lonely Zone 2','Diesel',false]];
function valley(){const [c,g]=cv();
 const elev=(x,y)=>{const n=fbm(x/38,y/38,3);return (1-y/H)*1.15+n*.55-.2};
 const river=y=>164+Math.sin(y/23)*18+Math.sin(y/7)*3;
 paint(g,W,H,(x,y)=>{const coast=150+Math.sin(x/17)*4+Math.sin(x/5)*1.5;
  if(y>coast){const n=fbm(x/8,y/3,2);return y-coast<2?rgb('#e9d3a8'):n>.62?rgb('#6fb0e6'):n>.5?rgb('#3f86cf'):rgb('#2f6fb8')}
  const rx=river(y);if(Math.abs(x-rx)<1.6+(y/H)*1.6)return rgb('#3f86cf');
  if((x-264)**2/700+(y-92)**2/160<1)return hash(x,y,4)<.1?rgb('#d8c088'):rgb('#efe0b8');
  if((x-70)**2/1200+(y-140)**2/90<1)return hash(x,y,5)<.3?rgb('#5f8a5a'):rgb('#7a9a6a');
  const e=elev(x,y),ex=elev(x+1,y-1),shade=e-ex;let col;
  if(e>1.02)col='#f4f8fc';else if(e>.86)col='#9a9aa8';else if(e>.7)col='#6e7a6a';else if(e>.52)col='#4f8a4a';else col=e>.36?'#5fa64a':'#6cbf4a';
  let [r,gg,b]=rgb(col);const k=shade>.006?1.15:shade<-.006?.8:1;
  if(fbm(x/14,y/14,9)>.62&&e<.7&&e>.3){[r,gg,b]=rgb('#2f6a3a');if(hash(x,y,1)<.2)[r,gg,b]=rgb('#24552e')}
  return [Math.min(255,r*k),Math.min(255,gg*k),Math.min(255,b*k)]});
 for(let i=0;i<90;i++){const x=40+hash(i,0,3)*90,y=72+hash(i,0,4)*36;ell(g,x,y,3,2,'#24552e');rect(g,x-1|0,y-2|0,2,1,'#3f8f3a')}
 return c}
const MAP={bg:null,draw(g,t){if(!this.bg)this.bg=valley();g.drawImage(this.bg,0,0);
 g.strokeStyle='#f2c23a';g.lineWidth=2;g.setLineDash([4,3]);g.lineDashOffset=-t*8;g.beginPath();g.ellipse(160,96,138,70,0,0,Math.PI*2);g.stroke();g.setLineDash([]);
 for(let i=0;i<10;i++){const x=(i*43+t*5)%W,y=158+(i*5)%18;rect(g,x|0,y,4,1,'rgba(255,255,255,.7)')}
 REG.forEach(r=>{const x=r[1]*3.2|0,y=r[2]*1.8|0;shadow(g,x,y+3,4,1,.4);ell(g,x,y-3,4,4,NIGHT);ell(g,x,y-3,3,3,r[6]?'#f2c23a':'#eff4fa');rect(g,x,y,1,3,NIGHT);rect(g,x-1,y-5,1,1,'#fff')})}};

/* ================= pokeHog title screen ================= */
function titleBg(){const [c,g]=cv();
 const sk=['#2e2a6a','#4a3486','#7a3f8a','#b5527a','#e07a6a','#f0a070'];for(let i=0;i<6;i++){rect(g,0,i*15,W,15,sk[i]);if(i<5)dith(g,0,i*15+13,W,2,sk[i+1])}
 const sun=g.createRadialGradient(160,98,4,160,98,70);sun.addColorStop(0,'rgba(255,230,160,1)');sun.addColorStop(.3,'rgba(255,200,120,.6)');sun.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=sun;g.fillRect(60,30,200,100);ell(g,160,96,16,16,'#ffd47a');
 for(let x=0;x<W;x++){const top=Math.round(66+Math.sin(x/21)*10+Math.sin(x/9)*4-Math.abs(Math.sin(x/47))*16);rect(g,x,top,1,H-top,'#5a3c78');if(top<56)rect(g,x,top,1,2,'#f0c8d8')}
 for(let x=0;x<W;x++){const top=Math.round(100+Math.sin(x/31+2)*8+Math.sin(x/12)*3);rect(g,x,top,1,H-top,'#3a2850')}
 for(let x=0;x<W;x++){const top=Math.round(130-Math.max(0,40-Math.abs(x-230))*.5+Math.sin(x/9)*1.5);rect(g,x,top,1,H-top,'#1e1838')}
 for(let i=0;i<40;i++)rect(g,hash(i,1,1)*W|0,hash(i,2,1)*40|0,1,1,'#fff6dc');
 return c}
const TITLE={bg:null,draw(g,t){if(!this.bg)this.bg=titleBg();g.drawImage(this.bg,0,0);
 for(let i=0;i<12;i++)if(Math.sin(t*2+i*1.7)>.6)rect(g,hash(i,3,1)*W|0,hash(i,4,1)*36|0,1,1,'#ffffff');
 // Loin on the ridge, in silhouette, looking up the valley
 const sx=222,sy=104;g.save();g.filter='brightness(0.12)';g.drawImage(RIDER,sx,sy);g.restore();
 const a=t*.8;g.drawImage(PIP[Math.floor(t*6)%2],(250+Math.cos(a)*30)|0,(70+Math.sin(a)*8)|0);
 txtO(g,'pokeHog',160,26,'#f2c23a','#a8770f',24,'center');
 txtO(g,"Hogfather's Debt",160,56,'#eff4fa',NIGHT,7,'center');
 panel(g,92,120,136,50,'rgba(17,29,54,.92)','#77c3ff');
 txt(g,'Continue',112,126,'#eff4fa',7);txt(g,'Ch 5  The bridge',112,136,'#9aadc4',5);txt(g,'New game',112,148,'#bdccde',7);txt(g,'Your pets',112,159,'#bdccde',7);
 if(Math.floor(t*2)%2===0)poly(g,[[100,127],[100,133],[104,130]],'#77c3ff')}};

/* ================= cast sheet ================= */
const CAST={bg:null,draw(g,t){if(!this.bg){const [c,cg]=cv();paint(cg,W,H,(x,y)=>((x>>3)+(y>>3))&1?rgb('#1f2f49'):rgb('#182740'));this.bg=c}
 g.drawImage(this.bg,0,0);
 const cells=[[LOIN,'Loin',2],[MARJ,'Marjoram',2],[BRAN,'Brannock',2],[PIP[Math.floor(t*6)%2],'Pip',2],[MOUSE,'Field mouse',1],[BOAR,'Razorback',1]];
 const pos=[[12,14],[72,14],[132,14],[196,24],[236,6],[150,92]];
 cells.forEach(([s,n,k],i)=>{const [x,y]=pos[i];const b=(Math.floor(t*2+i)%2);g.drawImage(s,x,y+b,s.width*k,s.height*k);txt(g,n,x+(s.width*k)/2,y+s.height*k+6,'#bdccde',6,'center')});
 txt(g,'Three tones and a Night outline',12,110,'#eff4fa',6);txt(g,'One light, from the top left',12,122,'#9aadc4',5);txt(g,'Idle, walk and fight frames',12,134,'#9aadc4',5);txt(g,'Loin is the only pink',12,146,'#9aadc4',5);
 const pal=['#111d36','#e9a2ab','#c8818d','#f4f1e6','#77c3ff','#d7b24a','#6b4a33','#4e3424','#9c8b74','#3f8f3a','#86c95c','#3f86cf'];pal.forEach((p,i)=>{rect(g,12+i*11,160,9,9,p);rect(g,12+i*11,160,9,1,'rgba(255,255,255,.3)')})}};

/* ================= cutscenes ================= */
function letterbox(g,chap,line,sub){rect(g,0,0,W,18,'#05070d');rect(g,0,H-34,W,34,'#05070d');
 txt(g,chap,8,6,'#9aadc4',5);txt(g,line,W/2,H-26,'#eff4fa',7,'center');if(sub)txt(g,sub,W/2,H-12,'#9aadc4',5,'center')}
function nightFarm(){const [c,g]=cv();
 const sk=['#060a18','#0a1226','#0f1a33','#152342','#1b2c4f'];for(let i=0;i<5;i++){rect(g,0,i*14,W,14,sk[i]);if(i<4)dith(g,0,i*14+12,W,2,sk[i+1])}
 for(let i=0;i<70;i++){const x=hash(i,1,3)*W|0,y=hash(i,2,3)*64|0;rect(g,x,y,1,1,hash(i,3,3)>.8?'#ffffff':'#8fa3c8')}
 ell(g,262,28,9,9,'#f3efd6');ell(g,265,26,8,8,'#0b1328');
 // hills
 for(let x=0;x<W;x++){const top=Math.round(62+Math.sin(x/37)*6+Math.sin(x/13)*2);rect(g,x,top,1,H-top,'#101b2e')}
 for(let x=0;x<W;x++){const top=Math.round(80+Math.sin(x/23+1)*4);rect(g,x,top,1,H-top,'#14233a')}
 // the lane winding up from the bridge (bottom right) to the yard
 for(let y=86;y<H;y++){const cx=Math.round(196+Math.sin((y-86)/14)*30+(y-86)*.6);const w=4+(y-86)*.09;rect(g,cx-w|0,y,(w*2)|0,1,'#2a3446')}
 // farmhouse silhouette with a warm window
 rect(g,34,60,70,34,'#0a1020');for(let y=40;y<61;y++){const inset=Math.max(0,22-(y-40)*1.1);rect(g,30+inset,y,78-inset*2,1,'#070c18')}rect(g,86,34,6,12,'#070c18');
 rect(g,48,72,10,8,'#f2b84a');rect(g,52,72,1,8,'#0a1020');rect(g,80,72,10,8,'#d99a3a');
 g.save();g.globalCompositeOperation='lighter';const wl=g.createRadialGradient(60,78,2,60,78,40);wl.addColorStop(0,'rgba(242,184,74,.35)');wl.addColorStop(1,'rgba(242,184,74,0)');g.fillStyle=wl;g.fillRect(10,50,100,60);g.restore();
 // barn
 rect(g,128,58,62,36,'#0b1222');for(let y=44;y<59;y++){const inset=Math.max(0,14-(y-44));rect(g,124+inset,y,70-inset*2,1,'#080d1a')}
 // the yard, chairs, the family as small dark shapes in lamplight
 rect(g,30,94,170,22,'#18243a');
 const lamp=g.createRadialGradient(92,104,2,92,104,46);lamp.addColorStop(0,'rgba(255,214,140,.55)');lamp.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=lamp;g.fillRect(40,70,110,60);
 rect(g,92,92,1,12,'#3a3020');ell(g,92,91,2,2,'#ffd68c');
 return c}
const CUT_LANE={bg:null,draw(g,t){if(!this.bg)this.bg=nightFarm();g.drawImage(this.bg,0,0);
 // the family in the yard
 const fam=[[66,'#c8818d'],[78,'#b07a40'],[100,'#7d6455'],[110,'#d9a06a'],[122,'#9c8b74']];
 fam.forEach(([x])=>{ell(g,x,104,4,5,'#0d1526');ell(g,x,97,3,3,'#0d1526');rect(g,x-2,96,4,1,'rgba(255,214,140,.5)')});
 // twelve lights coming up the lane, slowly
 const k=RM?0.55:((t*0.05)%1);
 for(let i=0;i<12;i++){const p=Math.min(1,Math.max(0,k*1.6-i*0.045));const y=H-6-p*84;const cx=196+Math.sin((y-86)/14)*30+(y-86)*.6+((i%2)?3:-3);
  if(!(y<H-2))continue;g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(cx,y,0,cx,y,7);gl.addColorStop(0,'rgba(255,245,220,.9)');gl.addColorStop(1,'rgba(255,245,220,0)');g.fillStyle=gl;g.fillRect(cx-7,y-7,14,14);g.restore();rect(g,cx|0,y|0,2,1,'#ffffff')}
 letterbox(g,'Ch 4 \u00b7 Midsummer','Then the lights come up the lane.','Before this scene: an 18+ warning, as Ray\u2019s draft says')}};

function forestBg(){const [c,g]=cv();
 paint(g,W,H,(x,y)=>{const n=fbm(x/30,y/30,5);const v=Math.max(0,1-y/H);const b=12+n*14;return [b*.6|0,b*.9|0,(b*1.6+v*8)|0]});
 // trunks in three depths
 for(const [k,col,step,wid] of [[0,'#0d1424',22,5],[1,'#0a101c',31,8],[2,'#060a12',47,13]]){for(let x=-10;x<W+10;x+=step){const xx=x+(hash(x,k,6)*12|0);rect(g,xx,0,wid,H,col);rect(g,xx,0,1,H,k===0?'#16213a':'#0f1828')}}
 // road
 for(let y=96;y<H;y++){const w=(y-96)*1.6+10;rect(g,160-w|0,y,(w*2)|0,1,'#1a2234');if(y%6===0)rect(g,159,y,2,3,'#3a4560')}
 return c}
const CUT_MASK={bg:null,draw(g,t){if(!this.bg)this.bg=forestBg();g.drawImage(this.bg,0,0);
 // lamp moths over the safe line
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const x=160+Math.sin(t*1.3+i*2.1)*(30+i*6),y=70+i*7+Math.sin(t*2+i)*3;const gl=g.createRadialGradient(x,y,0,x,y,8);gl.addColorStop(0,'rgba(200,255,190,.85)');gl.addColorStop(1,'rgba(200,255,190,0)');g.fillStyle=gl;g.fillRect(x-8,y-8,16,16)}g.restore();
 // Loin from behind, and the masked rider beside him, both nearly black
 g.save();g.filter='brightness(0.32) saturate(0.6)';g.drawImage(RIDER,128,104,42,66);g.restore();
 const mx=196,my=96;
 // the masked rider: cloak, shoulders, bars, wheel, a cold rim light from the moths
 ell(g,mx,my+40,17,22,'#05070c');ell(g,mx,my+16,11,12,'#05070c');rect(g,mx-24,my+30,48,3,'#05070c');rect(g,mx-2,my+56,4,20,'#05070c');
 rect(g,mx-17,my+24,1,30,'#2c3d5c');rect(g,mx-11,my+8,1,14,'#2c3d5c');rect(g,mx+16,my+26,1,26,'#1a2438');
 // the iron mask, half turned toward Loin
 rect(g,mx-9,my+7,15,17,'#6a707c');rect(g,mx-9,my+7,15,1,'#b4bcc8');rect(g,mx-9,my+7,1,17,'#9aa2b0');rect(g,mx+5,my+8,1,16,'#454a55');
 rect(g,mx-7,my+13,5,2,'#000');rect(g,mx+0,my+13,5,2,'#000');rect(g,mx-3,my+17,3,5,'#3a3f4a');
 for(const [dx,dy] of [[-8,8],[4,8],[-8,22],[4,22]])rect(g,mx+dx,my+dy,1,1,'#d8dee8');
 letterbox(g,'Ch 7 \u00b7 Gloamwood','\u201cBreathe out on climbs.\u201d','Four words, in a voice Loin can\u2019t place')}};

function marsh(){const [c,g]=cv();
 paint(g,W,H,(x,y)=>{const f=fbm(x/50,y/18,8);if(y<100){const v=200+f*30-y*.4;return [v*.86|0,v*.9|0,v*.92|0]}const n=fbm(x/14,y/4,9);return n>.55?[96,112,110]:n>.42?[78,92,90]:[64,76,78]});
 for(let i=0;i<40;i++){const x=hash(i,5,2)*W|0,y=100+hash(i,6,2)*40|0;for(let k=0;k<4;k++)rect(g,x+k*2,y-k-3,1,k+4,'#556a58')}
 // the old road under the mud
 for(let y=112;y<H;y++){const w=8+(y-112)*1.2;rect(g,150-w|0,y,(w*2)|0,1,'#6b6a62');for(let x=150-w|0;x<150+w;x+=6)rect(g,x+((y>>2)&1)*3,y,1,1,'#55544e')}
 return c}
const CUT_STONE={bg:null,draw(g,t){if(!this.bg)this.bg=marsh();g.drawImage(this.bg,0,0);
 // the waystone
 shadow(g,170,132,30,4,.35);poly(g,[[146,134],[148,62],[158,50],[184,50],[194,62],[196,134]],'#8d8a80');poly(g,[[146,134],[148,62],[158,50],[164,50],[160,134]],'#a9a69a');
 for(let i=0;i<7;i++){const y=64+i*9;rect(g,156,y,(22+hash(i,1,4)*10)|0,2,'#6c6a62');rect(g,156,y+2,(22+hash(i,1,4)*10)|0,1,'#b6b3a6')}
 // the fresh name
 rect(g,152,128-14,40,10,'#7a776e');txt(g,'BARNABY',172,116,'#f4f0e2',5,'center');rect(g,153,126,38,1,'rgba(255,255,255,.4)');
 // Pip on top
 g.drawImage(PIP[RM?0:Math.floor(t*2)%2],160,32);
 // fog drifting
 g.save();g.globalAlpha=.35;for(let i=0;i<5;i++){const x=((i*90+t*6)%(W+120))-60;ell(g,x|0,96+i*6,60,6,'#e8ecea')}g.restore();
 letterbox(g,'Ch 17 \u00b7 The First Road','One name, carved recently.','In a hand Loin would know anywhere')}};

/* ================= run them ================= */
const scenes=[['cv-battle',BATTLE],['cv-town',TOWN],['cv-route',ROUTE],['cv-map',MAP],['cv-title',TITLE],['cv-cast',CAST],['cv-lane',CUT_LANE],['cv-mask',CUT_MASK],['cv-stone',CUT_STONE]].map(([id,s])=>{const el=document.getElementById(id);return el&&{el,g:el.getContext('2d'),s,vis:true}}).filter(Boolean);
const ride=document.getElementById('cv-ride'),rg=ride.getContext('2d');
function frame(t){for(const o of scenes){if(!o.vis)continue;o.g.imageSmoothingEnabled=false;o.s.draw(o.g,t)}rg.imageSmoothingEnabled=false;rg.drawImage(scenes[0].el,0,0)}
const io=new IntersectionObserver(es=>{for(const e of es){const o=scenes.find(s=>s.el===e.target);if(o)o.vis=e.isIntersecting}});scenes.forEach(o=>io.observe(o.el));
function start(){for(const o of scenes){o.g.imageSmoothingEnabled=false;o.s.draw(o.g,1.2)}frame(1.2);if(RM)return;let last=0;const loop=ts=>{if(ts-last>80){last=ts;frame(ts/1000)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
(document.fonts&&document.fonts.load?document.fonts.load('8px "Press Start 2P"').catch(()=>{}):Promise.resolve()).then(start,start);

const box0=document.getElementById('mapbox');
box0.insertAdjacentHTML('beforeend',REG.map(r=>`<span class="lbl${r[6]?' boss':''}" style="left:calc(16px + (100% - 32px) * ${r[1]/100});top:calc(16px + (100% - 32px) * ${r[2]/100} + 11px)">${r[0]}</span>`).join(''));
document.getElementById('regions').innerHTML=[...REG].reverse().map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[4]}</td><td>${r[3]}</td><td>${r[5]}</td></tr>`).join('');

/* ---------- workout shapes ---------- */
const K={s:'var(--sprint)',c:'var(--climb)',d:'var(--diesel)',p:'var(--spin)',e:'var(--easy)'};
const TIERS=[
 ['A set piece on the road','3 to 5 min','Written into the chapter: Hester\u2019s race, a Gloamwood ambush, the hairpins. A few efforts, then the road goes on.',[[60,55,'e'],[15,60,'e'],[30,112,'c'],[30,55,'e'],[15,60,'e'],[12,140,'s'],[45,55,'e']]],
 ['A rider on the road','10 to 15 min','A toll-rider or rival: four to six rounds of a real bout. Zone 4 and 5 in short pieces.',[[15,60,'e'],[60,90,'d'],[30,55,'e'],[15,60,'e'],[8,150,'s'],[30,55,'e'],[15,60,'e'],[45,110,'c'],[30,55,'e'],[15,60,'e'],[45,90,'p'],[30,55,'e'],[15,60,'e'],[15,130,'s'],[40,55,'e']]],
 ['A lieutenant (the gym)','40 to 90 min','A written boss workout with phases. Brannock, below: he goes too hard early, then fades.',[[300,55,'e'],[120,75,'d'],[60,125,'s'],[60,55,'e'],[60,125,'s'],[60,55,'e'],[60,120,'c'],[90,55,'e'],[180,95,'d'],[60,55,'e'],[120,105,'c'],[60,55,'e'],[180,92,'d'],[30,150,'s'],[240,50,'e']]]];
const MAXP=160;
function shape(steps){const tot=steps.reduce((a,s)=>a+s[0],0);return `<div class="shape"><div class="ftp" style="bottom:${100/MAXP*100*0.9}%"></div>${steps.map(s=>`<i style="flex:${s[0]/tot*100} 0 0;height:${s[1]/MAXP*100*0.9}%;background:${K[s[2]]}"></i>`).join('')}</div>`}
document.getElementById('tiers').innerHTML=TIERS.map(t=>`<div class="card"><h3>${t[0]}</h3><p><b>${t[1]}.</b> ${t[2]}</p>${shape(t[3])}</div>`).join('');
document.getElementById('bouttl').innerHTML=[[15,'e'],[45,'d'],[30,'e'],[15,'e'],[8,'s'],[30,'e'],[15,'e'],[45,'c'],[30,'e'],[15,'e'],[30,'p'],[30,'e'],[15,'e'],[40,'d'],[30,'e'],[15,'e'],[45,'c'],[30,'e']].map((s,i)=>`<i style="flex:${s[0]} 0 0;height:${s[1]==='e'?40:100}%;background:${K[s[1]]};opacity:${i<10?1:.35}${i===10?';outline:2px solid #eff4fa':''}"></i>`).join('');

const BOSSES=[
 ['3','The Lowfield Fair','50 min race: 3 min at 100 %, 8 min at 90 %, Hester\u2019s 30 s at 140 %, 4 min at 105 % and 20 s all out. You lose by a length.','ERG or free; sprint to Level','Any'],
 ['5','Brannock','40 min: surges at 120 to 125 % early, tempo and threshold as he fades.','ERG with Level for surges','<span class="chip c-diesel">Diesel</span>'],
 ['6','Mother Agathe','2 rides: threshold climbs under 70 rpm, then 30 s attacks at every hairpin.','Slope steepens; Road where the trainer follows','<span class="chip c-diesel">Diesel</span>'],
 ['7','Sable','60 min Zone 2 in the dark, with surprise 20 s attacks. Clean wins only.','ERG or Level','<span class="chip c-sprint">Sprint</span>'],
 ['8','The Dacre twins','50 min sprint tournament, 8 to 20 s efforts, a cheating headwind.','Level for every sprint','<span class="chip c-spin">Spin</span>'],
 ['9','Baron Lucan Vey','70 min: eleven bridges, eleven efforts, you choose where to fight.','ERG, Level for short bridges','<span class="chip c-climb">Climb</span>'],
 ['13','The Hogfather, the duel','30 min over-unders in the dark, inside a long night ride.','ERG or free','Your best'],
 ['16','The tide','8 min ahead of the water, nobody watching.','Road or an effort version','None'],
 ['23','The Hogfather','90 min, five phases: each lieutenant\u2019s fight, then his own.','Changes by phase','All four'],
 ['14','The Warden column','20 min at 100 % that never eases, ridden as long as you last. How long is remembered.','ERG, or Slope at the grade that asks it','None'],
 ['19','The Halden perimeter','A stealth ride under the noise line: power held low and smooth, Pip scouting.','Level, low','None'],
 ['21','Baron Vey, the rematch','His bridges again, as he asks for help.','ERG, Level for short bridges','<span class="chip c-climb">Climb</span>'],
 ['24','Barnaby\u2019s descent','You ride as Barnaby. No target but going as long as you can.','Road on the pass\u2019s grade, or free','None'],
 ['26','Warden-General Merrow','75 min: formation, a climb while he talks, attacks you can\u2019t predict, a sprint. Fury is punished.','Changes by phase','Clean riding']];
BOSSES.sort((x,y)=>x[0]-y[0]);document.getElementById('bosses').innerHTML=BOSSES.map(b=>`<tr><td>${b[0]}</td><td><b>${b[1]}</b></td><td>${b[2]}</td><td>${b[3]}</td><td>${b[4]}</td></tr>`).join('');

const PH=[
 ['Phase 0','Agree','This page','Ray answers the questions below; we settle the name, the 320 \u00d7 180 frame, the art plan and who draws what.','Ray and Jackson both say go.'],
 ['Phase 1','Pet battles in core','2 to 3 PRs','<code>src/core/pet-battles</code>: Ray\u2019s moves, types, Legs, Grit, Clean, damage, levels, recovery, with tests. No screens. The Pen can build on it too.','A simulated bout plays out in a test from a stream of power and cadence.'],
 ['Phase 2','pokeHog on foot','3 to 4 PRs','The pokeHog menu entry and page; the 320 \u00d7 180 rasteriser with shading, outlines, palettes, lighting and the pixel font; the title screen; walking and talking; Lowfield\u2019s maps and cast sprites; keyboard and the phone\u2019s <code>pad</code> command; the save as a synced kv record.','You can open pokeHog from the menu, walk the farm, talk to the family and save, on the Mac and the web.'],
 ['Phase 3','Roads you ride','2 PRs','The road plan: a ride of a set time moves Loin along a route; pokeHog sessions saved as rides with the <code>campaign</code> field, named laps, FIT files and Strava posts; pokeHog in the ride panel and full window; Chapter 1 and 2\u2019s rides, with Barnaby\u2019s ghost.','Chapter 1 can be ridden start to finish on a real trainer, and each ride saves to History with a FIT file and posts to Strava.'],
 ['Phase 4','Fights on the bike','3 PRs','The battle plan with pick, ride and recover; Level hand-off for sprints; the floor and Fury; parallax fight backgrounds and move effects; story pets and Hog balls (the field mouse first); the phone\u2019s move buttons; Brannock as the first lieutenant.','A rider catches the field mouse and beats Brannock in ERG, Level and Slope.'],
 ['Phase 5','Act I whole','2 PRs','Chapters 3 and 4, the Lowfield Fair, the cutscene player (stills, sound, lines, letterbox, at the player\u2019s pace), Midsummer under Ray\u2019s rules with the 18+ gate and warning, the choices list, side quests for Act I, the first chiptune.','Act I ships behind the flag for Ray to ride.'],
 ['Phase 6','One act at a time','Ongoing','Acts II to VI, chapter by chapter in Ray\u2019s order: regions, lieutenants, story pets, each act\u2019s cutscenes, crews as the cast\u2019s ghosts, the First Road relay as a crew raid, replays.','Each act ships when it\u2019s good, in Ray\u2019s order.']];
document.getElementById('phaselist').innerHTML=PH.map(p=>`<div class="phase"><div><div class="k">${p[0]} · ${p[2]}</div><h3>${p[1]}</h3></div><div>${p[3]}<ul><li><b>Done when:</b> ${p[4]}</li></ul></div></div>`).join('');

const MV=[['Whirl','30 s, 105+ rpm, 75\u201390 %','p'],['Spin-up','3 \u00d7 8 s up to 120 rpm','p'],['Draft','60 s at 55\u201370 %, Grit back','d'],['Snap','8 s at 150 % or more','s']];
document.getElementById('mvs').innerHTML=MV.map((m,i)=>`<button data-m="${i}" class="${i===0?'sel':''}" style="border-left:6px solid ${K[m[2]]}">${m[0]}<small>${m[1]}</small></button>`).join('');
const f1=document.getElementById('flash1'),f2=document.getElementById('flash2');
document.querySelectorAll('[data-p]').forEach(b=>b.addEventListener('click',()=>{const p=b.dataset.p;f1.textContent=p.startsWith('shift')?`Sends { type: 'shift', direction: '${p.endsWith('+')?'up':'down'}' }`:`Sends { type: 'pad', button: '${p}' }`}));
document.querySelectorAll('[data-m]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-m]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');f2.textContent=`Locked in: ${MV[b.dataset.m][0]}`}));
document.querySelectorAll('.navm a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.querySelectorAll('.navm a').forEach(x=>x.classList.remove('on'));a.classList.add('on')}));
}

/* ---------- the story, chapter by chapter ---------- */
const ACTS=[
 ['Act I','Lowfield','Happy','Four chapters of a happy family. Every ride is with someone. They have to be good chapters, because the rest of the game is about losing them.',[
  ['1','The loudest house','Shouted awake by four people. The market haul with Barnaby; Brannock tolls the bridge and Barnaby pays.','The market haul (45 min Zone 2, Barnaby\u2019s ghost on your wheel), the bean field (10 \u00d7 20 s at 110 %), the evening loop','','','\u201cBreathe out on climbs\u201d at the top of the hill'],
  ['2','The lane','Tusker teaches descending. A collector at the gate crosses a line out of his book. Pip\u2019s first note.','The lane (descents judged on steadiness), Hester\u2019s race (6 \u00d7 15 s), the collector\u2019s road (optional)','','Pip rides along; the field mouse moves into the crate (Spin)','Marjoram and the collector at the gate'],
  ['3','The fair','Barnaby\u2019s letter from Halden. The race. Marjoram straps a packet into the crate.','','The Lowfield Fair, about 50 min. You can\u2019t win it.','','The packet in the crate'],
  ['4','Midsummer','The lights come up the lane. The night in the barn. The morning after. The road out.','The road out: as long as you want, nothing on the road. The Fury bar appears.','','','Midsummer, under Ray\u2019s rules (below)']]],
 ['Act II','The hunter','Furious','Up the valley to break the Family. Every lieutenant says the Family doesn\u2019t come into yards. The game teaches you to ride clean while the story tells you to ride angry.',[
  ['5','The bridge','Loin breaks Brannock. Gristle chooses to follow. Tobin Fell says the iron\u2019s wrong.','','Brannock: surges early, then the fade, then the ditch. A choice.','Gristle (Climb)','Gristle a mile up the road'],
  ['6','The Sawtooth','Agathe feeds him. The hairpin with two crosses. \u201cWho gains if Lowfield hates the Family?\u201d','','Mother Agathe over two rides: the climb up, the descent. A choice.','','Supper, and the two crosses'],
  ['7','Gloamwood','The forest at night. The lamp moths like Pip, not Loin. The Hogfather sits on his wheel.','60 to 90 min Zone 2 with ambushes; ride too hard and the road loops back','Sable, the Long Dark. Clean wins only. A choice.','A lamp moth (Spin), if Pip vouches','\u201cBreathe out on climbs.\u201d'],
  ['8','The road company','Isolde picks him out of the heather. Wren. Undercover on the Pan.','Formation, Isolde\u2019s drills, Fury explained with your own ride','The Dacre twins: a sprint tournament with a cheating headwind. A choice.','A salt crab (Diesel); a Squall (Sprint) from Fenn','Isolde in the heather'],
  ['9','Bridgewater','Eleven bridges against the Baron. Wren goes down on bridge seven. Pip flies to a rooftop.','','Baron Lucan Vey, eleven bridges, about 70 min','','Pip lands on a masked rider\u2019s shoulder']]],
 ['Act III','Sir Loin','Famous','Knighted as the survivor of Lowfield and made the face of the war. He believes it, for about three chapters.',[
  ['10','Remember Lowfield','Knighted by Merrow, who takes his gloves off one finger at a time. The banners. The parade.','3 rides in Halden','','','The knighting'],
  ['11','The bookkeeper\u2019s cell','Sir Loin takes the counting house. Fell: \u201cask to see the other ledger.\u201d','2 to 3 rides','','','Fell, in the cell'],
  ['12','The second climb','The Sawtooth again, and what\u2019s there depends on Chapter 6.','','The mountain itself','',''],
  ['13','Lights in Gloamwood','The first real duel. On the last rise Loin has a length on him.','','The Hogfather, about 30 min inside a long night ride','','What the mask says on the last rise'],
  ['14','The march on Kerrow Keep','Loin asks Merrow about the quiet company. Isolde won\u2019t look at him. The column turns.','','The Warden column: 20 min at 100 %, ridden as long as you last','','Hask drops the Lowfield banner']]],
 ['Act IV','No one','Nobody','Sold by the Wardens, stripped and left in the Reach. Pip tells him the truth.',[
  ['15','Stripped','Three days in the cells. His sword broken over a mounting block. Merrow sends a note.','Halden to the marsh: 2 h Zone 2, no encounters, no music, no pets','','','The stripping'],
  ['16','The Reach','The hut, the fog, the geese. Pip comes back with the packet and confesses.','3 to 5 rides, the player\u2019s choice','The tide: 8 min ahead of the water','','Pip\u2019s confession'],
  ['17','The First Road','Prior shows him the road under the mud. Waystones. One name carved recently.','3 rides along the First Road','','','The waystone']]],
 ['Act V','The one who came back','Unseen','He learns who really came to the farm, and goes back to the people he broke to ask for help.',[
  ['18','The frame builder','Ines rebuilds the Lowfield bike and knows the iron in his shoulder.','3 rides, her deliveries','','','Ines sees the brand'],
  ['19','The kennels','The perimeter road under the towers. Gristle, and thirty-one others.','','The Halden perimeter, below the noise line','Gristle comes back; 31 freed pets to take home','Gristle on his wheel, thirty-one behind'],
  ['20','The other ledger','Fell reads the receipt and cries. The Toll Charter, laid out in matchsticks.','2 rides','','','Matchsticks on the cell floor'],
  ['21','The people he broke','Back to each lieutenant who\u2019s left, in any order. Who can be asked depends on Act II.','5 to 8 rides, any order; waystones restored as you pass','Baron Lucan Vey, the rematch','',''],
  ['22','The Spine','Rook and Ash. The slide, and Hask under it. Corran Hale in a hut.','','The Spine, long climbing days. A choice about Hale.','','Hale tells him everything']]],
 ['Act VI','What it costs','Alone','He gets everything he wanted and loses everyone left. Then chooses.',[
  ['23','The mask','The Hogfather rolls out of the Keep and Loin follows.','','The Hogfather: 90 min, one phase per lieutenant he taught, then his own','','The unmasking'],
  ['24','The pass','Barnaby puts the mask back on and draws the column down the mountain.','3 rides; one as Barnaby, as long as you can go','Barnaby\u2019s descent','','The mask goes back on'],
  ['25','Lowfield','Home is a Warden post. Four graves, one empty, kept tidy.','2 rides','','',''],
  ['26','The First Road','Isolde on the wheel. Every keeper rides a leg, as a crew.','','The relay (a crew raid) and Warden-General Merrow','','The relay comes into Halden'],
  ['27','The waystone','The Council\u2019s answer. The burials in the top field. Two endings.','The ride home to Lowfield on a borrowed bike','','','The ending the player chooses']]]];
const MOOD={Happy:'#6cbf4a',Furious:'#dc374f',Famous:'#f2c23a',Nobody:'#9aa2b0',Unseen:'#77c3ff',Alone:'#b5527a'};
document.getElementById('acts').innerHTML=ACTS.map(a=>`<details class="act"${a[0]==='Act I'?' open':''}><summary><span class="mood" style="--m:${MOOD[a[2]]}">${a[2]}</span><b>${a[0]}: ${a[1]}</b><span class="chs">Chapters ${a[4][0][0]} to ${a[4][a[4].length-1][0]}</span></summary><p>${a[3]}</p><div class="tablew"><table class="stack ch"><thead><tr><th>Ch</th><th>Chapter</th><th>What happens</th><th>On the bike</th><th>The fight</th><th>Pets met</th><th>Cutscene</th></tr></thead><tbody>${a[4].map(c=>`<tr><td>${c[0]}</td><td><b>${c[1]}</b></td><td>${c[2]}</td><td>${c[3]||'<span class="dim">The fight is the ride</span>'}</td><td>${c[4]||'<span class="dim">None</span>'}</td><td>${c[5]||'<span class="dim">None</span>'}</td><td>${c[6]?'<span class="cut">'+c[6]+'</span>':'<span class="dim">None</span>'}</td></tr>`).join('')}</tbody></table></div></details>`).join('');

}
