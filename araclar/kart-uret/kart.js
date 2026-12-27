const W=640,H=1000,ROMA=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV']
const YUZ={1:['EŞİK','10 DK','#ff582d','#180803'],2:['AYNA','8 DK','#1b6a4d','#f7efd6'],3:['KÖK','5 DK','#ffb3cd','#3a0a20'],4:['BOŞLUK','10 DK','#c5afff','#1a1033'],5:['KÖZ','15 DK','#17131a','#ff9a55'],6:['YANKI','10 DK','#ff5c86','#2c0311'],7:['YÜK','7 DK','#9ed5f3','#0a2334'],8:['ONARIM','20 DK','#efe8d8','#1c3bb0'],9:['PUSULA','15 DK','#f5c42f','#1e1503'],10:['TOHUM','10 DK','#c5ed96','#0f2708'],11:['ZAMAN','10 DK','#ff8d4a','#2b0d02'],12:['KÖPRÜ','6 DK','#244eff','#f4eedb'],13:['SOFRA','25 DK','#23713a','#ffe9ae'],14:['GECE','5 DK','#0c1034','#ffdf8c']}
const ALT={1:'BAŞLAMAK',2:'FİKRİNİ TARTMAK',3:'TEŞEKKÜR',4:'DURMAK',5:'GERİ DÖNMEK',6:'DİNLEMEK',7:'BIRAKMAK',8:'ONARMAK',9:'YOL DEĞİŞTİRMEK',10:'DEVRETMEK',11:'İLERİYE YAZMAK',12:'TANIŞTIRMAK',13:'SOFRAYA OTURMAK',14:'GÜNÜ KAPATMAK'}
const tuval=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c}
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)}
// Pencere: üstte madalyon için içeri giren kemer
function pencere(x,g=0){const a=78-g,b=84-g,s=W-a,t=748+g,r=26+g*.6,m=60-g;x.beginPath();x.moveTo(a+r,b);x.lineTo(320-m-16,b);x.quadraticCurveTo(320-m,b,320-m+3,b+14);x.arc(320,78,m,Math.PI-.33,.33,true);x.quadraticCurveTo(320+m,b,320+m+16,b);x.lineTo(s-r,b);x.quadraticCurveTo(s,b,s,b+r);x.lineTo(s,t-r);x.quadraticCurveTo(s,t,s-r,t);x.lineTo(a+r,t);x.quadraticCurveTo(a,t,a,t-r);x.lineTo(a,b+r);x.quadraticCurveTo(a,b,a+r,b);x.closePath()}
// Gravür: tek geometri, hem mürekkep hem folyo maskesi
function gravur(x,renk){
 x.strokeStyle=x.fillStyle=renk;x.lineCap='round';x.lineWidth=2.4;rr(x,17,17,W-34,H-34,33);x.stroke();x.lineWidth=1.1;rr(x,24,24,W-48,H-48,27);x.stroke()
 x.lineWidth=2.6;pencere(x,5);x.stroke();x.lineWidth=1.1;pencere(x,11);x.stroke()
 for(const yon of [-1,1]){const X=320+yon*272.5
  for(let k=0;k<4;k++){x.lineWidth=k%3?1:1.7;x.beginPath();for(let y=150;y<=690;y+=2){const z=Math.min(1,(y-150)/60,(690-y)/60),f=X+Math.sin(y*Math.PI/45+k*Math.PI/4)*9.5*z;y===150?x.moveTo(f,y):x.lineTo(f,y)}x.stroke()}
  for(let y=172.5;y<690;y+=45){x.beginPath();x.arc(X,y,2.1,0,7);x.fill()}
  for(const Y of [136,704]){x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?2.6:9;x.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath();x.fill()}
  // köşe: SAL köşeli ayracı ve iç içe yaylar
  for(const u of [-1,1]){const cx=320+yon*279,cy=u<0?41:959;x.lineWidth=5;x.beginPath();x.moveTo(cx-yon*34,cy);x.lineTo(cx,cy);x.lineTo(cx,cy-u*34);x.stroke();for(let i=1;i<5;i++){x.lineWidth=1.3;x.beginPath();x.arc(cx-yon*4,cy-u*4,i*8+4,yon*u>0?(u>0?Math.PI:0):(u>0?-Math.PI/2:Math.PI/2),yon*u>0?(u>0?Math.PI*1.5:Math.PI/2):(u>0?0:Math.PI));x.stroke()}}
  // üst ışınlar
  for(let i=0;i<13;i++){const px=320+yon*(76+i*11);x.lineWidth=1.8;x.beginPath();x.moveTo(px,61);x.lineTo(px,61-(18-Math.abs(i-6)*2.2));x.stroke()}
  // alt çizgi demeti
  for(let i=0;i<4;i++){x.lineWidth=1.5;x.beginPath();x.moveTo(320+yon*150,926+i*7);x.lineTo(320+yon*(232-i*10),926+i*7);x.stroke()}
 }
 x.lineWidth=2.4;x.beginPath();x.arc(320,78,44,0,7);x.stroke();x.setLineDash([2,6.05]);x.lineWidth=4;x.beginPath();x.arc(320,78,37,0,7);x.stroke();x.setLineDash([])
 x.lineWidth=2.4;rr(x,66,768,508,130,20);x.stroke();x.lineWidth=1;rr(x,72,774,496,118,15);x.stroke()
}
const holo=(x,y0=0)=>{const g=x.createLinearGradient(0,y0,W,H);['#ffe2a0','#ff9d5c','#ffd36e','#7fe3c8','#7fb4ff','#e6a6ff','#ffc47a','#fff0c0'].forEach((c,i,a)=>g.addColorStop(i/(a.length-1),c));return g}
function doku(x,a){const n=x.createImageData(W,H);for(let i=0;i<n.data.length;i+=4){const v=Math.random()*255;n.data[i]=n.data[i+1]=n.data[i+2]=v;n.data[i+3]=a}const c=tuval();c.getContext('2d').putImageData(n,0,0);x.save();x.globalCompositeOperation='overlay';x.drawImage(c,0,0);x.restore()}
function kartYuz(k,orn=16){
 const [ad,dk,zemin,ink]=YUZ[k],c=tuval(),x=c.getContext('2d');x.fillStyle=zemin;x.fillRect(0,0,W,H)
 const im=ciz(k,Math.round(484*1.25),Math.round(664*1.25),k==8?3.1:2.62,orn);x.save();pencere(x);x.clip();x.imageSmoothingQuality='high';x.drawImage(im,78,84,484,664);const v=x.createRadialGradient(320,400,240,320,416,470);v.addColorStop(0,'#0000');v.addColorStop(1,'#0005');x.fillStyle=v;x.fillRect(78,84,484,664);x.restore()
 // kabartma: bir piksel ışık, bir piksel gölge, üstüne mürekkep
 for(const [d,r] of [[1.4,'#ffffff40'],[-1.2,'#00000030']]){const t=tuval();gravur(t.getContext('2d'),r);x.drawImage(t,d,d)}
 gravur(x,ink)
 x.fillStyle=ink;x.textAlign='center';x.textBaseline='alphabetic';x.font='900 34px "Helvetica Neue"';x.fillText(ROMA[k],320,90)
 let p=94;x.font=`900 ${p}px "HelveticaNeue-CondensedBlack","Helvetica Neue"`;x.fontStretch='condensed';x.letterSpacing='2px';while(x.measureText(ad).width>450)x.font=`900 ${--p}px "HelveticaNeue-CondensedBlack","Helvetica Neue"`
 const o=x.measureText(ad);x.fillText(ad,321,(/[ŞÇ]/.test(ad)?824:/[İÖÜ]/.test(ad)?838:832)+x.measureText('E').actualBoundingBoxAscent/2)
 x.letterSpacing='2.5px';x.font='700 19px "Helvetica Neue"';x.fillText(ALT[k],321,932);x.font='700 17px "Helvetica Neue"';x.globalAlpha=.75;x.fillText(dk,321,956);x.globalAlpha=1
 doku(x,16);return c}
function folyo(){const c=tuval(),x=c.getContext('2d');gravur(x,'#fff');return c}
// Sırt: bütünüyle folyo gravür
function sirtCiz(x,renk){
 x.strokeStyle=x.fillStyle=renk;x.lineWidth=3;rr(x,20,20,W-40,H-40,32);x.stroke();x.lineWidth=1.2;rr(x,29,29,W-58,H-58,25);x.stroke();rr(x,58,58,W-116,H-116,10);x.stroke()
 for(let i=0;i<(H-150)/9;i++)for(const X of [36,W-52]){x.lineWidth=2.2;x.beginPath();x.moveTo(X,76+i*9);x.lineTo(X+16,76+i*9);x.stroke()}
 for(let i=0;i<(W-150)/9;i++)for(const Y of [36,H-52]){x.beginPath();x.moveTo(76+i*9,Y);x.lineTo(76+i*9,Y+16);x.stroke()}
 x.save();rr(x,64,64,W-128,H-128,6);x.clip()
 x.lineWidth=1.1;x.save();x.beginPath();x.rect(0,0,W,H);x.ellipse(320,500,232,330,0,0,7);x.clip('evenodd')
 for(let i=-40;i<70;i++){x.beginPath();x.moveTo(i*26,0);x.lineTo(i*26+H*.62,H);x.stroke();x.beginPath();x.moveTo(i*26,0);x.lineTo(i*26-H*.62,H);x.stroke()}
 x.restore()
 for(const [a,b,w] of [[232,330,4],[222,320,1.2],[214,312,1.2]]){x.lineWidth=w;x.beginPath();x.ellipse(320,500,a,b,0,0,7);x.stroke()}
 // rozet: elipslerin dönüşü
 for(let i=0;i<30;i++){x.lineWidth=1;x.beginPath();x.ellipse(320,500,196,86,i*Math.PI/30,0,7);x.stroke()}
 for(let i=0;i<72;i++){const a=i*Math.PI/36,r=i%2?292:278;x.lineWidth=1.8;x.beginPath();x.moveTo(320+Math.cos(a)*r*.71,500+Math.sin(a)*(r+16));x.lineTo(320+Math.cos(a)*204*1.0*.99,500+Math.sin(a)*(222));if(Math.abs(Math.cos(a))<.93)x.stroke()}
 x.restore()}
function sirt(){const c=tuval(),x=c.getContext('2d')
 const g=x.createLinearGradient(-80,60,720,940);[[0,'#8a5a2c'],[.12,'#e9b464'],[.24,'#ffdf9a'],[.34,'#6fc7c0'],[.43,'#5b8fd0'],[.52,'#e8c777'],[.62,'#ff9a4e'],[.72,'#d8662f'],[.82,'#f2cf7c'],[.92,'#9fd0a0'],[1,'#8c6230']].forEach(([p,r])=>g.addColorStop(p,r));x.fillStyle=g;x.fillRect(0,0,W,H)
 for(const [px,py,r,k] of [[130,180,330,'#fff6d8a0'],[560,640,360,'#3a1408a8'],[90,860,300,'#1c2a3cb0'],[500,220,260,'#ff7a3c70'],[300,520,280,'#fff3c855']]){const q=x.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,k);q.addColorStop(1,k.slice(0,7)+'00');x.fillStyle=q;x.fillRect(0,0,W,H)}
 for(const [d,r] of [[2,'#fff3cc90'],[-1.3,'#00000040']]){const t=tuval();sirtCiz(t.getContext('2d'),r);x.drawImage(t,d,d)}
 sirtCiz(x,'#1d1009')
 x.fillStyle='#1a0e08';x.beginPath();x.arc(320,500,108,0,7);x.fill();x.lineWidth=2;x.strokeStyle='#ffe2a0';x.beginPath();x.arc(320,500,99,0,7);x.stroke()
 x.fillStyle='#ffe2a0';x.textAlign='center';x.font='900 66px "Helvetica Neue"';x.letterSpacing='-2px';x.fillText('[SAL]',319,523);doku(x,20);return c}
function sirtFolyo(){const c=tuval();sirtCiz(c.getContext('2d'),'#fff');return c}
const yolla=(c,ad,q=.88)=>new Promise(r=>c.toBlob(async b=>{await fetch('/'+ad+'.webp',{method:'PUT',body:b});r(b.size)},'image/webp',q))
