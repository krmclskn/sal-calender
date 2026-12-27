// Zarf: destenin folyo gravürü, 900x620. ZARF[ad] = [kâğıt, koyu ton, mühür]
const ZARF={krem:['#f1e7cf','#8a5a22','#ff582d'],mavi:['#2348ee','#ffe2a0','#ffbc36'],pembe:['#ffb3d6','#8d1240','#b41845'],kehribar:['#f7b32b','#5a2205','#1a0e08'],kapali:['#24222b','#8c7a5c','#4b4656']}
function zarfCiz(ad){
 const [kagit,koyu,muhur]=ZARF[ad],w=900,h=620,c=document.createElement('canvas');c.width=w;c.height=h
 const x=c.getContext('2d'),ucgen=(d=0)=>{x.beginPath();x.moveTo(d*1.4,d);x.lineTo(w-d*1.4,d);x.lineTo(w/2+42,340-d*1.1);x.quadraticCurveTo(w/2,374-d*1.1,w/2-42,340-d*1.1);x.closePath()}
 x.fillStyle=kagit;x.fillRect(0,0,w,h)
 let g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ffffff30');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#00000026');x.fillStyle=g;x.fillRect(0,0,w,h)
 const folyo=x.createLinearGradient(0,0,w,h);(ad==='kapali'?['#8c7a5c','#5d5a6b','#a08a62','#5c6b70','#8c7a5c']:ad==='krem'||ad==='pembe'||ad==='kehribar'?[koyu,koyu,koyu]:['#ffe2a0','#ff9d5c','#ffd36e','#7fe3c8','#bcd4ff','#ffc47a','#fff0c0']).forEach((r,i,a)=>folyo.addColorStop(i/(a.length-1),r))
 x.strokeStyle=x.fillStyle=folyo;x.lineCap='round'
 // gövde: alt katlar ve ince tarama
 x.save();x.beginPath();x.rect(34,34,w-68,h-68);x.clip();x.globalAlpha=.34;x.lineWidth=1.1
 for(let i=0;i<46;i++){x.beginPath();x.ellipse(w/2,h+120,120+i*17,60+i*13,0,Math.PI,2*Math.PI);x.stroke()}
 x.restore()
 x.globalAlpha=.75;x.lineWidth=2;for(const s of [0,1]){x.beginPath();x.moveTo(s?w-34:34,h-34);x.lineTo(s?w/2+92:w/2-92,322);x.stroke()}x.globalAlpha=1
 x.lineWidth=3;x.strokeRect(22,22,w-44,h-44);x.lineWidth=1.2;x.strokeRect(32,32,w-64,h-64)
 for(const a of [0,1]){const X=a?w-60:60,Y=h-60,s=a?-1:1;x.lineWidth=5;x.beginPath();x.moveTo(X+s*36,Y);x.lineTo(X,Y);x.lineTo(X,Y-36);x.stroke();for(let i=1;i<5;i++){x.lineWidth=1.4;x.beginPath();x.arc(X+s*4,Y-4,i*8+4,a?Math.PI:-Math.PI/2,a?Math.PI*1.5:0);x.stroke()}}
 // kapak: gölge, kâğıt, gravür
 x.save();x.shadowColor='#0007';x.shadowBlur=26;x.shadowOffsetY=9;ucgen();x.fillStyle=kagit;x.fill();x.restore()
 g=x.createLinearGradient(0,0,0,350);g.addColorStop(0,'#0000001c');g.addColorStop(1,'#ffffff2e');ucgen();x.fillStyle=g;x.fill()
 x.strokeStyle=x.fillStyle=folyo;x.lineWidth=3;ucgen(15);x.stroke();x.lineWidth=1.2;ucgen(23);x.stroke()
 x.save();ucgen(30);x.clip();x.lineWidth=1.1
 for(let i=0;i<40;i++){x.globalAlpha=.62;x.beginPath();x.ellipse(w/2,20,330,96,i*Math.PI/40,0,7);x.stroke()}
 x.globalAlpha=.8;for(let i=0;i<90;i++){const a=i/90*Math.PI,r=i%2?392:372;x.beginPath();x.moveTo(w/2+Math.cos(a)*344,20+Math.sin(a)*344);x.lineTo(w/2+Math.cos(a)*r,20+Math.sin(a)*r);x.stroke()}
 x.restore();x.globalAlpha=1
 // mühür: basılmış mum, kenarı düzensiz
 const cx=w/2,cy=338,kenar=(r,o)=>{x.beginPath();for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,q=r+o*(Math.sin(a*5+1)*2.6+Math.sin(a*3+2)*3+Math.sin(a*9)*1.3);x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.closePath()}
 x.save();x.shadowColor='#0009';x.shadowBlur=20;x.shadowOffsetY=8;kenar(86,1);x.fillStyle=muhur;x.fill();x.restore()
 g=x.createLinearGradient(cx-60,cy-80,cx+50,cy+90);g.addColorStop(0,'#ffffff8c');g.addColorStop(.35,'#ffffff10');g.addColorStop(1,'#00000059');kenar(86,1);x.fillStyle=g;x.fill()
 x.beginPath();x.arc(cx,cy,64,0,7);x.fillStyle=muhur;x.fill();g=x.createLinearGradient(cx-50,cy-60,cx+40,cy+64);g.addColorStop(0,'#0000004d');g.addColorStop(.5,'#0000000a');g.addColorStop(1,'#ffffff4d');x.fillStyle=g;x.fill()
 x.lineWidth=2;x.strokeStyle='#0003';x.beginPath();x.arc(cx,cy,64,0,7);x.stroke()
 const n=x.getImageData(0,0,w,h);for(let i=0;i<n.data.length;i+=4){const v=(Math.random()-.5)*13;n.data[i]+=v;n.data[i+1]+=v;n.data[i+2]+=v}x.putImageData(n,0,0)
 return c}
