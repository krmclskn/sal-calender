// Örgü: iş → kanıt → modül → meslek → ekip. Veri orgu-veri.js içindeki HARITA'dan gelir.
// Kaynak yazımı: 'is-kimliği', 'is-kimliği/adım', 'egitim-anahtar', 'etk:Etkinlik adı', 'masa', 'evsahibi', 'ekip', 'fork'.
const ALANRENK={yazilim:4,devre:3,veri:8,tasarim:6,marka:11,oyun:2,zanaat:7,urun:0,isletme:12,anlati:10,saha:9,topluluk:1}
const ALANLAR=Object.fromEntries(Object.keys(ALANRENK).filter(k=>HARITA.alanlar[k]).map(k=>{const a=HARITA.alanlar[k];return [k,{ad:a.ad,grup:a.grup,soz:a.soz,sektor:a.sektor,renk:ALANRENK[k],m:a.moduller.map(m=>[m.ad,m.ne,m.n,m.kaynak])}]}))
const MESLEKLER=HARITA.meslekler,EKIPYOL=HARITA.ekipler
// Modül sırası: 1 → 2 → (3 | 4) → (5 | 6) → 7
const USTU=[[],[0],[1],[1],[2],[3],[4,5]]
const PROFILLER={ogrenci:'Öğrenci',mezun:'Mezun',akademisyen:'Akademisyen',personel:'Personel'}
const profilim=()=>db.profil||'ogrenci'
const kimUygun=w=>!w?.kim?.length||w.kim.includes(profilim())
const kimeAcik=w=>w.kim.map(k=>({ogrenci:'öğrencilere',mezun:'mezunlara',akademisyen:'akademisyenlere',personel:'personele'})[k]).join(' ve ')
const renkS=i=>{const z=murekkep[i][0];return `--z:${z};--m:${z==='#244eff'?'#fff':'#141210'}`}
const isBitti=id=>kayit(id)?.durum==='tamam'
const tasarim=(tur,id)=>TASARIM.has(tur+'/'+id)?`uygulama/tasarim/${tur}/${id}.webp`:''

function kaynakOk(s){
 if(s==='masa')return Object.values(db.kat).some(x=>x.durum==='geldi')
 if(s.startsWith('etk:'))return Object.keys(db.kat).some(id=>db.kat[id].durum==='geldi'&&(ETKINLIKLER[id]?.ad||db.etkinlik.find(e=>e.id===id)?.ad)===s.slice(4))
 if(s==='evsahibi')return db.etkinlik.some(x=>x.dolu?.length)
 if(s==='ekip')return ekipler().some(uyesi)
 if(s==='fork')return !!db.catal.length
 if(s.startsWith('egitim-'))return !!db.ledger[s]
 const [id,n]=s.split('/');return isBitti(id)||!!n&&!!kayit(id)?.adim[n-1]?.ok
}
// Kaynağın ekranda görünen hali: adı, türü, yolu ve bıraktığı kanıt.
function kaynak(s){
 const ok=kaynakOk(s)
 if(s==='masa'||s.startsWith('etk:')){
  const a=etkinlikler().filter(e=>s==='masa'||e.ad===s.slice(4)),e=a.find(x=>katDurum(x.id)==='geldi'),y=e||a.find(x=>!gecti(x)&&x.acik)
  return {s,ad:s==='masa'&&!e?'Bir etkinliğe katıl':(e||a[0]).ad,tur:'Etkinlik',ok,yol:s!=='masa'&&y||e?'/etkinlik/'+(e||y).id:'/takvim',kap:e||a[0],tarih:e?.tarih,yazi:e&&db.kat[e.id].not,uygun:true}
 }
 if(s==='evsahibi'){const e=db.etkinlik.find(x=>x.dolu?.length);return {s,ad:e?.ad||'Kendi masanı aç',tur:'Etkinlik',ok,yol:e?'/etkinlik/'+e.id:'/etkinlik/ac',kap:e||{renk:2,desen:0},tarih:e?.tarih,uygun:true}}
 if(s==='ekip'){const e=ekipler().find(uyesi);return {s,ad:e?.ad||'Bir ekibe gir ya da kur',tur:'Topluluk işi',ok,yol:e?'/ekip/'+e.id:'/ekipler',kap:e||{renk:0,desen:6},yazi:e&&e.uye.find(u=>u[0]==='sen')[1],uygun:true}}
 if(s==='fork'){const o=db.catal[0];return {s,ad:o?.ad||'Bir oyunu forkla',tur:'Oyun',ok,yol:o?'/oyun/'+o.id:'/spatial',kap:o||{renk:10,desen:8},uygun:true}}
 if(s.startsWith('egitim-')){const k=s.slice(7),l=db.ledger[s],g=EGITIM.find(e=>e[0]===k);return {s,ad:l?.label||g[1],tur:'Eğitim',sure:g[2],ok,yol:'/egitim/'+k,kap:{renk:2,desen:7},tarih:l?.date.slice(0,10),uygun:true}}
 const [id,n]=s.split('/'),w=isBul(id),k=kayit(id),y=ok?(n?[k.adim[n-1]]:Object.values(k.adim)):[],a=n&&w.adimlar[n-1]
 return {s,ad:n?a.t:w.ad,tur:n?w.ad+(w.yol?' yolculuğu':''):w.tur,sure:n?a.dk&&a.dk+' dk':dkYaz(w),ok,basladi:!!k&&!ok,yol:w.kart?'/deste/'+w.kart:ok&&!n?`/is/${id}/bitir`:'/is/'+id,kap:w,foto:y.find(x=>x?.foto?.length)?.foto[0],yazi:y.find(x=>x?.yazi?.some(Boolean))?.yazi.find(Boolean),tarih:ok?k?.bitis||(n&&k?.adim[n-1]?.gun):null,uygun:kimUygun(w),kim:w.kim}
}
function alanD(a){
 const r=[]
 ALANLAR[a].m.forEach(([,,h,k],i)=>{const c=k.filter(kaynakOk).length,n=Math.min(h,c),ust=!USTU[i].length||USTU[i].some(j=>r[j].acik);r.push({n,h,c,ust,acik:ust&&n>=h})})
 return r
}
const modulAcik=id=>{const [a,n]=id.split('-');return !!alanD(a)[n-1].acik}
const acikSay=a=>alanD(a).filter(m=>m.acik).length
const yollarim=()=>[...new Set([...(db.yol||[]).filter(a=>ALANLAR[a]),...Object.keys(ALANLAR).filter(acikSay)])]
// Yeni açılan modülleri tarihler; dönen liste kutlama ekranında görünür.
function modulKontrol(){
 db.modul??={};const y=[]
 for(const a in ALANLAR)alanD(a).forEach((m,i)=>{const id=a+'-'+(i+1);if(m.acik&&!db.modul[id]){db.modul[id]=bugun();y.push(id)}else if(!m.acik)delete db.modul[id]})
 return y
}
const modulAdi=id=>{const [a,n]=id.split('-');return ALANLAR[a].m[n-1][0]}
const oneriSirala=k=>k.filter(x=>!x.ok).sort((x,y)=>(y.uygun-x.uygun)||(!!y.basladi-!!x.basladi))
function siradakiModul(){
 const a=yollarim().flatMap(k=>alanD(k).map((m,i)=>({...m,a:k,i,id:k+'-'+(i+1)})).filter(m=>m.ust&&!m.acik))
 if(!a.length)return null
 const puan=m=>m.n/m.h*4+(ALANLAR[m.a].m[m.i][3].some(s=>kaynak(s).basladi)?2:0)+m.i*.1
 const m=a.sort((x,y)=>puan(y)-puan(x))[0]
 return {...m,ad:ALANLAR[m.a].m[m.i][0],is:oneriSirala(ALANLAR[m.a].m[m.i][3].map(kaynak))[0]}
}

// Ters yön: bu iş hangi modülü besler, hangi izi bırakır, hangi mesleğe yaklaştırır?
const BESLER={}
for(const a in ALANLAR)ALANLAR[a].m.forEach(([,,,k],i)=>{for(const s of k)(BESLER[s]??=[]).push(a+'-'+(i+1))})
const besledigi=id=>[...new Set(Object.keys(BESLER).filter(s=>s===id||s.startsWith(id+'/')).flatMap(s=>BESLER[s]))]
const IZVEREN={}
function izVeren(id){
 if(IZVEREN[id])return IZVEREN[id]
 const bos={bitti:new Set(),iz:{}},dolu={bitti:new Set([id]),iz:{}},say=(z,o)=>{try{const n=+IZLER[z][4](o)[0];return n||0}catch{return 0}}
 return IZVEREN[id]=Object.keys(IZLER).filter(z=>say(z,dolu)>say(z,bos))
}
const meslekBul=id=>MESLEKLER.find(m=>m.id===id)
const meslekD=m=>{const a=m.moduller.filter(modulAcik);return {a,n:a.length,h:m.moduller.length,tamam:a.length===m.moduller.length}}
const meslekSira=()=>MESLEKLER.map(m=>({m,d:meslekD(m)})).sort((x,y)=>y.d.n/y.d.h-x.d.n/x.d.h||yollarim().includes(y.m.alan)-yollarim().includes(x.m.alan))
const modulMeslek=id=>MESLEKLER.filter(m=>m.moduller.includes(id))

// Öğrenme tipi: sayı yarışı değil, büyümenin yönü.
function yayilim(say){
 const v=Object.values(say).filter(Boolean);return {enDerin:Math.max(0,...v),genislik:v.length,cift:v.filter(n=>n>=4).length}
}
const sayimim=()=>Object.fromEntries(Object.keys(ALANLAR).map(a=>[a,acikSay(a)]))
function ogrenmeTipi(say){
 const y=yayilim(say),en=Object.keys(say).sort((a,b)=>say[b]-say[a])[0]
 if(y.cift>=2)return ['Bağlayan','İki alanı birden taşıyor, aralarında yol açıyorsun.','baglayan']
 if(y.enDerin>=5)return ['Derin öğrenen',`${ALANLAR[en].ad} alanında köke kadar indin.`,'derin']
 if(y.genislik>=3)return ['Kâşif',`${y.genislik} ayrı alanda iz bıraktın. Merakın yolunu çiziyor.`,'kasif']
 if(y.genislik)return ['Filizlenen',y.genislik===2?'İki yol açtın. Üçüncüsü seni Kâşif yapar.':`İlk dalın ${ALANLAR[en].ad}. Derinleş ya da başka bir yola uzan.`]
 return ['Yolun başında','Tek alanda derinleş ya da birkaçını dene. Ağacın hangisi olduğunu gösterecek.']
}
Object.assign(IZLER,{
 derin:['mu-01','Derin','Bir alanda beş modül açtığında.','Genişlemek kolay görünür. Aynı yere beşinci kez dönmek başka bir merak ister.',o=>[o.enDerin,5]],
 kasif:['mu-02','Kâşif','Üç farklı alanda modül açtığında.','Haritası olmayan insan değil; haritayı yürüyerek çizen insan.',o=>[o.genislik,3]],
 baglayan:['mu-03','Bağlayan','İki alanda dörder modül açtığında.','İki dili birden konuşan, iki masayı aynı masaya çevirir.',o=>[o.cift,2]],
 ogreten:['mu-04','Öğreten','Bildiğini iki ayrı işte başkasına gösterdiğinde.','Anlatabildiğin gün öğrenmiş olursun.',o=>[['exchange','an-051','an-009','demleme-karti','y-usta'].filter(x=>o.bitti.has(x)).length,2]]
})
Object.assign(IZSOZ,{derin:['Aynı yere, daha derine.',4],kasif:['Haritayı yürüyerek çiz.',0],baglayan:['İki masa, tek sohbet.',2],ogreten:['Göster, sonra elini çek.',3]})
// Örgüyle gelen izler: koşulu veriden okunur.
const izKosul={
 yap:v=>o=>[v.yap.filter(x=>o.bitti.has(x)).length,v.n||1],modul:v=>()=>[v.modul.filter(modulAcik).length,v.n||v.modul.length],
 masa:v=>o=>[o.masa||0,v.masa],damga:v=>o=>[o.damga||0,v.damga],deste:v=>o=>[KARTLAR.filter(k=>k.deste===v.deste&&o.bitti.has(k.id)).length,v.n],kart:v=>o=>[o.kart||0,v.kart],
 meslek:v=>()=>[meslekD(meslekBul(v.meslek)).n,meslekBul(v.meslek).moduller.length],alan:v=>o=>[o.genislik||0,v.alan],derin:v=>o=>[o.enDerin||0,v.derin]
}
const kosulTuru=k=>Object.keys(izKosul).find(t=>t in k)
const IZYOL={}
ORGU.izler.forEach((z,i)=>{
 const t=kosulTuru(z.kosul)
 IZLER[z.id]=['iz-'+String(i*7%22+1).padStart(2,'0'),z.ad,z.nasil,z.anlam,izKosul[t](z.kosul)];IZSOZ[z.id]=[z.soz,z.renk]
 IZYOL[z.id]=t==='yap'?(isBul0(z.kosul.yap[0])?.kart?'/deste/'+isBul0(z.kosul.yap[0]).kart:'/is/'+z.kosul.yap[0]):t==='modul'?'/modul/'+z.kosul.modul[0]:t==='meslek'?'/meslek/'+z.kosul.meslek:t==='masa'?'/takvim':t==='damga'?'/kart':t==='deste'||t==='kart'?'/deste':'/gelisim'
})
const GIRIS={masa:'etkinlik',sohbet:'etkinlik',ocak:'etkinlik',yuzler:'etkinlik',deneyim:'kart',an:'kart',mektup:'kart',halka:'damga',derin:'kisilik',kasif:'kisilik',baglayan:'kisilik',ogreten:'kisilik',anlam:'kisilik',sarkac:'kisilik',damla:'meslek',kopru:'meslek',sende:'meslek',yanki:'meslek',buyur:'meslek',sapak:'modul',terazi:'modul',yeni:'modul',...Object.fromEntries(ORGU.izler.map(z=>[z.id,z.giris]))}
const GIRISAD={quest:'Quest',yarisma:'Yarışma',damga:'Damga',etkinlik:'Etkinlik',kart:'Kart',modul:'Gelişim',kisilik:'Kişilik',meslek:'Meslek ve ekip'}
const girisi=k=>GIRIS[k]||'quest'

for(const [k,y] of Object.entries({deniz:{urun:5,topluluk:4,isletme:2},ece:{zanaat:6,topluluk:2},can:{oyun:5,yazilim:2},ada:{yazilim:5,devre:4,topluluk:1},ipek:{tasarim:5,marka:2},ege:{saha:4,veri:2,tasarim:1},bora:{devre:5},sena:{saha:2,tasarim:2,zanaat:1},mert:{anlati:4,oyun:1},arda:{oyun:2,veri:1},nil:{marka:5,tasarim:4,isletme:1},okan:{saha:6,zanaat:3,veri:1}})){
 KISILER[k].yollar=y;const t=ogrenmeTipi(y)[2];if(t&&!KISILER[k].iz.includes(t))KISILER[k].iz.unshift(t)
}

// Mühür: her alanın tek bir işareti var. Modül açıldıkça işaret bir çizgi daha tamamlanır.
const MUHUR={
 yazilim:['50,50','34,30 18,50 34,70','66,30 82,50 66,70','58,26 42,74','18,50 6,50','82,50 94,50','30,90 70,90'],
 devre:['50,50','50,50 50,20','50,50 50,80','50,20 26,20 26,40','50,80 74,80 74,60','26,40 26,64','74,60 74,36'],
 veri:['18,80','36,80 36,64','54,80 54,50','72,80 72,36','18,80 88,80','18,56 36,40 54,26','54,26 72,12 88,18'],
 tasarim:['50,20','50,20 28,78','50,20 72,78','38,54 62,54','16,86 50,94 84,86','50,20 50,6','28,78 72,78'],
 marka:['50,50','28,30 72,30','72,30 72,70','72,70 28,70','28,70 28,30','50,30 50,10','50,70 50,92'],
 oyun:['50,50','26,26','74,74','74,26','26,74','26,26 74,26','26,74 74,74'],
 zanaat:['50,58','26,40 28,62 40,76 60,76 72,62 74,40','26,40 74,40','74,46 90,50 72,62','42,28 47,18 42,8','58,28 63,18 58,8','22,90 78,90'],
 urun:['18,80','18,80 38,80 38,62','38,62 58,62 58,44','58,44 78,44 78,20','78,20 64,32','78,20 92,32','18,94 82,94'],
 isletme:['50,16','50,16 50,84','18,32 82,32','18,32 18,54','82,32 82,54','8,56 28,56','72,56 92,56'],
 anlati:['50,50','36,36 36,64','64,36 64,64','22,24 22,76','78,24 78,76','8,42 8,58','92,42 92,58'],
 saha:['50,50','16,50 50,24 84,50','16,50 50,76 84,50','50,24 50,8','28,32 18,16','72,32 82,16','30,92 70,92'],
 topluluk:['50,50','50,18','78,34','78,66','50,82','22,66','22,34 50,18 78,34 78,66 50,82 22,66 22,34']
}
const muhurC=(a,i,r,w=9)=>`<g fill="none" stroke="${r}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${liste(MUHUR[a].slice(0,i+2),p=>{const n=p.split(' '),u=n.length===1?[n[0]]:[n[0],n.at(-1)];return (n.length>1?`<path d="M${n.join('L')}"/>`:'')+liste(u,q=>{const [x,y]=q.split(',');return `<circle cx="${x}" cy="${y}" r="${n.length===1?w*.95:w*.72}" fill="${r}" stroke="none"/>`})})}</g>`
const dalgali=(n,r,d)=>'M'+tekrar(120,i=>{const a=i/120*Math.PI*2,q=r+d*Math.cos(a*n);return (i?'L':'')+(50+Math.sin(a)*q).toFixed(1)+' '+(50-Math.cos(a)*q).toFixed(1)})+'Z'
// Rozetin kesimi basamakla değişir: çekirdek, tomurcuk, yaprak, çiçek.
const ROZET=[dalgali(1,47,0),dalgali(1,47,0),dalgali(4,45,2.6),dalgali(4,45,2.6),dalgali(6,45,2.6),dalgali(6,45,2.6),dalgali(12,46,2.4)]
const IGNE='M'+tekrar(60,i=>{const a=i/60*Math.PI*2,r=i%5?37.6:36;return `${i?'M':''}${(50+Math.sin(a)*r).toFixed(1)} ${(50-Math.cos(a)*r).toFixed(1)}L${(50+Math.sin(a)*40.4).toFixed(1)} ${(50-Math.cos(a)*40.4).toFixed(1)}`})
const alanR=a=>{const z=murekkep[ALANLAR[a].renk][0];return z==='#244eff'?'#4668ff':z}
const alanK=a=>a==='yazilim'?'#fff':murekkep[ALANLAR[a].renk][1]
function rozetIc(a,i,d,sade){
 const r=alanR(a),k=alanK(a),g=(c,s=.5)=>`<g transform="translate(${50-50*s} ${50-50*s}) scale(${s})">${muhurC(a,i,c,sade?11:8.5)}</g>`
 return d==='acik'?`<path d="${ROZET[i]}" fill="${r}"/>${sade?g(k,.6):`<path d="${ROZET[i]}" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="1.2" transform="translate(2 2) scale(.96)"/><path d="${IGNE}" stroke="${k}" stroke-opacity=".5" stroke-width=".8"/><circle cx="50" cy="50" r="34" fill="none" stroke="${k}" stroke-width="1.3"/>${g(k)}`}`
 :d==='hazir'?`<path d="${ROZET[i]}" fill="#1c1c20" stroke="${r}" stroke-width="${sade?5:2.6}" stroke-dasharray="${sade?'9 7':'5 4'}"/>${sade?'':`<circle cx="50" cy="50" r="34" fill="none" stroke="${r}" stroke-opacity=".3" stroke-width="1"/>`}${g(r,sade?.54:.5)}`
 :`<path d="${ROZET[i]}" fill="#26252b" stroke="#403e48" stroke-width="${sade?4:1.6}"/>${g('#5d5a67',sade?.5:.46)}`
}
const halD=m=>m.acik?'acik':m.ust?'hazir':'kilit'
function rozet(a,i,d,s=''){
 const t=tasarim('modul',a+'-'+(i+1))
 return `<span class="rozet ${d} ${s}">${t?`<img alt="" loading="lazy" src="${t}">`:`<svg viewBox="0 0 100 100" aria-hidden="true">${rozetIc(a,i,d)}</svg>`}</span>`
}

// Renk karıştırma: örgünün arkada kalan teli koyulaşır.
const karis=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')
// Örgü: verilen teller aynı gövdede birbirinin üstünden ve altından geçer. tel={r,ust}: tel, ust yüksekliğinde gövdeden ayrılır.
function orgu(teller,alt,{x=180,adim=58,en=1.7,kal=5.4,s:sik=7}={}){
 const N=teller.length,f=2*Math.PI/adim,sayi=y=>teller.filter(t=>t.ust<=y).length
 // Tel ayrıldıkça gövde incelir; geçiş yumuşak olsun diye çevre ortalanır.
 const A=y=>{let s=0;for(let k=-3;k<=3;k++)s+=Math.max(0,sayi(y+k*7)-1);const v=s/7*en+(s?2.4:0);return v*Math.min(1,(alt-y)/26)}
 const X=(i,y)=>x+A(y)*Math.sin(f*y+i*2*Math.PI/N),Z=(i,y)=>Math.cos(f*y+i*2*Math.PI/N),p=[]
 for(let y=alt;y>Math.min(...teller.map(t=>t.ust));y-=sik)teller.forEach((t,i)=>{if(y>=t.ust)p.push([y,Z(i,y-sik/2),i,Math.max(t.ust,y-sik-1.5)])})
 p.sort((a,b)=>a[1]-b[1])
 return {X,cizim:liste(p,([y,z,i,u])=>{const d=`M${X(i,y).toFixed(1)} ${y.toFixed(1)}L${X(i,(y+u)/2).toFixed(1)} ${((y+u)/2).toFixed(1)}L${X(i,u).toFixed(1)} ${u.toFixed(1)}`;return `<path d="${d}" stroke="#17161a" stroke-width="${kal+2.4}"/><path d="${d}" stroke="${karis(teller[i].r,'#17161a',(1-z)*.24)}" stroke-width="${kal}"${sik===7?' stroke-linecap="round"':''}/>`})}
}
const YER=[[46,0],[79,-9],[102,-42],[114,3],[131,-63],[147,-13],[160,-43]]
const YAPRAK='M0 0C3 -8 11 -11 18 -9C16 -1 9 4 0 0'
function agacCiz(dallar,{kendi,bas,kokler}={}){
 const N=dallar.length,B=64,H=(N?156+N*B:200)+(kokler?86:0)+(kendi?34:0),yer=H-(kokler?112:34),y0=i=>yer-96-i*B
 const tel=dallar.map(({a,d},i)=>({r:d.some(m=>m.acik)?alanR(a):karis(alanR(a),'#26252b',.62),ust:y0(i)+30})),o=N?orgu(tel,yer-6):null
 const boz='#3a3942'
 const dal=liste(dallar,({a,d},i)=>{
  const s=i%2?1:-1,y=y0(i),r=alanR(a),X=n=>180+s*n,P=k=>[X(YER[k][0]),y+YER[k][1]],bx=o.X(i,tel[i].ust)
  const uz=(p,q)=>{const [x1,y1]=P(p),[x2,y2]=P(q);return `<path d="M${x1} ${y1}C${(x1+x2)/2} ${y1} ${(x1+x2)/2} ${y2} ${x2} ${y2}" stroke="${d[q].acik?r:boz}" stroke-width="${d[q].acik?4.6-q*.3:2.6}"/>`}
  // Her kanıt bir yaprak.
  const yap=liste(d,(m,k)=>{const [x,yy]=P(k),R=[13,13,12,12,12,12,17][k];return tekrar(Math.min(3,m.c),j=>{const ac=(k===6?[-128,-52,-90]:[-140,-40,150])[j];return `<path d="${YAPRAK}" fill="${karis(r,'#0c3b26',m.acik?.16+j*.1:.55)}" transform="translate(${x+Math.cos(ac*Math.PI/180)*R*.82} ${yy+Math.sin(ac*Math.PI/180)*R*.82}) rotate(${ac+18}) scale(.62)"/>`})})
  const dug_=liste(d,(m,k)=>{const [x,yy]=P(k),R=[13,13,12,12,12,12,17][k];return `<g class="${m.ust&&!m.acik?'nefes':''}" transform="translate(${x-R} ${yy-R}) scale(${R/50})">${rozetIc(a,k,halD(m),1)}</g>`})
  const ic=`<g fill="none" stroke-linecap="round"><path class="tel" pathLength="1" d="M${bx.toFixed(1)} ${tel[i].ust+2}C${bx.toFixed(1)} ${y+8} ${X(18)} ${y} ${X(46)} ${y}" stroke="${tel[i].r}" stroke-width="5.4"/>${uz(0,1)}${uz(1,2)}${uz(1,3)}${uz(2,4)}${uz(3,5)}${uz(4,6)}${uz(5,6)}</g>${yap}${dug_}<text x="${s<0?2:358}" y="${y+31}" text-anchor="${s<0?'start':'end'}">${ALANLAR[a].ad}</text>`
  return `<g class="dalG" style="--g:${i}">${kendi?`<a href="#/gelisim/${a}" aria-label="${ALANLAR[a].ad}: ${d.filter(m=>m.acik).length} modül açık"><rect x="${s<0?0:206}" y="${y-66}" width="154" height="104" fill="#0000"/>${ic}</a>`:ic}</g>`
 })
 const tepe=N?y0(N-1)-46:yer-86
 const arti=kendi?`<path d="M180 ${N?tel[N-1].ust-2:yer}V${tepe+18}" stroke="#6b6776" stroke-width="2.6" stroke-dasharray="1 8" stroke-linecap="round"/><a href="#/gelisim" aria-label="Yeni yol seç"><rect x="154" y="${tepe-28}" width="52" height="52" fill="#0000"/><path d="${dalgali(4,20,1.6)}" fill="#f4eedb" transform="translate(130 ${tepe-52})"/><path d="M180 ${tepe-9}V${tepe+5}M173 ${tepe-2}H187" stroke="#111" stroke-width="2.8" stroke-linecap="round"/></a>`:''
 // Kökler: ağacı besleyen dört iş türü.
 const kok=kokler?`<g class="kokler" fill="none" stroke-linecap="round">${liste(kokler,([n,t],i)=>{const x=[45,135,225,315][i],b=[172,177,183,188][i],y=yer+66;return `<path d="M${b} ${yer+18}C${b+(x-b)*.12} ${yer+44} ${x} ${yer+34} ${x} ${y-13}" stroke="${n?'#cfc6ae':'#45434d'}" stroke-width="${n?Math.min(6,2.6+n*.35):2}"/>${n?`<path d="M${(b+x)/2} ${yer+39}q${x<180?-9:9} 10 ${x<180?-20:20} 9" stroke="#8f8976" stroke-width="1.6"/>`:''}<text x="${x}" y="${y+4}" text-anchor="middle" class="${n?'':'bosK'}">${n?n+' ':''}${t}</text>`})}</g>`:''
 return `<svg class="agacS" viewBox="0 0 360 ${H}" role="${kendi?'group':'img'}" aria-label="Gelişim ağacı">${kok}${arti}${o?`<g class="govdeG" fill="none" stroke-linecap="butt" stroke-linejoin="round">${o.cizim}</g>`:''}${dal}<path d="${dalgali(4,28,2)}" fill="#f4eedb" transform="translate(130 ${yer-42})"/><text class="kokY" x="180" y="${yer+16}" text-anchor="middle">${kacis(bas)}</text></svg>`
}
const dalMini=(a,d)=>`<span class="dalMini" style="${renkS(ALANLAR[a].renk)}">${liste(d,m=>`<i class="${m.acik?'acik':m.ust?'hazir':''}"></i>`)}</span>`
const koklerim=()=>{const b=Object.keys(db.is).filter(isBitti).map(isBul).filter(Boolean),k=b.filter(w=>w.kart).length,e=b.filter(w=>w.tur==='Eğitim').length+Object.keys(db.ledger).filter(x=>x.startsWith('egitim-')).length
 return [[b.length-k-b.filter(w=>w.tur==='Eğitim').length,'iş'],[e,'eğitim'],[Object.values(db.kat).filter(x=>x.durum==='geldi').length,'etkinlik'],[k,'kart']]}
function agacBolumu(){
 const y=yollarim(),s=siradakiModul()
 return bolum('Gelişim ağacın',`<div class="tuvalK agacT">${agacCiz(y.map(a=>({a,d:alanD(a)})),{kendi:true,bas:(db.ad||'S')[0].toLocaleUpperCase('tr'),kokler:koklerim()})}${s?link('/modul/'+s.id,`${rozet(s.a,s.i,'hazir')}<span><small>Sıradaki modül</small><b>${s.ad}</b></span>${im('ok')}`,'satir agacAlt'):y.length?'':link('/gelisim','İlk yolunu seç','ana')}</div>`,link(y.length?'/orgu':'/gelisim',y.length?'Örgün':'Yol seç','pill'))
}
// Profilde: ağacın hangi mesleklere uzandığı.
function meslekBolumu(){
 const a=meslekSira().filter(x=>x.d.n).slice(0,3)
 return bolum('Nereye uzanıyor?',a.length?liste(a,({m,d})=>meslekSatir(m,d)):link('/meslekler',`${dugum(['tasarim','marka','isletme'])}<span><b>On dört meslek, altı ekip</b><small>Modüller birleşince dışarıya yapabileceğin bir iş olur</small></span>${im('ok')}`,'satir kutulu'),link('/meslekler','Hepsi','pill'))
}
const dugum=(al,s='')=>{
 const u=[...new Set(al)],b=s==='buyuk',o=orgu(u.map(a=>({r:alanR(a),ust:b?-30:4})),b?400:96,b?{x:75,adim:150,en:u.length>3?7:10,kal:15,s:3}:{x:50,adim:46,en:4.6,kal:9,s:3})
 return `<svg class="dugum ${s}" viewBox="${b?'0 0 360 150':'14 0 72 100'}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">${b?`<g transform="matrix(0 1 1 0 0 0)">${o.cizim}</g>`:o.cizim}</svg>`
}
const meslekAlan=m=>m.moduller.map(x=>x.split('-')[0])
const meslekSatir=(m,d=meslekD(m))=>link('/meslek/'+m.id,`${dugum(meslekAlan(m))}<span><b>${m.ad}</b><small>${d.tamam?'Hazırsın':d.n?`${d.h} modülün ${d.n}’${['','i','si','ü','ü','i','sı','si'][d.n]} sende`:m.vaat}</small><span class="mCizgi">${liste(m.moduller,x=>`<i class="${d.a.includes(x)?'ok':''}" style="--z:${alanR(x.split('-')[0])}"></i>`)}</span></span>${im('ok')}`,'satir meslekS')

sayfa('/gelisim',()=>{
 const y=yollarim(),g=[...new Set(Object.values(ALANLAR).map(a=>a.grup))]
 return ust('Gelişim ağacı','','/profil')+`<div class="metin"><h1>Hangi yolda büyümek istiyorsun?</h1><p>Birini ya da birkaçını seç. Yaptığın her iş, seçtiğin dalda bir modül açar.</p></div>`+
 liste(g,x=>bolum(x,`<div class="alanS">${liste(Object.keys(ALANLAR).filter(a=>ALANLAR[a].grup===x),a=>{const A=ALANLAR[a],d=alanD(a),v=y.includes(a),n=d.filter(m=>m.acik).length
  return `<div class="alanK ${v?'var':''}" style="${renkS(A.renk)}">${link('/gelisim/'+a,`${rozet(a,6,n||v?'acik':'kilit')}<b>${A.ad}</b><p>${A.soz}</p>${dalMini(a,d)}`)}${n?`<span class="simge" aria-label="Ağacında">${im('tik')}</span>`:dug(im(v?'tik':'arti'),`yolSec('${a}')`,'simge',`aria-pressed="${v}" aria-label="${A.ad} yolunu ${v?'ağacından çıkar':'ağacına ekle'}"`)}</div>`})}</div>`))+
 `<div class="altlik">${link('/profil','Ağacımı gör','ana')}${link('/meslekler','Mesleklere bak','ikinci')}</div>`
})
function yolSec(a){db.yol??=[];db.yol=db.yol.includes(a)?db.yol.filter(x=>x!==a):[...db.yol,a];persist();tazele()}
// Alan sayfası: iki tel birlikte yükselir, ikinci modülde ayrılır, ustalıkta yeniden birleşir.
const SARMAL=[[50,164],[50,128],[24,94],[76,94],[24,57],[76,57],[50,19]]
sayfa('/gelisim/:a',a=>{
 const A=ALANLAR[a];if(!A)return null
 const d=alanD(a),v=yollarim().includes(a),r=alanR(a),n=d.filter(m=>m.acik).length,boz='#35343b'
 const yol=(p,q)=>{const [x1,y1]=SARMAL[p],[x2,y2]=SARMAL[q];return `M${x1} ${y1}C${x1} ${(y1+y2)/2} ${x2} ${(y1+y2)/2} ${x2} ${y2}`}
 const uz=(p,q)=>`<path d="${yol(p,q)}" stroke="#17161a" stroke-width="4.6"/><path d="${yol(p,q)}" stroke="${d[q].acik?r:boz}" stroke-width="2.6"/>`
 const g=(alt,ust,ok)=>orgu([{r:ok?r:boz,ust},{r:ok?karis(r,'#ffffff',.28):'#45434d',ust}],alt,{x:50,adim:26,en:1.1,kal:2.3}).cizim
 const sar=`<div class="sarmal" style="${renkS(A.renk)}"><svg viewBox="0 0 100 192" aria-hidden="true" fill="none"><g>${g(190,164,true)}${g(164,128,d[1].acik)}</g>${uz(1,2)}${uz(1,3)}${uz(2,4)}${uz(3,5)}${uz(4,6)}${uz(5,6)}</svg>${liste(A.m,([ad],i)=>link(`/modul/${a}-${i+1}`,`${rozet(a,i,halD(d[i]))}<b>${ad}</b>`,`${halD(d[i])}" aria-label="${ad}: ${d[i].acik?'açık':d[i].ust?d[i].n+' / '+d[i].h+' kanıt':'kilitli'}" style="left:${SARMAL[i][0]}cqw;top:${SARMAL[i][1]}cqw;--b:${i===6?27:22}cqw`))}</div>`
 const M=MESLEKLER.filter(m=>meslekAlan(m).includes(a)),s=d.findIndex(m=>m.ust&&!m.acik),ne=s>=0&&oneriSirala(A.m[s][3].map(kaynak))[0]
 return ust(A.ad,'','/profil')+`<div class="alanSay"><div><div class="metin"><h1>${A.soz}</h1><p>${A.sektor}</p></div>${v?'':dug('Bu yolu ağacıma ekle',`yolSec('${a}')`,'ana')}${ne?link(ne.yol,kapak(ne.kap,'','minik')+`<span><small>${A.m[s][0]} için${ne.sure?' · '+kacis(ne.sure):''}</small><b>${kacis(ne.ad)}</b></span>${im('ok')}`,'satir kutulu'):''}</div>${sar}<div>${bolum('Bu dalın uzandığı işler',liste(M,m=>meslekSatir(m)))}</div></div>`
})
const kanitK=k=>link(k.yol,`${k.foto?`<img alt="" src="${kacis(k.foto)}">`:kapak(k.kap,'','minik')}<span><small>${kacis(k.tur)}${k.tarih?' · '+tarihYaz(k.tarih):''}</small><b>${kacis(k.ad)}</b>${k.yazi?`<q>${kacis(k.yazi.length>110?k.yazi.slice(0,108)+'…':k.yazi)}</q>`:''}</span>`,'kanitK')
sayfa('/modul/:id',id=>{
 const [a,n]=id.split('-'),A=ALANLAR[a],M=A?.m[n-1];if(!M)return null
 const i=n-1,m=alanD(a)[i],k=M[3].map(kaynak),var_=k.filter(x=>x.ok),yok=oneriSirala(k),sonra=USTU.map((u,j)=>u.includes(i)?j:-1).filter(j=>j>=0),ms=modulMeslek(id)
 return ust(A.ad,'','/gelisim/'+a)+`<div class="modBas ${m.acik?'acik':''}" style="${renkS(A.renk)}">${rozet(a,i,halD(m),'dev')}<div><h1>${M[0]}</h1><p>${M[1]}</p><small>${m.acik?`${tarihYaz(db.modul?.[id]||bugun())} günü açıldı`:m.ust?`Açmak için ${m.h-m.n} kanıt daha`:'Kilitli'}</small></div></div>
 ${!m.ust?link(`/modul/${a}-${USTU[i][0]+1}`,`${rozet(a,USTU[i][0],'hazir')}<span><small>${m.n>=m.h?'Kanıtın hazır. Önce bunu aç':'Önce bunu aç'}</small><b>${USTU[i].map(j=>A.m[j][0]).join(' ya da ')}</b></span>${im('ok')}`,'satir kutulu rozetS'):''}
 ${var_.length?bolum('Kanıtların',`<div class="kanitlar">${liste(var_,kanitK)}</div>`):''}
 ${yok.length?bolum(m.acik?'Derinleşmek istersen':m.h-m.n>1?`Bunlardan ${m.h-m.n} tanesini yap`:yok.length>1?'Bunlardan birini yap':'Bunu yap',liste(yok,x=>link(x.yol,kapak(x.kap,'','minik')+`<span><b>${kacis(x.ad)}</b><small>${x.uygun?x.basladi?'Devam ediyor · ':'':kimeAcik(x).replace(/^./,c=>c.toLocaleUpperCase('tr'))+' açık · '}${kacis(x.tur)}${x.sure?' · '+kacis(x.sure):''}</small></span>${im('ok')}`,'satir '+(x.uygun?'':'soluk')))):''}
 ${sonra.length&&m.acik?bolum('Buradan nereye?',liste(sonra,j=>link(`/modul/${a}-${j+1}`,`${rozet(a,j,halD(alanD(a)[j]))}<span><b>${A.m[j][0]}</b><small>${A.m[j][1]}</small></span>${im('ok')}`,'satir kutulu rozetS'))):''}
 ${ms.length?bolum('Hangi işin parçası?',liste(ms,x=>meslekSatir(x))):''}`
})
const rozetSatir=x=>{const [a,n]=x.split('-'),d=alanD(a)[n-1];return link('/modul/'+x,`${rozet(a,n-1,halD(d))}<span><b>${ALANLAR[a].m[n-1][0]}</b><small>${ALANLAR[a].ad}${d.acik?'':d.ust?` · ${d.n} / ${d.h} kanıt`:' · kilitli'}</small></span>${d.acik?im('tik'):im('ok')}`,'satir rozetS '+(d.acik?'':'eksik'))}

sayfa('/meslekler',()=>{
 const a=meslekSira(),v=a.filter(x=>x.d.n),y=a.filter(x=>!x.d.n)
 return ust('Meslekler','','/profil')+`<div class="metin"><h1>Modüller birleşince iş olur.</h1><p>Her meslek birkaç alandan modül ister. Tek başına yaparsın ya da ekibini kurarsın.</p></div>${v.length?bolum('Yaklaştıkların',liste(v,x=>meslekSatir(x.m,x.d))):''}${bolum(v.length?'Diğerleri':'Tek başına',liste(y,x=>meslekSatir(x.m,x.d)))}
 ${bolum('Ekip kurup büyütebileceklerin',`<div class="ekipY">${liste(EKIPYOL,e=>link('/kurulus/'+e.id,`${tasarim('meslek',e.id)?`<img alt="" src="${tasarim('meslek',e.id)}">`:dugum(e.roller.map(r=>meslekBul(r).alan),'buyuk')}<span><b>${e.ad}</b><small>${e.fikir}</small></span>`))}</div>`)}`
})
sayfa('/meslek/:id',id=>{
 const m=meslekBul(id);if(!m)return null
 const d=meslekD(m),e=EKIPYOL.filter(x=>x.roller.includes(id)),t=tasarim('meslek',id),k=[...new Set(d.a.flatMap(x=>{const [a,n]=x.split('-');return ALANLAR[a].m[n-1][3].filter(kaynakOk)}))].map(kaynak)
 return ust('Meslek','','/meslekler')+`<div class="meslekB">${t?`<img alt="" src="${t}">`:dugum(meslekAlan(m),'buyuk')}<div><h1>${m.ad}</h1><p>${m.vaat}</p></div></div>
 ${d.tamam?`<div class="hazirK"><h2>Hazırsın.</h2><p>İlk işin: ${m.ilkIs}</p></div>`:''}
 ${bolum(`${d.n} / ${d.h} modül`,liste(m.moduller,rozetSatir))}
 ${d.tamam?'':bolum('İlk işin ne olabilir?',`<p class="metinP">${m.ilkIs}</p>`)}
 ${bolum('Ne teslim edersin?',`<ul class="kurallar">${liste(m.teslim,x=>`<li>${im('tik')}<span>${x}</span></li>`)}</ul>`)}
 ${k.length?bolum('Gösterecek işlerin',`<div class="kanitlar">${liste(k.slice(0,4),kanitK)}</div>`):''}
 ${bolum('İşi almadan önce',`<details class="ac" open><summary>Fiyatı neye göre koyarsın?</summary><p>${m.fiyatla}</p></details><details class="ac"><summary>Neyi yazılı konuşursun?</summary><p>${m.dikkat}</p></details>`)}
 ${e.length?bolum('Ekiple büyürse',liste(e,x=>link('/kurulus/'+x.id,`${dugum(x.roller.map(r=>meslekBul(r).alan))}<span><b>${x.ad}</b><small>${x.fikir}</small></span>${im('ok')}`,'satir meslekS'))):''}`
})
sayfa('/kurulus/:id',id=>{
 const e=EKIPYOL.find(x=>x.id===id);if(!e)return null
 const t=tasarim('meslek',id),ev=e.evreler.map(v=>({...v,n:v.moduller.filter(modulAcik).length})),sira=ev.findIndex(v=>v.n<v.moduller.length)
 return ust('Ekip yolu','','/meslekler')+`<div class="meslekB">${t?`<img alt="" src="${t}">`:dugum(e.roller.map(r=>meslekBul(r).alan),'buyuk')}<div><h1>${e.ad}</h1><p>${e.fikir}</p></div></div>
 ${bolum('Bu masada kimler oturur?',liste(e.roller,r=>{const m=meslekBul(r),k=Object.keys(KISILER).filter(p=>(KISILER[p].yollar[m.alan]||0)>=4);return link('/meslek/'+r,`${dugum(meslekAlan(m))}<span><b>${m.ad}</b><small>${meslekD(m).tamam?'Bu rolü sen alabilirsin':k.length?`${kisiAdi(k[0])} bu alanda (örnek üye)`:'Aranıyor'}</small></span>${im('ok')}`,'satir meslekS')}))}
 ${bolum('Adım adım',`<ol class="evreler">${liste(ev,(v,i)=>`<li class="${i<sira||sira<0?'ok':i===sira?'simdi':''}"><i>${i<sira||sira<0?im('tik'):i+1}</i><div><b>${v.ad}</b><p>${v.ne}</p><div class="rozetD">${liste(v.moduller,x=>{const [a,n]=x.split('-');return link('/modul/'+x,`${rozet(a,n-1,halD(alanD(a)[n-1]))}<small>${modulAdi(x)}</small>`)})}</div></div></li>`)}</ol>`)}
 ${bolum('Şirket olmadan önce',`<p class="metinP">${e.sirket}</p>`)}
 <div class="altlik">${link('/fikir','Ekibini kur','ana')}${link('/ekipler','Açık ekiplere bak','ikinci')}</div>`
})

// Bir işin bağlandığı yerler: iş sayfasında ve bitişte aynı dil.
function bagliBolum(id,ad='Bu iş nereye bağlanır?'){
 const m=besledigi(id),z=izVeren(id),me=[...new Set(m.flatMap(x=>modulMeslek(x)))]
 if(!m.length&&!z.length)return ''
 return bolum(ad,`<div class="bagli">${m.length?`<div class="rozetD">${liste(m.slice(0,6),x=>{const [a,n]=x.split('-');return link('/modul/'+x,`${rozet(a,n-1,halD(alanD(a)[n-1]))}<small>${modulAdi(x)}</small>`)})}</div>`:''}${z.length?`<div class="izD">${liste(z.slice(0,3),k=>link('/iz/'+k,cikart(k,db.iz[k]?'':'bekler')))}</div>`:''}</div>${me.length?`<div class="yollar">${liste(me.slice(0,3),x=>link('/meslek/'+x.id,x.ad+im('ok'),'pill'))}</div>`:''}`)
}
// Örgü günlüğü: ne yaptın, ne bıraktı, neyi açtı?
sayfa('/orgu',()=>{
 modulKontrol()
 const o=[];for(const id in db.is){const k=db.is[id],w=isBul(id);if(w&&id!=='taslak'&&(k.durum==='tamam'||k.modul?.length))o.push({t:k.bitis||k.bas,w,ad:w.ad,tur:w.tur,yol:w.kart?'/deste/'+w.kart:'/is/'+id,m:besledigi(id).filter(modulAcik),z:k.durum==='tamam'?izVeren(id).filter(z=>db.iz[z]):[]})}
 for(const e of etkinlikler())if(katDurum(e.id)==='geldi')o.push({t:e.tarih,w:e,ad:e.ad,tur:'Etkinlik',yol:'/etkinlik/'+e.id,m:(BESLER['etk:'+e.ad]||[]).filter(modulAcik),z:ORGU.izler.filter(z=>z.kosul.masa&&db.iz[z.id]).slice(0,1).map(z=>z.id)})
 for(const k in db.ledger)if(k.startsWith('egitim-'))o.push({t:db.ledger[k].date.slice(0,10),w:{renk:2,desen:7},ad:db.ledger[k].label,tur:'Eğitim',yol:'/egitim/'+k.slice(7),m:(BESLER[k]||[]).filter(modulAcik),z:[]})
 o.sort((a,b)=>b.t.localeCompare(a.t))
 return ust('Örgün','','/profil')+`<div class="metin"><h1>${o.length?'Hangi iş neyi açtı?':'Örgün ilk düğümü bekliyor.'}</h1><p>${o.length?`${o.length} iş, ${Object.keys(db.modul).length} modül, ${izlerim().length} iz.`:'Yaptığın her iş burada durur; açtığı modül ve bıraktığı izle birlikte.'}</p></div>${o.length?`<ol class="orguL">${liste(o,x=>`<li style="--z:${x.m[0]?alanR(x.m[0].split('-')[0]):'#55525d'}">${link(x.yol,kapak(x.w,'','minik')+`<span><small>${kacis(x.tur)} · ${gunAdi(x.t)}</small><b>${kacis(x.ad)}</b></span>`,'satir')}${x.m.length||x.z.length?`<div class="bagli"><div class="rozetD">${liste(x.m.slice(0,4),y=>{const [a,n]=y.split('-');return link('/modul/'+y,`${rozet(a,n-1,'acik')}<small>${modulAdi(y)}</small>`)})}</div>${x.z.length?`<div class="izD">${liste(x.z.slice(0,2),z=>link('/iz/'+z,cikart(z)))}</div>`:''}</div>`:''}</li>`)}</ol>`:link('/deste','Bir kartla başla','ana')}`
})
const yeniModuller=k=>(k.modul||[]).length?`<div class="yeniIz">${liste(k.modul,id=>{const [a,n]=id.split('-');return link('/modul/'+id,`${rozet(a,n-1,'acik')}<span><small>Yeni modül · ${ALANLAR[a].ad}</small><b>${modulAdi(id)}</b></span>`)})}</div>`:''
