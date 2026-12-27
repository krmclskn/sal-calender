// İz stickerlarının kâğıdı: aşınmış mürekkep ve lif dokusu, 420x420.
function dokuCiz(siyah){
 const s=420,c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d')
 x.fillStyle=siyah?'#262422':'#fbf8f1';x.fillRect(0,0,s,s)
 const r=Math.random
 for(let i=0;i<26;i++){const X=r()*s,Y=r()*s,R=40+r()*120,g=x.createRadialGradient(X,Y,0,X,Y,R),k=r()<.5,z=k?(siyah?'#000000':'#c2ab80'):'#ffffff';g.addColorStop(0,z+(k?(siyah?'44':'2e'):(siyah?'0d':'66')));g.addColorStop(1,z+'00');x.fillStyle=g;x.fillRect(0,0,s,s)}
 // lifler ve kıvrımlar
 for(let i=0;i<260;i++){x.strokeStyle=siyah?`rgba(255,245,225,${r()*.11})`:`rgba(90,70,40,${r()*.17})`;x.lineWidth=.4+r()*.7;const X=r()*s,Y=r()*s,a=r()*7;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a)*9,Y+Math.sin(a)*9,X+Math.cos(a+.7)*20,Y+Math.sin(a+.7)*20);x.stroke()}
 for(let i=0;i<9;i++){x.strokeStyle=siyah?'#ffffff12':'#6b553020';x.lineWidth=1+r();let X=r()*s,Y=r()*s,a=r()*7;x.beginPath();x.moveTo(X,Y);for(let j=0;j<9;j++){a+=(r()-.5)*.8;X+=Math.cos(a)*22;Y+=Math.sin(a)*22;x.lineTo(X,Y)}x.stroke()}
 // aşınma noktaları
 for(let i=0;i<(siyah?900:520);i++){x.fillStyle=siyah?`rgba(240,232,212,${r()*.42})`:`rgba(60,45,25,${r()*.28})`;x.beginPath();x.arc(r()*s,r()*s,r()*r()*1.7,0,7);x.fill()}
 const n=x.getImageData(0,0,s,s);for(let i=0;i<n.data.length;i+=4){const v=(r()-.5)*(siyah?15:20);n.data[i]+=v;n.data[i+1]+=v;n.data[i+2]+=v}x.putImageData(n,0,0)
 return c}
