// Sayfa sistemi ve ortak parçalar. Hiçbir yerde pop-up yok: her şeyin bir adresi, her adresin bir dönüşü var.
const kacis=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const bugun=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Istanbul'})
const gunEkle=(n,d=bugun())=>new Date(Date.parse(d)+n*864e5).toISOString().slice(0,10)
const gunFark=d=>Math.round((Date.parse(d)-Date.parse(bugun()))/864e5)
const tarihYaz=(d,o={day:'numeric',month:'long'})=>new Date(d+'T12:00Z').toLocaleDateString('tr',{timeZone:'UTC',...o})
const gunAdi=d=>{const n=gunFark(d);return n===0?'Bugün':n===1?'Yarın':n===-1?'Dün':n>1&&n<7?tarihYaz(d,{weekday:'long'}):tarihYaz(d,{day:'numeric',month:'short'})}
const liste=(a,f)=>a.map(f).join('')
// Özel adlara Türkçe ek: Bora’ya, Mert’e, Deniz’de, Mert’te.
function ekli(ad,tur){
 const u=[...ad.toLocaleLowerCase('tr')].filter(h=>'aeıioöuü'.includes(h)).at(-1)||'e',kalin='aıou'.includes(u),son=ad.at(-1).toLocaleLowerCase('tr'),unlu='aeıioöuü'.includes(son)
 return ad+'’'+(tur==='e'?(unlu?'y':'')+(kalin?'a':'e'):('fstkçşhp'.includes(son)?'t':'d')+(kalin?'a':'e'))
}

const SAYFALAR=[]
function sayfa(kalip,ciz,sonra){SAYFALAR.push({re:new RegExp('^'+kalip.replace(/:\w+/g,'([^/]+)')+'$'),kalip,ciz,sonra})}
const yolda=()=>decodeURI(location.hash.replace(/^#/,'').split('?')[0])||'/'
// Her geçmiş kaydı kendi sırasını taşır (history.state.n). Geri düğmesi uygulamadan dışarı çıkmaz.
let sira=0,suanki=null,temizle=[],acildi=false
const kaydir={}
const birakirken=f=>temizle.push(f)
// Geri tuşu adım adım değil, bir üst yere götürür. Sayı küçüldükçe sayfa daha genel: 0 ana ekran, 4 bir işin adımı.
const DERIN={'/uye/:id':2.2,'/':0,'/hosgeldin':0,'/profil':1,'/kesfet':1,'/takvim':1,'/topluluklar':1,'/spatial':1,'/yonetim':1,'/meslek/:id':2.7,'/kurulus/:id':2.65,'/bultenler/:c':2.5,'/seri/:id/masa':2.5,'/bulten/:id':2.8,'/iz/:id':2.8,'/mektup/:id':2.8,'/ekip/:id':2.8,'/gelisim/:a':2.4,'/modul/:id':2.6,'/cek':2.9,'/ekip/:id/basvur':3.5,'/is/:id/bitir':4,'/is/:id/:no':4,'/fikir/:n':4,'/oyna/:id':4,'/fork/:id':4,'/olustur/dene':4,
 ...Object.fromEntries(['/kart','/izler','/deste','/orgu','/meslekler','/posta','/yolculuklar','/vitrin','/topluluk/:c','/ekipler','/ekiplerim','/kulupler','/soru','/iz-testi','/ayarlar','/deneme','/hedef','/kesfet/isler','/kesfet/ogren','/takvim/yer','/gelisim','/seri/:id','/olustur','/yonetim/yetki','/yonetim/kasa','/yonetim/kasa/:kod'].map(k=>[k,2]))}
function derinlik(p){
 const m=p.match(/^\/is\/([^/]+)\/bitir$/);if(m&&['tamam','onayda'].includes(isDurum(m[1])))return 3
 return DERIN[SAYFALAR.find(s=>s.re.test(p))?.kalip]??3
}
let yigin=[],gidiyor=0
// Geri gidiş hemen olmaz; o sırada gelen ikinci dokunuş iki kat geri atmasın.
function atla(k){if(Date.now()-gidiyor<600)return;gidiyor=Date.now();history.go(k)}
// Gidilecek yer zaten arkada duruyorsa üstüne yenisi eklenmez, oraya dönülür.
function donus(p){
 const j=yigin.lastIndexOf(p,sira-1)
 if(sira<1||j<0||derinlik(p)>=derinlik(yolda()))return false
 atla(j-sira);return true
}
function git(p,yerine){
 if(yolda()===p)return tazele()
 if(!yerine&&donus(p))return
 if(yerine){history.replaceState({n:sira},'','#'+p);return gecisle()}
 location.hash=p
}
function geri(yedek='/'){
 const d=derinlik(yolda());let j=sira-1
 while(j>=0&&!(yigin[j]&&derinlik(yigin[j])<d))j--
 j>=0?atla(j-sira):git(yedek,true)
}
function boya(){
 for(const f of temizle.splice(0))try{f()}catch{}
 const p=yolda()
 for(const s of SAYFALAR){
  const m=p.match(s.re)
  if(!m)continue
  const a=m.slice(1).map(decodeURIComponent),html=s.ciz(...a)
  if(html===undefined)return
  if(html===null)break
  main.innerHTML=html;main.dataset.sayfa=s.kalip
  s.sonra?.(...a);return
 }
 main.innerHTML=ust('Bulunamadı')+bos('Bu sayfa taşınmış ya da kaldırılmış.','/','Ana sayfaya dön')
}
// Aynı sayfayı yerinde günceller; kaydırma ve odak yerinde kalır.
function tazele(){const y=scrollY;esitle();boya();scrollTo(0,y)}
function gecisle(){
 const p=yolda(),onceki=suanki;gidiyor=0
 if(p.startsWith('kasa=')){git('/yonetim/kasa/'+p.slice(5),true);return}
 let n=history.state?.n
 if(n==null){n=onceki==null?0:sira+1;history.replaceState({n},'')}
 const geriMi=n<sira
 if(n>sira)yigin.length=Math.min(yigin.length,n)
 yigin[n]=p;try{sessionStorage.setItem('sal:yigin',JSON.stringify(yigin))}catch{}
 sira=n;suanki=p
 const yap=()=>{
  esitle();boya()
  scrollTo(0,geriMi?kaydir[n]||0:0)
  if(geriMi)kapakAdi([...main.querySelectorAll('a[href="#'+CSS.escape(onceki||'').replaceAll('\\','')+'"] [data-kapak]')][0])
 }
 document.documentElement.dataset.yon=geriMi?'geri':'ileri'
 if(!acildi||!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden)return yap()
 try{const g=document.startViewTransition(yap);g.ready.catch(()=>{});g.finished.catch(()=>{}).then(()=>kapakAdi(null))}catch{yap()}
}
let adli=null
function kapakAdi(el){if(adli)adli.style.viewTransitionName='';adli=el||null;if(el)el.style.viewTransitionName='kapak'}
function sayfaKur(){
 history.scrollRestoration='manual'
 try{if(history.state?.n)yigin=JSON.parse(sessionStorage.getItem('sal:yigin'))||[]}catch{}
 try{modulKontrol()}catch{}
 addEventListener('hashchange',gecisle)
 let bek;addEventListener('scroll',()=>{clearTimeout(bek);const n=sira;bek=setTimeout(()=>{if(n===sira)kaydir[n]=scrollY},120)},{passive:true})
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#/"]')
  if(!a)return
  kaydir[sira]=scrollY
  if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&donus(decodeURI(a.getAttribute('href').slice(1)))){e.preventDefault();return}
  kapakAdi(a.querySelector('[data-kapak]'))
 },true)
}
// index.html içindeki kart çizimi state okur; tek kaynak db.
function esitle(){Object.assign(state,labRPC('oku').data)}

const im=(k,s='')=>`<svg class="im" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${s}><path d="${{
 ok:'M5 19L19 5M7 5H19V17',sol:'M19 12H5M11 5L4 12L11 19',arti:'M12 5V19M5 12H19',tik:'M4 12.5L10 18L20 6',foto:'M3 7H8L10 4H14L16 7H21V20H3ZM12 17a4 4 0 1 0 0-8a4 4 0 0 0 0 8',
 yazi:'M4 20L5 15L16 4L20 8L9 19ZM13.5 6.5L17.5 10.5',isaret:'M4 4H20V20H4ZM8 12L11 15L16 9',test:'M9 9a3 3 0 1 1 4.5 2.6Q12 12.6 12 14.5M12 18V18.1',bag:'M10 14a4 4 0 0 0 6 0L20 10a4 4 0 0 0-6-6L12 6M14 10a4 4 0 0 0-6 0L4 14a4 4 0 0 0 6 6L12 18',oku:'M12 6Q8 3 3 5V19Q8 17 12 20Q16 17 21 19V5Q16 3 12 6V20',
 carpi:'M6 6L18 18M18 6L6 18',yukari:'M12 19V5M6 11L12 5L18 11',asagi:'M12 5V19M6 13L12 19L18 13',kopya:'M8 8H20V20H8ZM16 8V4H4V16H8',takvim:'M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21',dal:'M6 3V15M6 15a3 3 0 1 0 .1 0M18 3a3 3 0 1 0 .1 0M18 9Q18 14 6 15',kisi:'M7 8a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M3 21Q4 15 12 15T21 21',saat:'M12 3a9 9 0 1 0 .1 0M12 7V12L16 14',kilit:'M6 11H18V21H6ZM8 11V7a4 4 0 0 1 8 0V11',mektup:'M3 6H21V19H3ZM3 7L12 13.5L21 7'}[k]||''}"/></svg>`
const link=(yol,icerik,sinif='')=>`<a class="${sinif}" href="#${yol}">${icerik}</a>`
const dug=(yazi,is,sinif='ikinci',ek='')=>`<button type="button" class="${sinif}" onclick="${is}" ${ek}>${yazi}</button>`
const bos=(yazi,yol,ad)=>`<div class="bos"><p>${yazi}</p>${yol?link(yol,ad,'ikinci'):''}</div>`
const ust=(baslik='',sag='',yedek='/')=>`<header class="ust"><button class="geri" type="button" aria-label="Geri" onclick="geri('${yedek}')">${im('sol')}</button><b>${baslik}</b><span>${sag||link('/','<img alt="SAL ana sayfa" src="sal.png">','evim')}</span></header>`
const bolum=(ad,icerik,sag='')=>`<section class="bolum"><div class="bas"><h2>${ad}</h2>${sag}</div>${icerik}</section>`
const etiket=(t,s='')=>`<small class="etiket ${s}">${t}</small>`
// Geri dönüşü olmayan işlerde pencere açmak yerine aynı düğme bir kez daha sorar.
function eminMisin(b,is){
 if(b.dataset.emin){is();return}
 b.dataset.emin=1;const eski=b.innerHTML;b.textContent='Eminsen bir daha dokun'
 setTimeout(()=>{if(b.isConnected){delete b.dataset.emin;b.innerHTML=eski}},3500)
}
function duyur(yazi,yol,ad){
 document.querySelector('.duyuru')?.remove()
 const d=document.createElement('div');d.className='duyuru';d.setAttribute('role','status')
 d.innerHTML='<span>'+kacis(yazi)+'</span>'+(yol?link(yol,ad||'Gör'):'')
 document.body.append(d);setTimeout(()=>d.remove(),4200)
}

// Kapaklar: SAL posterlerinin renk ve çizim dili tek yerde.
const murekkep=[['#ff582d','#73142b'],['#f4eedb','#ff582d'],['#c5afff','#4821b7'],['#c5ed96','#155c49'],['#244eff','#99ccff'],['#1c1c20','#c5afff'],['#ffb8dc','#b41845'],['#ffbc36','#8b3408'],['#94d7fb','#123cb7'],['#9befc2','#156849'],['#8182ff','#191064'],['#eee167','#ae381d'],['#e2ac8f','#6b2a12']]
const renkAd=['Turuncu','Krem','Mor','Yeşil','Mavi','Siyah','Pembe','Sarı','Gök','Nane','Lavanta','Limon','Kil']
const desenAd=['Yörünge','Işın','Dama','Dalga','Kare','Halka','Damla','Basamak','Nokta','Tarama']
const tekrar=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
function desen(n){
 const c=[
 ()=>tekrar(14,j=>`<ellipse cx="50" cy="50" rx="18" ry="51" transform="rotate(${j*180/14} 50 50)" fill="none" stroke="currentColor" stroke-width="1.6"/>`),
 ()=>tekrar(28,j=>`<ellipse cx="50" cy="25" rx="4" ry="25" transform="rotate(${j*360/28} 50 50)"/>`),
 ()=>tekrar(50,j=>`<rect x="${j%5*20+Math.floor(j/5)%2*10}" y="${Math.floor(j/5)*10}" width="10" height="10"/>`),
 ()=>tekrar(18,j=>`<path d="M-2 ${j*6}q25 30 52 0t52 0" fill="none" stroke="currentColor" stroke-width="2.6"/>`),
 ()=>tekrar(13,j=>`<rect x="${46-j*4}" y="${46-j*4}" width="${8+j*8}" height="${8+j*8}" transform="rotate(${j*6} 50 50)" fill="none" stroke="currentColor" stroke-width="2"/>`),
 ()=>tekrar(9,j=>`<circle cx="26" cy="54" r="${4+j*6}" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="76" cy="54" r="${4+j*6}" fill="none" stroke="currentColor" stroke-width="2.4"/>`),
 ()=>`<g filter="url(#yapis)"><path d="M50 86V52M50 60L28 38M50 52L74 30M74 30L84 12" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="84" r="17"/><circle cx="50" cy="54" r="9"/><circle cx="28" cy="37" r="11"/><circle cx="74" cy="30" r="9"/><circle cx="85" cy="11" r="6"/></g><circle cx="16" cy="66" r="3"/><circle cx="88" cy="62" r="4"/><circle cx="48" cy="22" r="3"/>`,
 ()=>tekrar(8,j=>`<rect x="${j*13}" y="${88-j*11}" width="11" height="110"/>`),
 ()=>tekrar(64,j=>`<circle cx="${6+j%8*12.6}" cy="${6+Math.floor(j/8)*12.6}" r="${1+(j%8+Math.floor(j/8))*.38}"/>`),
 ()=>tekrar(17,j=>`<path d="M${-60+j*11} 104L${j*11} -4" stroke="currentColor" stroke-width="${j%3?2.6:6.5}"/>`)
 ][n]||(()=>'')
 return `<svg class="desen" aria-hidden="true" viewBox="0 0 100 100" fill="currentColor">${c()}</svg>`
}
function kapak(k,alt='',boy=''){
 const [z,m]=murekkep[k.renk??0],b=k.ad||k.t||'',en=Math.max(...b.split(/\s+/).map(x=>x.length))
 const punto=Math.min(b.length>30?9.6:b.length>19?11.4:14,en>12?86/en*1.62:99)
 return `<span class="kapak ${k.foto?'fotolu':''} ${boy}" data-kapak style="background:${z};color:${m}">${k.foto?`<img alt="" loading="lazy" src="${kacis(k.foto)}">`:desen(k.desen??0)}${boy==='minik'?'':`<b lang="tr" style="font-size:${punto.toFixed(1)}cqw">${kacis(b)}</b>${alt?`<i>${alt}</i>`:''}`}</span>`
}
const logolar=['<img class="hm" alt="" src="hamle.png">',0,'<img alt="" src="spatial.jpg">',0,'<b class="rst">SR</b>']
const amblem=c=>`<span class="amblem a${c}">${c===1?logo(3):c===3?logo(9):c==null||c<0?'<img alt="" src="sal.png">':logolar[c]}</span>`
const kisiler=()=>KISILER
function yuz(k,sinif=''){
 const p=typeof k==='string'?KISILER[k]:k,ad=k==='sen'?(db.ad||'Sen'):p?.ad||k
 const [z,m]=murekkep[k==='sen'?2:p?.renk??5]
 return `<span class="yuz ${sinif}" style="background:${z};color:${m}" title="${kacis(ad)}">${kacis(ad[0].toLocaleUpperCase('tr'))}</span>`
}
const kisiAdi=k=>k==='sen'?db.ad||'Sen':KISILER[k]?.ad||k
const kisiYolu=k=>k==='sen'?'/profil':'/uye/'+k
const yuzler=(a,en=5)=>`<span class="yuzler">${a.slice(0,en).map(k=>yuz(k)).join('')}${a.length>en?`<span class="yuz fazla">+${a.length-en}</span>`:''}</span>`

// Yetkiler: yönetici verir, panelde görünür, bütün ekranlar buradan sorar.
const ROLLER={uye:'Üye',kasa:'Kasa görevlisi',yonetici:'Yönetici',t0:'Hamle sorumlusu',t1:'Kahve Kulübü sorumlusu',t2:'Spatial Games sorumlusu',t3:'ACM sorumlusu',t4:'SAL Roastery sorumlusu',firma:'Akro (firma)'}
const verilen=(kisi,tur)=>db.yetki.some(y=>y.kisi===kisi&&y.tur===tur)
const yetkili=tur=>db.rol==='yonetici'||db.rol===tur||verilen('sen',tur)||verilen('sen','yonetici')
const toplulukYetkisi=c=>c==null||c<0?yetkili('yonetici'):yetkili('t'+c)

async function gorselKucult(dosya,en=900){
 const g=await createImageBitmap(dosya),o=Math.min(1,en/Math.max(g.width,g.height)),c=document.createElement('canvas')
 c.width=Math.round(g.width*o);c.height=Math.round(g.height*o);c.getContext('2d').drawImage(g,0,0,c.width,c.height);g.close()
 return c.toDataURL('image/jpeg',.72)
}
// Kapak tasarlayıcı: etkinlik, iş, ekip ve oyunda aynı parça.
function kapakAraci(k,degis){
 window._kapak={k,degis}
 return `<div class="kapakAraci"><div class="onizle">${kapak(k)}</div>
 <div class="secenek desenler" role="group" aria-label="Desen">${desenAd.map((a,i)=>`<button type="button" aria-label="${a}" aria-pressed="${!k.foto&&k.desen===i}" onclick="kapakSec('desen',${i})">${desen(i)}</button>`).join('')}</div>
 <div class="secenek renkler" role="group" aria-label="Renk">${murekkep.map((r,i)=>`<button type="button" aria-label="${renkAd[i]}" aria-pressed="${k.renk===i}" onclick="kapakSec('renk',${i})" style="background:linear-gradient(135deg,${r[0]} 60%,${r[1]} 60%)"></button>`).join('')}</div>
 <label class="ikinci dosya">${im('foto')} ${k.foto?'Başka görsel seç':'Kendi görselini koy'}<input type="file" accept="image/*" onchange="kapakFoto(this)"></label>${k.foto?dug('Görseli kaldır',"kapakSec('foto',null)",'duz'):''}</div>`
}
function kapakSec(a,v){
 const {k,degis}=_kapak
 if(a!=='foto'&&a!=='renk')delete k.foto
 if(v==null)delete k[a];else k[a]=v
 degis(k);document.querySelector('.kapakAraci').outerHTML=kapakAraci(k,degis)
}
async function kapakFoto(inp){
 try{kapakSec('foto',await gorselKucult(inp.files[0],800))}catch{duyur('Bu görsel açılamadı. JPEG ya da PNG dene.')}
}
const yapisSuzgec='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="yapis" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceGraphic" stdDeviation="2.6" result="b"/><feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9"/></filter></defs></svg>'
