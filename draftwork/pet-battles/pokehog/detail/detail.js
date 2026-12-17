/* Midsummer, beat 1 ("Look at me, son"), drawn richer. One renderer, two scales:
   S=1 is the game's 320x180 with more frames, dithered light, particles and rim light;
   S=1.5 is 480x270, where the same scene gets room for faces and kit details.
   The 320x180 version also draws Tusker's portrait at double resolution (the hybrid). 18+. */
{
const NIGHT='#111d36',BLOOD='#8a0f16',BLOOD2='#b5161f',BLOOD3='#4a070b';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hash=(x,y,s=0)=>{const n=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return n-Math.floor(n)};
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
function cv(w,h){const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);const g=c.getContext('2d');g.imageSmoothingEnabled=false;return [c,g]}
function outline(c,col=NIGHT){const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h),a=d.data,[r,gg,b]=rgb(col);
 for(let i=3;i<a.length;i+=4)a[i]=a[i]>110?255:0;
 const solid=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&a[(y*w+x)*4+3]===255,mark=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!solid(x,y)&&(solid(x-1,y)||solid(x+1,y)||solid(x,y-1)||solid(x,y+1)))mark.push((y*w+x)*4);
 for(const i of mark){a[i]=r;a[i+1]=gg;a[i+2]=b;a[i+3]=255}g.putImageData(d,0,0);return c}
/* rim light: the edge pixels facing the lantern get lighter */
function rim(c,dx,dy,col='rgba(255,226,170,.55)'){const g=c.getContext('2d'),w=c.width,h=c.height,a=g.getImageData(0,0,w,h).data;
 g.fillStyle=col;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(a[i+3]<255)continue;const nx=x+dx,ny=y+dy;
  const out=nx<0||ny<0||nx>=w||ny>=h||a[(ny*w+nx)*4+3]<255;const isLine=a[i]===17&&a[i+1]===29&&a[i+2]===54;if(out&&!isLine)continue;
  if(!isLine){const nx2=x-dx,ny2=y-dy;if(nx2>=0&&ny2>=0&&nx2<w&&ny2<h&&a[(ny2*w+nx2)*4+3]===255){const j=(ny2*w+nx2)*4;if(a[j]===17&&a[j+1]===29&&a[j+2]===54)g.fillRect(x,y,1,1)}}}return c}

function make(S){
 const P=v=>Math.round(v*S);
 const K={S,P,
  rect(g,x,y,w,h,col){g.fillStyle=col;const X=P(x),Y=P(y);g.fillRect(X,Y,Math.max(1,P(x+w)-X),Math.max(1,P(y+h)-Y))},
  px(g,x,y,col){g.fillStyle=col;g.fillRect(P(x),P(y),1,1)},
  ell(g,cx,cy,rx,ry,col){g.fillStyle=col;const CX=cx*S,CY=cy*S,RX=rx*S,RY=ry*S;for(let y=-Math.round(RY);y<=Math.round(RY);y++){const w=Math.round(RX*Math.sqrt(Math.max(0,1-(y*y)/(RY*RY))));g.fillRect(Math.round(CX-w),Math.round(CY+y),w*2+1,1)}},
  dith(g,cx,cy,rx,ry,col,lvl=.5){g.fillStyle=col;const CX=cx*S,CY=cy*S,RX=rx*S,RY=ry*S;for(let y=-Math.round(RY);y<=Math.round(RY);y++){const w=Math.round(RX*Math.sqrt(Math.max(0,1-(y*y)/(RY*RY))));for(let x=-w;x<=w;x++){const X=Math.round(CX+x),Y=Math.round(CY+y);if(BAYER[(Y&3)*4+(X&3)]<lvl)g.fillRect(X,Y,1,1)}}},
  poly(g,pts,col){g.fillStyle=col;g.beginPath();g.moveTo(pts[0][0]*S,pts[0][1]*S);for(const p of pts.slice(1))g.lineTo(p[0]*S,p[1]*S);g.closePath();g.fill()},
  cv(w,h){return cv(w*S,h*S)}};
 return K}

/* ---------- people ---------- */
function pig(K,o,fr=0){const {S,rect,ell,dith,poly,px}=K;const [c,g]=K.cv(26,33);const hide=o.hide,sh=o.shade,hi=S>1.2;const b=fr%2?1/S:0; // breath: chest rises a pixel
 rect(g,8,25,4,5,o.pants);rect(g,14,25,4,5,o.pants);rect(g,7,29,5,2,'#2a2a3a');rect(g,14,29,5,2,'#2a2a3a');
 if(hi){rect(g,9,29,1,1,'#55556a');rect(g,15,29,1,1,'#55556a');rect(g,11,25,1,5,'rgba(0,0,0,.25)');rect(g,17,25,1,5,'rgba(0,0,0,.25)')}
 ell(g,13,22-b,8,5,o.shirt);dith(g,16,23-b,6,4,'rgba(10,14,30,.55)',.5);
 if(hi){rect(g,13,18-b,1,8,'rgba(0,0,0,.2)');for(const y of [19,21,23])px(g,13.5,y-b,'#e8dcc0');rect(g,7,20-b,3,1,'rgba(255,255,255,.18)')}
 ell(g,4,22-b,2,3,hide);ell(g,22,22-b,2,3,hide);
 if(o.apron){rect(g,9,19,9,8,'#e8e2d2');rect(g,9,19,9,1,'#c8bfa8')}
 poly(g,[[4,9],[5,0],[11,6]],hide);poly(g,[[15,6],[21,0],[22,9]],hide);
 if(hi){poly(g,[[5.5,7],[6,2.5],[9.5,6]],'#c98a8f');poly(g,[[16.5,6],[20,2.5],[20.5,7]],'#c98a8f')}
 ell(g,13,13,9,8,hide);dith(g,17,16,7,5,sh,.5);rect(g,6,4,2,3,sh);rect(g,19,4,2,3,sh);
 ell(g,9,9,4,2,'rgba(255,255,255,.22)');
 ell(g,13,16,4,2.4,sh);ell(g,13,15.6,3.4,1.6,o.snout||hide);
 rect(g,11,16,1,1,'#5a2a3a');rect(g,15,16,1,1,'#5a2a3a');
 if(hi){rect(g,10.5,15.5,1.5,1.5,'#3a1a26');rect(g,14.5,15.5,1.5,1.5,'#3a1a26');rect(g,12,14.6,2,.7,'rgba(255,255,255,.35)')}
 const blink=o.blinkAt!=null&&fr===o.blinkAt;
 if(o.shut||blink){rect(g,7,12,4,1,NIGHT);rect(g,16,12,4,1,NIGHT)}
 else{rect(g,8,10.5,2,3,NIGHT);rect(g,17,10.5,2,3,NIGHT);px(g,8,10.5,'#fff');px(g,17,10.5,'#fff');
  if(hi){rect(g,7,9,4,.7,o.brow||sh);rect(g,16,8.6,4,.7,o.brow||sh)}}
 if(o.whiskers){rect(g,4,16,3,1,'#e8e0d0');rect(g,19,16,3,1,'#e8e0d0');rect(g,10,19,7,2,'#d8d0c0');if(hi){rect(g,3,17.5,3,.7,'#e8e0d0');rect(g,20,17.5,3,.7,'#e8e0d0');rect(g,9,18,1,3,'#f4efe4');rect(g,17,18,1,3,'#f4efe4')}}
 if(o.hurt){rect(g,12,18,3,3,BLOOD2);rect(g,13,21,1,4,BLOOD);rect(g,18,9,3,2,'#7a3a5a');if(hi){rect(g,18.5,9.5,2,1,'#5a2a4a');rect(g,6,6,2,1,'#7a3a5a')}}
 if(o.bleed){rect(g,6,7,3,2,BLOOD2);rect(g,7,9,1,3,BLOOD);rect(g,14,20,6,2,BLOOD);rect(g,16,22,2,3,BLOOD2);rect(g,9,23,3,2,BLOOD);if(hi){rect(g,6.5,7,1,1,'#ff5a5a');rect(g,18,24,1,3,BLOOD3)}}
 outline(c);rim(c,-1,0);return c}
function rider(K,o={},fr=0){const {S,rect,ell,dith,px}=K;const [c,g]=K.cv(24,37);const hi=S>1.2;const sway=fr%3===1?1/S:0;
 ell(g,12,28,9,8,'#0c0f18');dith(g,15,29,6,7,'#1a2132',.35);rect(g,6,31,4,6,'#0c0f18');rect(g,14,31,4,6,'#0c0f18');
 ell(g,12,19+sway,9,7,'#131826');ell(g,12,10+sway,7,7,'#161b28');
 if(hi){rect(g,4,22,16,1.2,'#2a2216');rect(g,11,21.6,2,2,'#8a7a4a');for(const x of [7,10,14,17])rect(g,x,14,1,12,'rgba(255,255,255,.05)')}
 if(o.back){ell(g,12,9+sway,6,5,'#0e121d');rect(g,7,4+sway,10,2,'#454a55');if(hi){for(const x of [8,11,14])px(g,x,4.6+sway,'#8a909c')}}
 else{const y=sway;rect(g,7,6+y,11,10,'#6a707c');dith(g,12,11+y,5,5,'#4a505c',.45);rect(g,7,6+y,11,1,'#b4bcc8');rect(g,7,6+y,1,10,'#9aa2b0');rect(g,17,7+y,1,9,'#454a55');
  rect(g,8,9+y,4,2,'#000');rect(g,13,9+y,4,2,'#000');rect(g,11,12+y,2,3,'#3a3f4a');px(g,8,7+y,'#d8dee8');px(g,16,7+y,'#d8dee8');
  if(hi){for(const [x,yy] of [[8,14],[16,14],[8,7],[16,7]])rect(g,x,yy+y,.8,.8,'#e8eef8');rect(g,9,9.6+y,1,.6,'#ff6a5a');rect(g,14,9.6+y,1,.6,'#ff6a5a');rect(g,7,15.5+y,11,.7,'#30353f')}}
 if(o.knife){rect(g,20,15,2,6,'#3a2a22');rect(g,20,3,2,12,'#c9ccd4');rect(g,21,3,1,12,'#f4f6fa');rect(g,20,9,2,5,BLOOD2)}
 if(o.arm){rect(g,15,18,7,3,'#131826');rect(g,19,20,4,2,'#d8d0c0');rect(g,20,22,2,2,BLOOD2)}
 if(o.blood){rect(g,4,21,3,4,BLOOD);rect(g,15,25,4,3,BLOOD)}
 outline(c,'#05070c');rim(c,-1,0,'rgba(170,190,230,.35)');return c}

/* ---------- the barn ---------- */
function barn(K,W,H){const {S,rect,ell,dith,px}=K;const [c,g]=cv(W*S,H*S);const w=W*S,h=H*S;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const uy=y/S,ux=x/S,row=(uy/7|0),seam=(y%Math.round(7*S))===0,joint=Math.round(((ux+row*37)%64)*S)===0;
  const grain=Math.sin(ux*.9+row*3+Math.sin(uy*1.7+row)*2.5);let col=seam||joint?'#2b1d14':(row%2?'#5a3e2a':'#634430');
  if(!seam&&!joint&&grain>.86)col=row%2?'#4f3624':'#573b28';const hh=hash(x,y,3);if(hh<.05)col='#4e3524';if(hh>.985)col='#6e4c36';
  if(!seam&&(y%Math.round(7*S))===1)col=row%2?'#664831':'#6f4e37';g.fillStyle=col;g.fillRect(x,y,1,1)}
 for(let i=0;i<300;i++){const x=hash(i,1,2)*W,y=40+hash(i,2,2)*110;rect(g,x,y,1.5+(i%3),.8,i%2?'#b89a52':'#9a7e40');if(S>1.2&&i%4===0)rect(g,x+.5,y-.6,1,.6,'#d8bb6e')}
 dith(g,94,104,22,9,'rgba(40,8,10,.6)',.5);dith(g,104,62,15,6,'rgba(40,8,10,.5)',.4);
 for(let x=60;x<246;x+=1)rect(g,x,74,1,3,'#1a120d');rect(g,60,74,186,1,'#3b2a1e');rect(g,60,77,186,.6,'#4a3626');
 for(let x=0;x<W;x+=6){rect(g,x,0,6,30,(x/6)%2?'#3e2b1e':'#452f21');rect(g,x,0,1,30,'#24180f');for(const y of [6,20]){px(g,x+3,y,'#7a7f88')}
  for(let y=0;y<30;y+=3)if(hash(x,y,9)>.7)rect(g,x+1+hash(x,y,8)*4,y,1.5,.6,'#33241a')}
 rect(g,0,28,W,3,'#24180f');
 rect(g,18,6,40,3,'#2a1c12');for(let i=0;i<5;i++){const x=22+i*7;rect(g,x,9,2,4,'#3a2a22');if(i!==1&&i!==3){rect(g,x,13,2,12-(i%2)*3,'#9aa0aa');rect(g,x,13,1,12-(i%2)*3,'#dfe3ea')}}
 rect(g,30,32,262,6,'#3a271a');rect(g,30,32,262,1,'#5e432e');rect(g,30,37,262,1,'#1c130c');for(let x=34;x<290;x+=11)rect(g,x,34,4,.7,'#2e1f14');
 return c}
function hook(K,g,x,len,t){const {rect,px,S}=K;const sw=RM?0:Math.sin(t*1.3+x)*.6;for(let y=38;y<38+len;y+=2){px(g,x+sw*(y-38)/len,y,'#8a8f98');if(S>1.2)px(g,x+sw*(y-38)/len+.7,y+1,'#5a5f68')}
 const e=x+sw;rect(g,e-1,38+len,3,1,'#b4bac4');rect(g,e+1,38+len,1,3,'#b4bac4');rect(g,e-1,40+len,1,2,'#b4bac4')}
function block(K,g,x,y,t){const {rect,ell,dith}=K;dith(g,x,y+8,16,4,'rgba(5,6,12,.7)',.6);ell(g,x,y+4,13,7,'#4a3020');ell(g,x,y,13,7,'#7a5434');ell(g,x,y,10,5,'#8e6640');ell(g,x,y,6,3,'#7a5434');ell(g,x,y,3,1.4,'#6a4630');
 ell(g,x+2,y,8,4,BLOOD);ell(g,x+4,y-1,4,2,BLOOD2);rect(g,x+9,y+3,2,6,BLOOD);rect(g,x-11,y+2,1,4,BLOOD);ell(g,x+5,y-1.5,1.5,.8,'#ff5a5a');
 const d=RM?.4:(t*.7)%1;rect(g,x+9.5,y+9+d*6,1,1.5,BLOOD2);ell(g,x+10,y+16,2+d,.8,BLOOD3);
 rect(g,x-4,y-9,9,7,'#aab0ba');rect(g,x-4,y-9,9,1,'#e8ecf2');rect(g,x-4,y-3,9,1,'#7a808a');rect(g,x+5,y-7,6,2,'#3a2a22');rect(g,x-3,y-7,2,1,BLOOD2)}
function fire(K,g,x,y,t){const {rect}=K;for(let i=0;i<11;i++){const fx=x-18+i*3.4,ph=t*9+i*1.7,fl=5+Math.sin(ph)*2.2+Math.sin(ph*2.3)*1;rect(g,fx,y+14-fl,3,fl,i%2?'#ff9a2e':'#ffcf5a');rect(g,fx+.8,y+14-fl*.6,1.4,fl*.6,'#fff2c0');rect(g,fx,y+14-fl-1.2,1.4,1.2,'#e0501e')}
 rect(g,x-20,y+14,40,2,'#2a1a10');for(let i=0;i<5;i++)rect(g,x-16+i*7,y+13,5,1.4,'#5a2a14')}
function embers(K,g,x,y,t){const {rect}=K;for(let i=0;i<14;i++){const p=RM?hash(i,3,3):((t*.35+hash(i,1,7))%1);const ex=x-14+hash(i,2,7)*28+Math.sin(p*9+i)*4,ey=y+10-p*70;rect(g,ex,ey,1,1,p<.5?'#ffcf5a':p<.8?'#ff7a2e':'#7a2a14')}}
function tub(K,g,x,y,t){const {ell,dith,rect}=K;dith(g,x,y+12,23,5,'rgba(5,6,12,.7)',.6);ell(g,x,y+4,20,10,'#3a3d44');ell(g,x,y,20,10,'#5a5e68');ell(g,x-6,y-4,8,3,'#7a7e88');ell(g,x,y,16,7,'#2a2d33');ell(g,x,y,15,6,'#3d3a36');
 const bub=RM?0:Math.floor(t*4)%3;for(let i=0;i<4;i++)ell(g,x-8+i*5+(bub===i%3?1:0),y-1+(i%2),1.2,.8,'#6a6258');
 for(let i=0;i<7;i++){const p=RM?i/7:((t*.35+i/7)%1);dith(g,x-10+i*3.5+Math.sin(p*5+i)*4,y-4-p*34,2+p*5,1+p*2.5,'#dcdce4',.55-p*.5)}}
function dust(K,g,t,lx,ly){const {rect}=K;for(let i=0;i<26;i++){const ph=hash(i,4,4);const p=RM?ph:((t*.05+ph)%1);const x=lx-40+hash(i,5,4)*80+Math.sin(t*.6+i)*3,y=ly+8+p*90;const a=Math.max(0,1-Math.abs(x-lx)/42)*(1-p*.6);if(a>.15)rect(g,x,y,1/K.S*(K.S>1.2?1.5:1),1/K.S*(K.S>1.2?1.5:1),`rgba(255,236,190,${a*.8})`)}}

/* the dithered light: lantern (it swings) and the fire, quantised with a Bayer matrix */
function light(K,g,W,H,t,lx,ly){const S=K.S,w=W*S|0,h=H*S|0,img=g.getImageData(0,0,w,h),a=img.data;const fl=RM?1:1+Math.sin(t*11)*.05+Math.sin(t*3.7)*.04;
 const FX=262*S,FY=104*S,LX=lx*S,LY=(ly+38)*S,R1=110*S*fl,R2=62*S*fl;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;
  const d1=Math.hypot(x-LX,(y-LY)*1.15)/R1,d2=Math.hypot(x-FX,(y-FY)*1.3)/R2;
  const l1=Math.max(0,1-d1),l2=Math.max(0,1-d2)*.9;let L=.2+l1*l1*1.1+l2*l2*.9;
  const q=Math.floor(L*8+BAYER[(y&3)*4+(x&3)])/8; // posterise in eighths, dithered
  const warmF=l2/(l1+l2+.001);
  a[i]=Math.min(255,a[i]*q*(1.05+warmF*.12)+ (q>.9?6:0));a[i+1]=Math.min(255,a[i+1]*q*(.97-warmF*.05));a[i+2]=Math.min(255,a[i+2]*(q*.82+.14*(1-q)))}
 g.putImageData(img,0,0)}

/* portrait: Tusker's face, drawn at its own resolution (n px across) */
function portrait(n,t){const [c,g]=cv(n,n);const u=n/40;const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x*u),Math.round(y*u),Math.max(1,Math.round(w*u)),Math.max(1,Math.round(h*u)))};
 const E=(cx,cy,rx,ry,col)=>{g.fillStyle=col;for(let y=-Math.round(ry*u);y<=Math.round(ry*u);y++){const w=Math.round(rx*u*Math.sqrt(Math.max(0,1-(y*y)/((ry*u)**2))));g.fillRect(Math.round(cx*u-w),Math.round(cy*u+y),w*2+1,1)}};
 const D=(cx,cy,rx,ry,col,lvl)=>{g.fillStyle=col;for(let y=-Math.round(ry*u);y<=Math.round(ry*u);y++){const w=Math.round(rx*u*Math.sqrt(Math.max(0,1-(y*y)/((ry*u)**2))));for(let x=-w;x<=w;x++){const X=Math.round(cx*u+x),Y=Math.round(cy*u+y);if(BAYER[(Y&3)*4+(X&3)]<lvl)g.fillRect(X,Y,1,1)}}};
 R(0,0,40,40,'#2a1c14');D(20,18,26,22,'#5a3a24',.5);
 const hide='#a88a76',sh='#7f6656',dk='#5e4a3e';
 g.fillStyle=hide;g.beginPath();g.moveTo(5*u,14*u);g.lineTo(6*u,2*u);g.lineTo(15*u,9*u);g.fill();g.beginPath();g.moveTo(25*u,9*u);g.lineTo(34*u,2*u);g.lineTo(35*u,14*u);g.fill();
 g.fillStyle='#8a5a5a';g.beginPath();g.moveTo(7.5*u,11*u);g.lineTo(8*u,5*u);g.lineTo(13*u,9.5*u);g.fill();
 E(20,22,15,14,hide);D(25,26,12,10,sh,.5);D(27,29,8,6,dk,.35);E(14,14,5,3,'rgba(255,240,220,.25)');
 R(9,32,22,6,'#5d7044');D(24,35,8,3,'#3e4b2e',.5);
 const talk=RM?0:(Math.floor(t*7)%3);
 E(20,26,8,5,sh);E(20,25.4,7,4,'#c0a08c');R(16,25,2,2,'#3a1a26');R(22,25,2,2,'#3a1a26');R(17,23.4,4,.8,'rgba(255,255,255,.35)');
 R(15,30.5,10,1+talk*.9,'#2a0c10');if(talk)R(16,31,8,talk*.6,'#7a2a30');
 R(13,29,2,4,'#f4efe4');R(25,29,2,4,'#f4efe4');R(13,29,1,1,'#ffffff');
 for(const [y,dx] of [[24,0],[26,1]]){R(3+dx,y,7,.6,'#e8e0d0');R(30-dx,y,7,.6,'#e8e0d0')}
 E(13,17,3,3.2,'#f4efe4');E(27,17,3,3.2,'#f4efe4');E(13.6,17.4,1.7,2.2,'#3a2418');E(27.6,17.4,1.7,2.2,'#3a2418');R(13,16,1,1,'#ffffff');R(27,16,1,1,'#ffffff');
 R(9,12.6,8,1.2,dk);R(23,12.2,8,1.2,dk);R(10,13.6,6,.6,'#6a5446');
 R(10,20,2,3,'#9ad0ff');R(10.4,23,1,1,'#9ad0ff');// a tear, he'd deny it
 R(28,8,4,2,BLOOD2);R(29,10,1.2,5,BLOOD);R(30,15,1,2,BLOOD3);R(22,33,5,2,BLOOD);R(6,20,3,1.2,'#6a3a4a');
 const lf=RM?1:.9+Math.sin(t*11)*.06;const lg=g.createRadialGradient(4*u,4*u,1,4*u,4*u,30*u*lf);lg.addColorStop(0,'rgba(255,214,150,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(0,0,n,n);
 g.fillStyle=NIGHT;g.fillRect(0,0,n,1);g.fillRect(0,n-1,n,1);g.fillRect(0,0,1,n);g.fillRect(n-1,0,1,n);g.fillStyle='#c9a86a';g.fillRect(1,1,n-2,1);g.fillRect(1,1,1,n-2);
 return c}

function font(px){return `${px}px "Press Start 2P", monospace`}
function txt(g,s,x,y,col,px){g.font=font(px);g.textBaseline='top';g.textAlign='left';g.fillStyle=col;g.fillText(s,x,y)}
function panel(g,x,y,w,h,fill,edge,k=1){g.fillStyle=fill;g.fillRect(x+2*k,y,w-4*k,h);g.fillRect(x,y+2*k,w,h-4*k);g.fillRect(x+k,y+k,w-2*k,h-2*k);
 g.fillStyle=edge;g.fillRect(x+2*k,y,w-4*k,k);g.fillRect(x+2*k,y+h-k,w-4*k,k);g.fillRect(x,y+2*k,k,h-4*k);g.fillRect(x+w-k,y+2*k,k,h-4*k)}

/* ---------- a scene at a scale ---------- */
function scene(S){const K=make(S),W=320,H=180;const BG=barn(K,W,H);const F=4; // frames for breath and sway
 const L=[0,1,2,3].map(f=>pig(K,{hide:'#e9a2ab',shade:'#c8818d',shirt:'#d7b24a',pants:'#3b4a6b',hurt:true,blinkAt:3,brow:'#b06a78'},f));
 const T=[0,1,2,3].map(f=>pig(K,{hide:'#a88a76',shade:'#7f6656',shirt:'#5d7044',pants:'#3a3a44',whiskers:true,bleed:true,brow:'#6a5446',snout:'#b89a86'},f));
 const M=[0,1,2].map(f=>rider(K,{},f)),B=[0,1,2].map(f=>rider(K,{back:true},f)),A=rider(K,{arm:true},0);
 const [buf,g]=cv(W*S,H*S);
 return {S,buf,draw(t){const fr=RM?0:Math.floor(t*2.2)%F,fr3=RM?0:Math.floor(t*1.6)%3;const D=(img,x,y)=>g.drawImage(img,Math.round(x*S),Math.round(y*S));
  const lsw=RM?0:Math.sin(t*1.1)*5;const lx=150+lsw,ly=6;
  g.drawImage(BG,0,0);for(const x of [96,128,192,224])hook(K,g,x,8,t);
  fire(K,g,262,98,t);tub(K,g,262,98,t);
  const jolt=RM?0:Math.round(Math.sin(t*7));
  D(M[fr3],56+jolt,78);D(M[(fr3+1)%3],112-jolt,76);D(T[fr],84+jolt,90);D(M[(fr3+2)%3],122,98);
  block(K,g,98,124,t);g.save();g.translate(40*S,128*S);g.rotate(-1.35);g.drawImage(A,-12*S,-18*S);g.restore();K.ell(g,44,134,5,2,BLOOD);
  // Loin at the post: shaking, a tear running
  K.rect(g,158,38,6,88,'#4a3222');K.rect(g,158,38,1,88,'#6e4c36');if(S>1.2)for(let y=44;y<124;y+=9)K.rect(g,161,y,1.5,.7,'#3a2618');
  D(B[fr3],149,64);const shake=RM?0:(Math.sin(t*23)>.6?1/S:0);K.dith(g,161,126,11,3,'rgba(5,6,12,.7)',.6);D(L[fr],148+shake,92);
  const tp=RM?.5:((t*.5)%1);K.rect(g,156,104+tp*8,.8,1.2,'#9ad0ff');
  for(const y of [105,113,119]){K.rect(g,148,y,26,2,'#8a6a3a');K.rect(g,148,y,26,.7,'#b8955a');if(S>1.2)for(let x=149;x<174;x+=2.5)K.rect(g,x,y+.6,1,.6,'#6a4a22')}
  K.rect(g,158,90,6,4,'#131826');
  D(B[0],150,116);K.rect(g,146,134,24,4,'#3a271a');K.rect(g,170,130,4,3,'#0c0f18');K.rect(g,176,131,4,3,'#0c0f18');
  // the lantern on its rope
  g.strokeStyle='#3a3020';g.lineWidth=Math.max(1,S*.8|0);g.beginPath();g.moveTo(150*S,38*S);g.lineTo(lx*S,(ly+38)*S);g.stroke();
  K.rect(g,lx-1.5,ly+38,3,4,'#3a3020');K.ell(g,lx,ly+44,2.6,3,'#ffe0a0');K.rect(g,lx-.5,ly+43,1,2,'#ffffff');
  embers(K,g,262,98,t);dust(K,g,t,lx,ly+40);
  light(K,g,W,H,t,lx,ly);
  K.ell(g,lx,ly+44,2.2,2.6,'#ffe8b8');
  // stray light from the lantern on the masks' rivets: a glint now and then
  if(!RM&&Math.floor(t*3)%7===0){K.px(g,64,85,'#ffffff');K.px(g,120,83,'#ffffff')}
 }}}

const out=[];
function setup(id,S,hybrid){const el=document.getElementById(id);if(!el)return;const g=el.getContext('2d');g.imageSmoothingEnabled=false;const sc=scene(S);
 out.push(t=>{sc.draw(t);g.imageSmoothingEnabled=false;
  if(hybrid){ // world at 320x180 shown 2x, the portrait and box at the canvas's full resolution
   g.drawImage(sc.buf,0,0,640,360);const k=2;const y=276;panel(g,8,y,624,80,'rgba(248,246,236,.97)',NIGHT,k);
   const p=portrait(76,t);g.drawImage(p,14,y-28);panel(g,98,y-12,84,22,'#5d7044',NIGHT,k);txt(g,'Tusker',108,y-6,'#fff',12);
   txt(g,'Look at me, son. Not at them.',100,y+20,NIGHT,14);txt(g,'Look at me.',100,y+44,NIGHT,14);
   txt(g,'Ch 4 \u00b7 Midsummer \u00b7 18+',12,8,'#9aadc4',10)}
  else{g.drawImage(sc.buf,0,0);const u=S;const y=Math.round(140*u),h=Math.round(38*u);panel(g,4*u|0,y,312*u|0,h,'rgba(248,246,236,.97)',NIGHT,1);
   const n=Math.round(46*u)&~1;const p=portrait(n,t);g.drawImage(p,Math.round(8*u),y-Math.round(12*u));
   const nx=Math.round(8*u)+n+6;panel(g,nx,y-Math.round(7*u),Math.round(46*u),Math.round(12*u),'#5d7044',NIGHT,1);txt(g,'Tusker',nx+Math.round(6*u),y-Math.round(4*u),'#fff',Math.round(6*u));
   txt(g,'Look at me, son. Not at them.',nx,y+Math.round(9*u),NIGHT,Math.round(7*u));txt(g,'Look at me.',nx,y+Math.round(20*u),NIGHT,Math.round(7*u));
   txt(g,'Ch 4 \u00b7 Midsummer \u00b7 18+',Math.round(6*u),Math.round(4*u),'#9aadc4',Math.round(5*u))}})}
let on=false;
function start(){if(on)return;on=true;setup('cv-rich',1,true);setup('cv-hi',1.5,false);const f=t=>out.forEach(d=>d(t));f(9);if(RM)return;let last=0;const loop=ts=>{if(ts-last>80){last=ts;f(ts/1000)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
window.__detailStart=()=>(document.fonts&&document.fonts.load?document.fonts.load('8px "Press Start 2P"').catch(()=>{}):Promise.resolve()).then(start,start);
}
