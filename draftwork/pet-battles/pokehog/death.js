/* Midsummer, Chapter 4: Tusker's death, drawn top-down in the pokeHog style. 18+. */
{
const W=320,H=180,NIGHT='#111d36';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hash=(x,y,s=0)=>{const n=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return n-Math.floor(n)};
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function cv(w=W,h=H){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return [c,g]}
function ell(g,cx,cy,rx,ry,col){g.fillStyle=col;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry))));g.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}}
function poly(g,pts,col){g.fillStyle=col;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))g.lineTo(p[0],p[1]);g.closePath();g.fill()}
function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function atop(g,fn){g.save();g.globalCompositeOperation='source-atop';fn();g.restore()}
function outline(c,col=NIGHT){const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h),a=d.data,[r,gg,b]=rgb(col);
 for(let i=3;i<a.length;i+=4)a[i]=a[i]>110?255:0;
 const solid=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&a[(y*w+x)*4+3]===255,mark=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!solid(x,y)&&(solid(x-1,y)||solid(x+1,y)||solid(x,y-1)||solid(x,y+1)))mark.push((y*w+x)*4);
 for(const i of mark){a[i]=r;a[i+1]=gg;a[i+2]=b;a[i+3]=255}g.putImageData(d,0,0);return c}
function shadow(g,cx,cy,rx,ry,a=.35){ell(g,cx,cy,rx,ry,`rgba(5,6,12,${a})`)}
const font=px=>`${px}px "Press Start 2P", monospace`;
function txt(g,s,x,y,col,px=8,align='left'){g.font=font(px);g.textBaseline='top';g.textAlign=align;g.fillStyle=col;g.fillText(s,x,y)}
function panel(g,x,y,w,h,fill,edge,hi){g.fillStyle=fill;g.fillRect(x+2,y,w-4,h);g.fillRect(x,y+2,w,h-4);g.fillRect(x+1,y+1,w-2,h-2);
 g.fillStyle=edge;g.fillRect(x+2,y,w-4,1);g.fillRect(x+2,y+h-1,w-4,1);g.fillRect(x,y+2,1,h-4);g.fillRect(x+w-1,y+2,1,h-4);
 if(hi){g.fillStyle=hi;g.fillRect(x+2,y+1,w-4,1)}}

const BLOOD='#8a0f16',BLOOD2='#b5161f',BLOOD3='#4a070b';

/* ---------- people ---------- */
function pig(o){const [c,g]=cv(26,32);const hide=o.hide,sh=o.shade;
 rect(g,8,24,4,5,o.pants);rect(g,14,24,4,5,o.pants);rect(g,7,28,5,2,'#2a2a3a');rect(g,14,28,5,2,'#2a2a3a');
 ell(g,13,21,8,5,o.shirt);ell(g,4,21,2,3,hide);ell(g,22,21,2,3,hide);
 if(o.apron){rect(g,9,18,9,8,'#e8e2d2');rect(g,9,18,9,1,'#c8bfa8')}
 poly(g,[[4,8],[5,0],[11,5]],hide);poly(g,[[15,5],[21,0],[22,8]],hide);
 ell(g,13,12,9,8,hide);rect(g,6,3,2,3,sh);rect(g,19,3,2,3,sh);
 atop(g,()=>{ell(g,18,16,8,6,'rgba(60,20,50,.25)');ell(g,15,25,8,3,'rgba(17,29,54,.3)');ell(g,9,8,4,2,'rgba(255,255,255,.25)')});
 ell(g,13,15,4,2,sh);rect(g,11,15,1,1,'#5a2a3a');rect(g,15,15,1,1,'#5a2a3a');
 if(o.shut){rect(g,7,11,4,1,NIGHT);rect(g,16,11,4,1,NIGHT)}else{rect(g,8,10,2,3,NIGHT);rect(g,17,10,2,3,NIGHT);rect(g,8,10,1,1,'#fff');rect(g,17,10,1,1,'#fff')}
 if(o.whiskers){rect(g,4,15,3,1,'#e8e0d0');rect(g,19,15,3,1,'#e8e0d0');rect(g,10,18,7,2,'#d8d0c0')}
 if(o.hurt){rect(g,12,17,3,3,BLOOD2);rect(g,13,20,1,4,BLOOD);rect(g,18,8,3,2,'#7a3a5a');rect(g,7,13,1,3,'#9ad0ff');rect(g,19,13,1,3,'#9ad0ff')}
 if(o.bleed){rect(g,6,6,3,2,BLOOD2);rect(g,7,8,1,3,BLOOD);rect(g,14,19,6,2,BLOOD);rect(g,16,21,2,3,BLOOD2);rect(g,9,22,3,2,BLOOD)}
 return outline(c)}
// Loin's the only pink thing on screen.
const LOIN=pig({hide:'#e9a2ab',shade:'#c8818d',shirt:'#d7b24a',pants:'#3b4a6b',hurt:true});
const TUSK=pig({hide:'#a88a76',shade:'#7f6656',shirt:'#5d7044',pants:'#3a3a44',whiskers:true,bleed:true});
const TUSK_DEAD=pig({hide:'#8d7363',shade:'#6a5446',shirt:'#4b5a37',pants:'#2e2e36',whiskers:true,bleed:true,shut:true});
function rider(o={}){const [c,g]=cv(24,36);
 ell(g,12,27,9,8,'#0c0f18');rect(g,6,30,4,6,'#0c0f18');rect(g,14,30,4,6,'#0c0f18');
 ell(g,12,18,9,7,'#131826');ell(g,12,9,7,7,'#161b28');
 if(o.back){ell(g,12,8,6,5,'#0e121d');rect(g,7,3,10,2,'#454a55')}
 else{rect(g,7,5,11,10,'#6a707c');rect(g,7,5,11,1,'#b4bcc8');rect(g,7,5,1,10,'#9aa2b0');rect(g,17,6,1,9,'#454a55');rect(g,8,8,4,2,'#000');rect(g,13,8,4,2,'#000');rect(g,11,11,2,3,'#3a3f4a');rect(g,8,6,1,1,'#d8dee8');rect(g,16,6,1,1,'#d8dee8')}
 atop(g,()=>{ell(g,6,18,3,8,'rgba(120,140,180,.18)')});
 if(o.knife){rect(g,20,14,2,6,'#3a2a22');rect(g,20,2,2,12,'#c9ccd4');rect(g,21,2,1,12,'#f4f6fa');rect(g,20,8,2,5,BLOOD2)}
 if(o.arm){rect(g,15,17,7,3,'#131826');rect(g,19,19,4,2,'#d8d0c0');rect(g,20,21,2,2,BLOOD2)}
 if(o.blood){rect(g,4,20,3,4,BLOOD);rect(g,15,24,4,3,BLOOD)}
 return outline(c,'#05070c')}
const R_MASK=rider(),R_KNIFE=rider({knife:true,blood:true}),R_BACK=rider({back:true}),R_ARM=rider({arm:true});

/* ---------- the barn, from above ---------- */
function barn(){const [c,g]=cv();
 // floor: planks with straw and old stains
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const row=(y/7|0),seam=y%7===0,joint=((x+row*37)%64)===0;
  let col=seam||joint?'#2b1d14':(row%2?'#5a3e2a':'#634430');const h=hash(x,y,3);if(h<.08)col='#4e3524';if(h>.97)col='#6e4c36';g.fillStyle=col;g.fillRect(x,y,1,1)}
 for(let i=0;i<220;i++){const x=hash(i,1,2)*W|0,y=(40+hash(i,2,2)*110)|0;rect(g,x,y,2+(i%3),1,i%2?'#b89a52':'#9a7e40')}
 ell(g,94,104,20,8,'rgba(40,8,10,.45)');ell(g,104,62,14,6,'rgba(40,8,10,.35)'); // autumns of stains
 // the gutter in the floor, under the hooks, out to the wall
 for(let x=60;x<246;x++)rect(g,x,74,1,3,'#1a120d');rect(g,60,74,186,1,'#3b2a1e');
 // back wall
 for(let x=0;x<W;x+=6){rect(g,x,0,6,30,(x/6)%2?'#3e2b1e':'#452f21');rect(g,x,0,1,30,'#24180f')}rect(g,0,28,W,3,'#24180f');
 // the knife rack on the wall
 rect(g,18,6,40,3,'#2a1c12');for(let i=0;i<5;i++){const x=22+i*7;rect(g,x,9,2,4,'#3a2a22');if(i!==1&&i!==3){rect(g,x,13,2,12-(i%2)*3,'#9aa0aa');rect(g,x,13,1,12-(i%2)*3,'#dfe3ea')}}
 // the roof beam and its hooks
 rect(g,30,32,262,6,'#3a271a');rect(g,30,32,262,1,'#5e432e');rect(g,30,37,262,1,'#1c130c');
 return c}
function hook(g,x,len){for(let y=38;y<38+len;y+=2)rect(g,x,y,1,1,'#8a8f98');rect(g,x-1,38+len,3,1,'#b4bac4');rect(g,x+1,38+len,1,3,'#b4bac4');rect(g,x-1,40+len,1,2,'#b4bac4')}
function block(g,x,y,bloody){shadow(g,x,y+8,15,4);ell(g,x,y+4,13,7,'#4a3020');ell(g,x,y,13,7,'#7a5434');ell(g,x,y,10,5,'#8e6640');ell(g,x,y,6,3,'#7a5434');
 if(bloody){ell(g,x+2,y,8,4,BLOOD);ell(g,x+4,y-1,4,2,BLOOD2);rect(g,x+9,y+3,2,6,BLOOD);rect(g,x-11,y+2,1,4,BLOOD)}
 // the cleaver in it
 rect(g,x-4,y-9,9,7,'#aab0ba');rect(g,x-4,y-9,9,1,'#e8ecf2');rect(g,x+5,y-7,6,2,'#3a2a22')}
function fire(g,x,y,t){for(let i=0;i<9;i++){const fx=x-16+i*4,fl=5+Math.sin(t*9+i*1.7)*2;rect(g,fx,y+14-fl,3,fl,i%2?'#ff9a2e':'#ffcf5a');rect(g,fx+1,y+14-fl,1,2,'#fff2c0')}}
function tub(g,x,y,t){shadow(g,x,y+12,22,5);
 ell(g,x,y+4,20,10,'#3a3d44');ell(g,x,y,20,10,'#5a5e68');ell(g,x,y,16,7,'#2a2d33');ell(g,x,y,15,6,'#3d3a36');ell(g,x-4,y-1,5,2,'#6a6258');
 for(let i=0;i<4;i++){const p=((t*.4+i/4)%1);ell(g,x-8+i*6+Math.sin(p*5+i)*3,y-4-p*26,2+p*4,1+p*2,`rgba(220,220,225,${.5-p*.45})`)}}

/* light: lantern over the post and the fire under the tub, the rest near black */
function lightPass(g,t){const [c,l]=cv();l.fillStyle='#343a52';l.fillRect(0,0,W,H);l.globalCompositeOperation='lighter';
 const f=RM?1:1+Math.sin(t*11)*.04+Math.sin(t*3.7)*.03;
 const lg=l.createRadialGradient(150,44,4,150,80,110*f);lg.addColorStop(0,'rgba(255,224,170,1)');lg.addColorStop(.55,'rgba(200,150,100,.7)');lg.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=lg;l.fillRect(0,0,W,H);
 const fg=l.createRadialGradient(262,110,2,262,104,60*f);fg.addColorStop(0,'rgba(255,150,60,.9)');fg.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=fg;l.fillRect(0,0,W,H);
 g.save();g.globalCompositeOperation='multiply';g.drawImage(c,0,0);g.restore();
 fire(g,262,98,t);rect(g,149,38,3,4,'#3a3020');ell(g,150,44,3,3,'#ffe0a0');rect(g,150,44,1,1,'#ffffff')}

function loinAtPost(g,t,jx=0,jy=0){ // the post, Loin tied to it facing the door, a rider behind holding his head up
 rect(g,158,38,6,88,'#4a3222');rect(g,158,38,1,88,'#6e4c36');
 g.drawImage(R_BACK,149,64); // behind him
 const shake=RM?0:(Math.sin(t*23)>.6?1:0);
 shadow(g,161,126,10,3);g.drawImage(LOIN,148+shake+jx,92+jy);
 for(const y of [104,112,118]){rect(g,148,y,26,2,'#8a6a3a');rect(g,148,y,26,1,'#b8955a')}
 rect(g,158,90,6,4,'#131826'); // the fist in his bristles
}
function dialogue(g,name,lines,col){const y=140;panel(g,4,y,312,38,'rgba(248,246,236,.97)','#111d36','rgba(255,255,255,.9)');
 panel(g,10,y-7,name.length*6+12,12,col,'#111d36');txt(g,name,16,y-4,'#fff',6);
 lines.forEach((s,i)=>txt(g,s,12,y+9+i*11,NIGHT,7))}
function letterbox(g,chap,line,sub){rect(g,0,0,W,14,'#05070d');rect(g,0,H-36,W,36,'#05070d');
 txt(g,chap,8,4,'#9aadc4',5);txt(g,line,W/2,H-28,'#eff4fa',7,'center');if(sub)txt(g,sub,W/2,H-14,'#9aadc4',5,'center')}

const BG=barn();
/* Beat 1: the block. Four of them, one arm broken, Tusker talking to his son. */
const BLOCK={draw(g,t){g.drawImage(BG,0,0);for(const x of [96,128,192,224])hook(g,x,8);
 tub(g,262,98,t);
 // riders dragging him to it, the one he hurt on the floor
 const jolt=RM?0:Math.round(Math.sin(t*7))*1;
 g.drawImage(R_MASK,56+jolt,78);g.drawImage(R_MASK,112-jolt,76);
 g.drawImage(TUSK,84+jolt,90);g.drawImage(R_MASK,122,98);
 block(g,98,124,true);g.save();g.translate(40,128);g.rotate(-1.35);g.drawImage(R_ARM,-12,-18);g.restore();ell(g,44,134,5,2,BLOOD);
 loinAtPost(g,t);g.drawImage(R_BACK,150,116); // the leader on his stool
 rect(g,146,134,24,4,'#3a271a');rect(g,170,130,4,3,'#0c0f18');rect(g,176,131,4,3,'#0c0f18'); // stool, gloves
 lightPass(g,t);
 txt(g,'Ch 4 \u00b7 Midsummer \u00b7 18+',6,4,'#9aadc4',5);
 dialogue(g,'Tusker',['Look at me, son. Not at them.','Look at me.'],'#5d7044');
 if(Math.floor(t*2)%2===0)poly(g,[[302,170],[310,170],[306,175]],NIGHT)}};
/* Beat 2: the first hook. */
const HOOK={draw(g,t){g.drawImage(BG,0,0);for(const x of [128,192,224])hook(g,x,8);
 tub(g,262,98,t);block(g,92,112,true);
 // the pool, spreading into the gutter and along it
 const k=RM?1:Math.min(1,(t%14)/9);ell(g,96,96,8+k*10,3+k*4,BLOOD3);ell(g,96,95,6+k*8,2+k*3,BLOOD);ell(g,93,94,3+k*3,1+k,BLOOD2);
 rect(g,96,75,1+k*60|0,2,BLOOD);
 // Tusker on the first hook, head down
 rect(g,95,38,2,10,'#8a8f98');g.save();g.translate(96,50);g.scale(1.3,1.3);g.rotate(Math.PI+(RM?0:Math.sin(t*.9)*.03));g.drawImage(TUSK_DEAD,-13,-32);g.restore();
 rect(g,94,90,4,2,BLOOD2);for(let i=0;i<14;i++){const a=hash(i,7,1)*6.28,d=10+hash(i,8,1)*18;rect(g,96+Math.cos(a)*d*1.4|0,100+Math.sin(a)*d*.6|0,1+(i%2),1,i%3?BLOOD:BLOOD2)}
 for(let i=0;i<3;i++){const p=RM?.5:((t*1.6+i/3)%1);rect(g,95+(i%2),92+p*4|0,1,2,BLOOD2)}
 // the one with the long knife, beside him
 g.drawImage(R_KNIFE,112,62);g.drawImage(R_MASK,58,70);
 loinAtPost(g,t);g.drawImage(R_BACK,150,116);rect(g,146,134,24,4,'#3a271a');
 lightPass(g,t);
 letterbox(g,'Ch 4 \u00b7 Midsummer \u00b7 18+','He means to finish the sentence and doesn\u2019t.','The sound the knife makes, Loin will never stop hearing.')}};


/* ================= the playable cutscene ================= */
const MARJ=pig({hide:'#d9a06a',shade:'#b07a40',shirt:'#7a5aa8',pants:'#4a3a5a',apron:true});
const BARNABY=pig({hide:'#b98f6c',shade:'#8f6a4c',shirt:'#3b6ea8',pants:'#2e3448'});
const HESTER=pig({hide:'#e3c09a',shade:'#bf9a74',shirt:'#efe9dc',pants:'#efe9dc',shut:true});
const LOIN_OK=pig({hide:'#e9a2ab',shade:'#c8818d',shirt:'#d7b24a',pants:'#3b4a6b'});
const TUSK_OK=pig({hide:'#a88a76',shade:'#7f6656',shirt:'#5d7044',pants:'#3a3a44',whiskers:true});
function yardBg(){const [c,g]=cv();
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const h=hash(x,y,4);let col=h<.5?'#2f5a34':'#356a3a';if(h>.97)col='#4a8a4a';
  const yard=((x-150)/120)**2+((y-92)/44)**2<1;if(yard)col=h<.12?'#7a5a3c':'#8a6844';
  const lx=210+Math.sin(y/14)*16+(y-110)*.5;if(y>110&&Math.abs(x-lx)<6+(y-110)*.08)col=h<.2?'#6e5034':'#7e5e3e';g.fillStyle=col;g.fillRect(x,y,1,1)}
 // the house, top left
 rect(g,20,4,110,40,'#cfc2a4');for(let y=8;y<44;y+=5)for(let x=20+((y/5)&1)*5;x<130;x+=10)rect(g,x,y,1,4,'#b9ab8c');rect(g,16,0,118,6,'#8f3424');
 for(const wx of [34,104]){rect(g,wx,18,14,11,'#6e4a2c');rect(g,wx+1,19,12,9,'#f2b84a');rect(g,wx+7,19,1,9,'#6e4a2c')}
 rect(g,66,22,14,22,'#5a3a22');rect(g,67,23,12,21,'#f2c879');
 // the barn, top right, the bike against its door
 rect(g,196,0,112,44,'#8a2c22');for(let x=198;x<308;x+=4)rect(g,x,0,1,44,'#6e2219');rect(g,236,14,34,30,'#3a1a14');rect(g,236,14,34,2,'#e8e0d0');
 rect(g,272,32,18,2,'#2a2a30');ell(g,274,38,4,4,'#1a1a20');ell(g,288,38,4,4,'#1a1a20');rect(g,284,28,8,7,'#9a6a48');
 // chairs and the lamp
 for(const [x,y] of [[96,74],[118,70],[140,72],[164,72],[186,76]]){rect(g,x,y,10,8,'#6e4a2c');rect(g,x,y,10,2,'#8a5a34')}
 rect(g,150,58,2,12,'#3a3020');
 return c}
const YARD=yardBg();
function lightAt(g,t,{lamp=true,fire=false,base='#2c3350'}){const [c,l]=cv();l.fillStyle=base;l.fillRect(0,0,W,H);l.globalCompositeOperation='lighter';
 if(lamp){const f=RM?1:1+Math.sin(t*11)*.04;const lg=l.createRadialGradient(151,58,3,150,80,90*f);lg.addColorStop(0,'rgba(255,214,150,1)');lg.addColorStop(.6,'rgba(160,110,70,.5)');lg.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=lg;l.fillRect(0,0,W,H)}
 const hw=l.createRadialGradient(72,40,2,72,40,50);hw.addColorStop(0,'rgba(242,184,74,.6)');hw.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=hw;l.fillRect(0,0,W,H);
 g.save();g.globalCompositeOperation='multiply';g.drawImage(c,0,0);g.restore();
 if(lamp){ell(g,151,58,2,2,'#ffe0a0')}}
function lanterns(g,k,t){for(let i=0;i<12;i++){const p=Math.min(1,Math.max(0,k*1.8-i*.07));const y=184-p*(76-i*5);const lx=210+Math.sin(y/14)*16+(y-110)*.5+((i%2)?4:-4);if(y>182)continue;
  g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(lx,y,0,lx,y,8);gl.addColorStop(0,'rgba(255,245,220,.9)');gl.addColorStop(1,'rgba(255,245,220,0)');g.fillStyle=gl;g.fillRect(lx-8,y-8,16,16);g.restore();rect(g,lx|0,y|0,2,1,'#fff')}}
function drawYard(g,t,st,since){g.drawImage(YARD,0,0);
 const fam=[[BARNABY,94,48],[MARJ,116,44],[TUSK_OK,138,46],[LOIN_OK,162,46],[HESTER,186,52,.75]];
 fam.forEach(([s,x,y,k=1],i)=>{let yy=y;if(st.tuskUp&&s===TUSK_OK)yy=y+8;shadow(g,x+13*k,yy+31*k,8*k,2);g.drawImage(s,x,yy,26*k,32*k)});
 if(st.riders){const pos=[[150,90,1],[118,96],[184,96],[92,100],[212,100],[132,104],[168,104],[66,104],[238,104],[104,106],[198,106],[150,108]];
  pos.forEach(([x,y,lead])=>{shadow(g,x+12,y+34,9,3);g.drawImage(lead?R_BACK:R_MASK,x,y)});
  if(st.gloves){const k=Math.min(4,Math.floor(since*1.6));for(let i=0;i<k;i++)rect(g,166+i*3,104,2,3,'#d8d0c0')}}
 lightAt(g,t,{});
 if(st.lights!=null)lanterns(g,Math.min(1,since/5)*st.lights,t)}

/* ================= action beats ================= */
const seg=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const lerp=(a,b,k)=>a+(b-a)*k;
function actor(g,img,x,y,rot=0,sc=1){if(!rot&&sc===1){g.drawImage(img,x|0,y|0);return}g.save();g.translate(x+img.width/2,y+img.height/2);g.rotate(rot);g.scale(sc,sc);g.drawImage(img,-img.width/2,-img.height/2);g.restore()}
function club(g,hx,hy,ang,len=16){g.save();g.translate(hx,hy);g.rotate(ang);rect(g,-1,-len,3,len,'#a87a4a');rect(g,-1,-len,1,len,'#d8a868');rect(g,-2,-len,5,5,'#7a5434');g.restore()}
function blade(g,hx,hy,ang){g.save();g.translate(hx,hy);g.rotate(ang);rect(g,-1,0,3,5,'#3a2a22');rect(g,-1,-18,3,18,'#c9ccd4');rect(g,0,-18,1,18,'#f4f6fa');g.restore()}
function spray(g,x,y,since,ti,n=16,seed=1,dir=0){const dt=since-ti;if(dt<0)return;for(let i=0;i<n;i++){const a=dir+(hash(i,seed,1)-.5)*2.4,sp=20+hash(i,seed,2)*50,life=Math.min(dt,.45);
 const px=x+Math.cos(a)*sp*life,py=y+Math.sin(a)*sp*life*.6+(dt<.45?0:0);rect(g,px|0,py|0,dt<.45?2:1+(i%2),dt<.45?2:1,i%3?BLOOD2:BLOOD)}}
function pop(g,word,x,y,since,ti,col='#fff3e0'){const dt=since-ti;if(dt<0||dt>.9)return;const k=Math.min(1,dt/.12);g.save();g.globalAlpha=dt<.6?1:1-(dt-.6)/.3;g.font=font(dt<.12?6+k*4|0:10);g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='#05070c';for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[2,2]])g.fillText(word,x+dx,y-dt*10+dy);g.fillStyle=col;g.fillText(word,x,y-dt*10);g.restore()}
function hitFx(since,list){let sh=0,fl=0;for(const ti of list){const d=since-ti;if(d>=0&&d<.3){sh=Math.max(sh,4*(1-d/.3));fl=Math.max(fl,.55*(1-d/.3))}}return {sh,fl}}
const ACT={
 ribs:{hits:[1.1,2.3],draw(g,t,s){
  const k1=seg(s,0,.6),x=lerp(214,176,ease(k1));
  const sw=(ti)=>{const d=s-ti;return d<-.35?-.4:d<0?lerp(-.4,-2.2,(d+.35)/.35):d<.25?lerp(1.2,-.4,d/.25):-.4};
  const ang=s<1.7?sw(1.1):sw(2.3);
  const j=(ti)=>{const d=s-ti;return d>=0&&d<.35?Math.round(-4*(1-d/.35)):0};
  loinAtPost(g,t,j(1.1)+j(2.3),0);
  actor(g,R_MASK,x,84);club(g,x+2,100,ang);
  spray(g,160,104,s,1.1,10,3,Math.PI);spray(g,160,104,s,2.3,14,4,Math.PI);
  pop(g,'CRACK',150,82,s,1.1);pop(g,'CRACK',150,82,s,2.3)}},
 headbutt:{hits:[1.0],draw(g,t,s){
  const lunge=s<1?ease(seg(s,.4,1)):1-ease(seg(s,1,1.5));
  const tx=lerp(40,52,lunge),bk=seg(s,1,1.6),bx=lerp(72,104,ease(bk)),by=lerp(76,58,ease(bk))-Math.sin(bk*Math.PI)*8;
  actor(g,R_MASK,14,80);actor(g,R_MASK,20,110);actor(g,R_MASK,66,106);
  actor(g,R_MASK,bx,by,bk*2.4);if(bk>=1)ell(g,bx+14,by+30,5,2,BLOOD);
  actor(g,TUSK,tx,92);spray(g,74,88,s,1.0,14,5,-.6);pop(g,'THUD',80,72,s,1.0);
  block(g,98,124,false);loinAtPost(g,t)}},
 arm:{hits:[1.2],draw(g,t,s){
  actor(g,R_MASK,14,80);actor(g,R_MASK,20,110);actor(g,R_MASK,100,56,2.4);
  const grab=ease(seg(s,0,.8)),cx=lerp(66,52,grab),cy=lerp(106,100,grab);
  const twist=seg(s,.9,1.2),fall=seg(s,1.2,1.9);
  if(fall<=0){actor(g,R_MASK,cx,cy,twist*.6)}else{g.save();g.translate(lerp(cx,30,fall)+12,lerp(cy,118,fall)+18);g.rotate(lerp(.6,-1.35,fall));g.drawImage(R_ARM,-12,-18);g.restore()}
  if(fall>=1)ell(g,34,134,6,2,BLOOD);
  const laugh=s>2.1&&!RM?Math.round(Math.sin(s*28)):0;actor(g,TUSK,40,92+laugh);
  spray(g,58,104,s,1.2,16,6,1.6);pop(g,'SNAP',58,94,s,1.2);pop(g,'HA',52,80,s,2.2,'#ffd68c');pop(g,'HA HA',70,70,s,2.8,'#ffd68c');
  block(g,98,124,false);loinAtPost(g,t)}},
 club:{hits:[.9,1.5,2.0],draw(g,t,s){
  g.save();g.translate(30,118);g.rotate(-1.35);g.drawImage(R_ARM,-12,-18);g.restore();ell(g,34,134,6,2,BLOOD);actor(g,R_MASK,100,56,2.4);
  const knees=seg(s,1.5,1.8)*7,drag=ease(seg(s,2.6,4.2));
  const tx=lerp(40,84,drag),ty=lerp(92+knees,90,drag);
  const ax=lerp(14,56,drag),ay=lerp(80,78,drag),dx=lerp(20,112,drag),dy=lerp(108,76,drag);
  const swing=(ti)=>{const d=s-ti;return d<-.3?-.3:d<0?lerp(-.3,-2.4,(d+.3)/.3):d<.2?lerp(.9,-.3,d/.2):-.3};
  actor(g,R_MASK,ax,ay);if(drag<=0)club(g,ax+18,ay+16,swing(.9)+.3*(s>1.2?swing(2.0)+.3:0)+1.2);
  actor(g,R_MASK,dx,dy);if(drag<=0)club(g,dx+18,dy+14,swing(1.5)+1.4);
  actor(g,TUSK,tx,ty);
  spray(g,52,96,s,.9,14,7,-.3);spray(g,52,98,s,1.5,18,8,.4);spray(g,52,96,s,2.0,12,9,0);
  pop(g,'CRACK',58,84,s,.9);pop(g,'CRACK',60,86,s,1.5);pop(g,'THUD',56,84,s,2.0);
  actor(g,R_MASK,122,98);block(g,98,124,drag>=1);loinAtPost(g,t)}},
 knife:{hits:[2.9],draw(g,t,s){
  actor(g,R_MASK,56,78);actor(g,TUSK,84,90);actor(g,R_MASK,122,98);block(g,98,124,true);
  g.save();g.translate(30,118);g.rotate(-1.35);g.drawImage(R_ARM,-12,-18);g.restore();ell(g,34,134,6,2,BLOOD);
  const step=ease(seg(s,1.2,1.8)),kx=lerp(112,100,step),ky=lerp(76,66,step);
  actor(g,R_KNIFE,kx,ky);const raise=seg(s,1.8,2.6),strike=seg(s,2.75,2.9);blade(g,kx+20,ky+14,lerp(lerp(0,-2.2,raise),.9,strike));
  spray(g,96,98,s,2.9,26,10,Math.PI*.6);
  loinAtPost(g,t)}}};
function drawBarn(g,t,st){const A=st.act&&ACT[st.act];const fx=A?hitFx(st.since,A.hits):{sh:0,fl:0};
 g.save();if(fx.sh&&!RM)g.translate(Math.round((Math.random()-.5)*fx.sh*2),Math.round((Math.random()-.5)*fx.sh*2));g.drawImage(BG,0,0);
 const hooks=st.tusk==='hook'?[128,192,224]:[96,128,192,224];for(const x of hooks)hook(g,x,8);
 tub(g,262,98,t);
 if(A){A.draw(g,t,st.since);g.drawImage(R_BACK,150,116);rect(g,146,134,24,4,'#3a271a');lightPass(g,t);g.restore();
  if(fx.fl){g.fillStyle=`rgba(200,20,30,${fx.fl})`;g.fillRect(0,0,W,H)}
  if(st.act==='knife'&&st.since>2.95){const k=Math.min(1,(st.since-2.95)/.15);g.fillStyle=`rgba(0,0,0,${k})`;g.fillRect(0,0,W,H)}return}
 if(st.tusk==='drag'||st.tusk==='block'){const jolt=RM?0:Math.round(Math.sin(t*7));g.drawImage(R_MASK,56+jolt,78);g.drawImage(R_MASK,112-jolt,76);g.drawImage(TUSK,84+jolt,90);g.drawImage(R_MASK,122,98);
  if(st.tusk==='block')block(g,98,124,true);else{block(g,98,124,false);g.drawImage(R_MASK,70,102)}
  if(st.arm){g.save();g.translate(40,128);g.rotate(-1.35);g.drawImage(R_ARM,-12,-18);g.restore();ell(g,44,134,5,2,BLOOD)}}
 else if(st.tusk==='hook'){HOOK_BODY(g,t,st.since)}
 else{block(g,98,124,false);g.drawImage(R_MASK,60,74);g.drawImage(R_MASK,214,60)}
 if(st.loin==='post')loinAtPost(g,t);
 g.drawImage(R_BACK,150,116);rect(g,146,134,24,4,'#3a271a');
 lightPass(g,t);g.restore()}
function HOOK_BODY(g,t,since){block(g,92,112,true);
 const k=RM?1:Math.min(1,since/9);ell(g,96,96,8+k*10,3+k*4,BLOOD3);ell(g,96,95,6+k*8,2+k*3,BLOOD);ell(g,93,94,3+k*3,1+k,BLOOD2);rect(g,96,75,1+k*60|0,2,BLOOD);
 rect(g,95,38,2,10,'#8a8f98');g.save();g.translate(96,50);g.scale(1.3,1.3);g.rotate(Math.PI+(RM?0:Math.sin(t*.9)*.03));g.drawImage(TUSK_DEAD,-13,-32);g.restore();
 for(let i=0;i<14;i++){const a=hash(i,7,1)*6.28,d=10+hash(i,8,1)*18;rect(g,96+Math.cos(a)*d*1.4|0,100+Math.sin(a)*d*.6|0,1+(i%2),1,i%3?BLOOD:BLOOD2)}
 for(let i=0;i<3;i++){const p=RM?.5:((t*1.6+i/3)%1);rect(g,95+(i%2),92+p*4|0,1,2,BLOOD2)}
 g.drawImage(R_KNIFE,112,62);g.drawImage(R_MASK,58,70)}
function wrapText(g,s,w){g.font=font(7);const out=[];let line='';for(const word of s.split(' ')){const tryL=line?line+' '+word:word;if(g.measureText(tryL).width>w&&line){out.push(line);line=word}else line=tryL}if(line)out.push(line);return out}
const SPK={Tusker:'#5d7044',Loin:'#c8818d',Leader:'#2a2d36',Rider:'#2a2d36',Marjoram:'#7a5aa8'};
const STEPS=[
 {s:'yard',n:'Midsummer night. The shortest night of the year, and the Lowfield family is sitting up in the yard for it.'},
 {s:'yard',who:'Tusker',n:'Bad luck to sleep through midsummer. Everyone knows that. Hester. Hester? Oh, for fuck\u2019s sake.'},
 {s:'yard',who:'Marjoram',n:'Leave her. She rode further than you today.'},
 {s:'yard',lights:1,n:'Then the lights come up the lane.'},
 {s:'yard',lights:1,n:'Twelve of them. No hurry.'},
 {s:'yard',riders:1,n:'Twelve riders in black, in the Hogfather\u2019s iron masks. No colours. No banners.'},
 {s:'yard',riders:1,gloves:1,n:'Their leader gets off his bike and takes his gloves off, one finger at a time.'},
 {s:'yard',riders:1,gloves:1,who:'Leader',n:'The Family has come to collect.'},
 {s:'yard',riders:1,gloves:1,tuskUp:1,who:'Tusker',n:'The fuck you have. That debt\u2019s paid. Get off my yard.'},
 {s:'yard',riders:1,gloves:1,tuskUp:1,who:'Leader',n:'It is paid. I\u2019m not here for the debt. I\u2019m here for the receipt.'},
 {s:'yard',riders:1,gloves:1,tuskUp:1,n:'Nobody says anything. Marjoram doesn\u2019t look at the bike against the barn door.'},
 {s:'barn',n:'They light the fire under the scalding tub first. That\u2019s how Loin knows.',cut:1},
 {s:'barn',loin:'post',n:'They tie him to the post under the hooks, facing the door.'},
 {s:'barn',act:'ribs',n:'They break two of his ribs so he won\u2019t pull at the rope.'},
 {s:'barn',loin:'post',who:'Rider',n:'You\u2019re going to watch.'},
 {s:'barn',loin:'post',who:'Leader',n:'Where does your mother keep her papers?'},
 {s:'barn',loin:'post',who:'Loin',n:'I don\u2019t know. I swear I don\u2019t fucking know. Please.'},
 {s:'barn',loin:'post',who:'Leader',n:'That\u2019s a shame.'},
 {s:'barn',act:'headbutt',n:'They take Tusker first, because he fights. It takes four of them.'},
 {s:'barn',act:'arm',n:'He breaks one rider\u2019s arm on the way to the block, and laughs about it, bleeding.'},
 {s:'barn',act:'club',n:'They beat him to his knees with their clubs and drag him to the block.'},
 {s:'barn',loin:'post',tusk:'block',arm:1,who:'Tusker',n:'Look at me, son. Not at them. Look at me.'},
 {s:'barn',loin:'post',tusk:'block',arm:1,who:'Tusker',n:'The lane. The bend at the bottom. You go into it like you\u2019re not scared of it, and you never were.'},
 {s:'barn',act:'knife',who:'Tusker',n:'Best descender of the three of you. I never said so. I should have said\u2014'},
 {s:'barn',loin:'post',tusk:'hook',lb:['He means to finish the sentence and doesn\u2019t.','']},
 {s:'barn',loin:'post',tusk:'hook',lb:['They hang him from the first hook.','The sound the knife makes, Loin will never stop hearing.']},
 {s:'barn',loin:'post',tusk:'hook',who:'Leader',n:'Where is the receipt?'},
 {s:'end',lb:['To be continued: Marjoram, then Hester.','Drawn once Ray okays this one.']}];
const pc=document.getElementById('cv-play');
if(pc){const pg=pc.getContext('2d');let i=0,at=performance.now()/1000,running=false;
 const shown=()=>{const st=STEPS[i];if(!st.n)return Infinity;return (performance.now()/1000-at)*70};
 function go(d,force){const st=STEPS[i];if(d>0&&!force&&st.n&&shown()<st.n.length){at=-1e9;return}i=Math.max(0,Math.min(STEPS.length-1,i+d));at=performance.now()/1000;cnt()}
 function cnt(){const el=document.getElementById('play-count');if(el)el.textContent=`${i+1} / ${STEPS.length}`}
 function draw(t){const st=STEPS[i],since=performance.now()/1000-at;pg.imageSmoothingEnabled=false;
  if(st.s==='yard')drawYard(pg,t,st,since);else if(st.s==='barn')drawBarn(pg,t,{...st,since});else{rect(pg,0,0,W,H,'#05070d')}
  if(st.cut&&since<.6){pg.fillStyle=`rgba(0,0,0,${1-since/.6})`;pg.fillRect(0,0,W,H)}
  txt(pg,'Ch 4 \u00b7 Midsummer \u00b7 18+',6,4,'#9aadc4',5);
  if(st.lb){letterbox(pg,'Ch 4 \u00b7 Midsummer \u00b7 18+',st.lb[0],st.lb[1]);if(st.s==='end'){txt(pg,'Click to start again',W/2,70,'#77c3ff',6,'center')}return}
  const lines=wrapText(pg,st.n,292),n=Math.floor(RM?1e9:shown());let left=n;const y=134;
  if(st.who){panel(pg,4,y,312,44,'rgba(248,246,236,.97)','#111d36','rgba(255,255,255,.9)');panel(pg,10,y-7,st.who.length*6+12,12,SPK[st.who]||'#2a2d36','#111d36');txt(pg,st.who,16,y-4,'#fff',6)}
  else panel(pg,4,y,312,44,'rgba(11,14,24,.94)','#4c5d75');
  lines.slice(0,3).forEach((s,k)=>{const part=s.slice(0,Math.max(0,left));left-=s.length+1;txt(pg,part,12,y+8+k*11,st.who?NIGHT:'#eff4fa',7)});
  if(n>=st.n.length&&Math.floor(t*2)%2===0)poly(pg,[[302,y+36],[310,y+36],[306,y+41]],st.who?NIGHT:'#eff4fa')}
 window.__playFrame=draw;
 pc.addEventListener('click',()=>{if(i===STEPS.length-1){i=0;at=performance.now()/1000;cnt()}else go(1)});
 pc.addEventListener('keydown',e=>{if([' ','Enter','ArrowRight'].includes(e.key)){e.preventDefault();if(i===STEPS.length-1){i=0;at=performance.now()/1000;cnt()}else go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
 document.getElementById('play-back')?.addEventListener('click',()=>{go(-1);pc.focus()});
 document.getElementById('play-next')?.addEventListener('click',()=>{if(i===STEPS.length-1){i=0;at=performance.now()/1000;cnt()}else go(1,true);pc.focus()});
 const firstAct=STEPS.findIndex(x=>x.act)-1;document.getElementById('play-fight')?.addEventListener('click',()=>{i=Math.max(0,firstAct);at=performance.now()/1000;cnt();pc.focus()});document.getElementById('play-replay')?.addEventListener('click',()=>{at=performance.now()/1000;pc.focus()});document.getElementById('play-restart')?.addEventListener('click',()=>{i=0;at=performance.now()/1000;cnt();pc.focus()});
 cnt();window.__play={go,get i(){return i},steps:STEPS};}
const shots=[['cv-tusk1',BLOCK],['cv-tusk2',HOOK]].map(([id,s])=>{const el=document.getElementById(id);return el&&{el,g:el.getContext('2d'),s}}).filter(Boolean);
let on=false;
function frame(t){if(window.__playFrame)window.__playFrame(t);for(const o of shots){o.g.imageSmoothingEnabled=false;o.s.draw(o.g,t)}}
function start(){if(on)return;on=true;frame(9);if(RM)return;let last=0;const loop=ts=>{if(ts-last>80){last=ts;frame(ts/1000)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
// 18+: nothing is drawn until the reader says yes here (or already did on the story page).
const gate=document.getElementById('tusk-gate'),wrap=document.getElementById('tusk-scenes');
function reveal(){try{localStorage.setItem('draft.story.18','y')}catch(e){}if(gate)gate.hidden=true;if(wrap)wrap.hidden=false;
 (document.fonts&&document.fonts.load?document.fonts.load('8px "Press Start 2P"').catch(()=>{}):Promise.resolve()).then(start,start)}
document.getElementById('tusk-yes')?.addEventListener('click',reveal);
}
