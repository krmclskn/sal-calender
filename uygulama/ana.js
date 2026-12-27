// Ana ekran, karşılama, keşfet, hedef, eğitimler ve açılış.
const EGITIM=[['salGuidePhoto','Ürün fotoğrafı','8 adım',()=>cutCard()],['salGuideVideo','Video reklam','8 adım',()=>videoCard()],['salGuideCode','Claude Code','12 adım',()=>ccCard()],['salGuideCowork','Claude Cowork','10 adım',()=>cwCard()],['salGuideScience','Claude Science','10 adım',()=>scienceCard()],['salMcpSeries2-0','MCP 1','4 adım',()=>mcpKart(0)],['salMcpSeries2-1','MCP 2','4 adım',()=>mcpKart(1)],['salMcpSeries2-2','MCP 3','4 adım',()=>mcpKart(2)]]
const mcpKart=i=>{const d=document.createElement('div');d.innerHTML=mcpCards();return d.children[i].outerHTML}
const egKart=k=>{filter='Tümü';return EGITIM.find(e=>e[0]===k)[3]()}
const devamlar=()=>Object.keys(db.is).filter(id=>id!=='taslak'&&['acik','duzelt'].includes(db.is[id].durum)&&isBul(id)).map(isBul)
function basKismi(){
 const yeni=okunmamis().length
 return `<header class="anaBas"><a href="#/" aria-label="SAL"><img alt="SAL" src="sal.png"></a><div>${link('/posta',im('mektup'),`simge ${yeni?'nokta':''}" aria-label="Posta kutusu${yeni?`, ${yeni} yeni`:''}`)}${yetkili('kasa')?link('/yonetim',icon('qr'),'simge" aria-label="Kasa ve yönetim'):''}${link('/profil',yuz('sen'),'" aria-label="Profil')}</div></header>`
}
function takvimWidget(){
 const e=etkinlikler().filter(x=>!gecti(x)&&x.acik),b=e.find(x=>katDurum(x.id))||e[0],pz=(new Date(bugun()+'T12:00Z').getUTCDay()+6)%7
 return link('/takvim',`<span class="row kicker"><span>${icon('calendar')} Takvim</span>${icon('arrow')}</span><span class="week">${tekrar(7,j=>{const d=gunEkle(j-pz);return `<span>${'PSÇPCCP'[j]}<em class="${d===bugun()?'chosen':''}">${+d.slice(8)}</em></span>`})}</span>${b?`<span class="siradakiE"><small>${katDurum(b.id)?'Gidiyorsun · ':''}${gunAdi(b.tarih)} ${b.s}</small><b>${kacis(b.ad)}</b></span>`:''}`,'widget date')
}
function devamWidget(){
 const w=devamlar()[0]||null,o=Object.keys(db.is).find(id=>db.is[id].durum==='onayda'&&isBul(id))
 if(w){const n=siradaki(w);return link(`/is/${w.id}/${n<w.adimlar.length?n+1:'bitir'}`,`<span class="row kicker">Devam et${icon('arrow')}</span><b>${kacis(w.ad)}</b><span><span class="dots">${liste(w.adimlar,(_,j)=>`<i class="${adimTamam(w,j)?'done':''}"></i>`)}</span><small>${n<w.adimlar.length?`${n+1}. adım · ${kacis(w.adimlar[n].t)}`:'Göndermeye hazır'}</small></span>`,'widget')}
 if(o)return link(`/is/${o}/bitir`,`<span class="row kicker">Onayda${icon('arrow')}</span><b>${kacis(isBul(o).ad)}</b><small>Sonucu burada göreceksin</small>`,'widget')
 const y=OZEL.find(x=>isDurum(x.id)==='yeni')
 return link('/is/'+y.id,`<span class="row kicker">Başla${icon('arrow')}</span><b>${y.ad}</b><small>${y.sure} · +${y.damga} damga</small>`,'widget')
}
// Ağacın ana ekrandaki ucu: sıradaki modül ve onu açacak iş.
function buyumeSeridi(){
 const s=siradakiModul()
 if(!s)return link('/gelisim',`<span class="dalMini renkli">${liste([4,3,6,2,0],i=>`<i style="background:${murekkep[i][0]}"></i>`)}</span><span><b>Ağacın bir yol bekliyor</b><small>Yazılım, tasarım, kahve ya da başka bir şey</small></span>${im('ok')}`,'satir kutulu buyume')
 return link('/modul/'+s.id,`${rozet(s.a,s.i,'hazir')}<span><small>${ALANLAR[s.a].ad} · sıradaki modül</small><b>${s.ad}</b>${s.is?`<small>${kacis(s.is.ad)}${s.is.sure?' · '+kacis(s.is.sure):''}</small>`:''}</span>${im('ok')}`,'satir kutulu buyume')
}
// SAL'ın kendi markası ana ekranda: sıradaki kuruluş işi.
function roasteryBandi(){
 const a=KURULUS.flatMap(([,...k])=>k).map(x=>isBul('w-roastery-'+x)).filter(Boolean),n=a.filter(w=>isDurum(w.id)==='tamam').length,w=a.find(w=>!['tamam','onayda'].includes(isDurum(w.id)));if(!w)return ''
 return `<div class="rstB">${link('/topluluk/4',`<b class="rstL">SAL<br>Roastery</b><p>Bir kahve markasını sıfırdan birlikte kuruyoruz.</p><span class="rstC">${liste(a,x=>`<i class="${isDurum(x.id)==='tamam'?'ok':''}"></i>`)}</span>`)}${link('/is/'+w.id,`<span><small>Sıradaki iş · ${kacis(dkYaz(w))}</small><b>${kacis(w.ad)}</b></span>${im('ok')}`,'satir')}</div>`
}
// Haftanın masaları: büyük resim, tek söz, gün ve boş yer.
function kampusSeridi(){
 const a=etkinlikler().filter(e=>!gecti(e)&&e.acik&&e.foto).slice().sort((x,y)=>y.foto.includes('/sahne/')-x.foto.includes('/sahne/')).slice(0,7)
 return bolum('Kampüste bu hafta',`<div class="serit sahneS">${liste(a,e=>{const y=bosYer(e);return link('/etkinlik/'+e.id,`<img alt="" loading="lazy" src="${kacis(e.foto)}"><span><small>${gunAdi(e.tarih)} ${e.s}</small><b>${kacis(e.ad)}</b></span><em>${katDurum(e.id)?'Gidiyorsun':y>0?y+' yer':'Dolu'}</em>`)})}</div>`,link('/takvim','Takvim','pill'))
}
const damgaIsleri=()=>['one-frame','demleme-karti','akro-2','tek-kural','nerede-takildin','an-004','yesil-cekirdek','unplanned-table'].map(isBul).filter(w=>w&&w.damga&&isDurum(w.id)!=='tamam')
sayfa('/',()=>{
 if(!db.tanisti){git('/hosgeldin',true);return}
 const n=9-damgaSayisi()%9
 return `<div class="ana">${basKismi()}<div class="anaUst"><div class="kartYer">${ticket()}</div><div class="anaSag"><div class="widgets">${devamWidget()}${takvimWidget()}</div>${soruKarti()}</div></div>
 ${buyumeSeridi()}
 ${gunBandi()}
 ${kampusSeridi()}
 ${roasteryBandi()}
 ${bolum('Damga kazan',`<div class="serit">${liste(damgaIsleri(),w=>isKarti(w))}</div>`,`<small>${hediye()>0?'Hediye kahven hazır':`Hediye kahveye ${n}`}</small>`)}
 <div class="ciftKapi">${link('/topluluklar',`<b>Topluluklar</b><span class="logolar">${[0,1,4,2,3].map(amblem).join('')}</span>`)}${link('/spatial','<img alt="Spatial Games" src="spatial.jpg">')}</div>
 ${kesfetHTML()}
 ${link('/hedef',`<span><small>Kart, topluluk, iş, vitrin</small><b>SAL nereye gidiyor?</b></span>${im('ok')}`,'hedefBant')}</div>`
})

// Keşfet: tek uzun raf yerine değişen ritim. Geniş, dar, yan yana.
let kSuz='Hepsi'
const kEslesen=()=>{
 const a=[...db.ozel.slice().reverse(),...OZEL.filter(w=>!w.seri),...PAKET].filter(w=>!w.yol&&isDurum(w.id)!=='tamam'&&kimUygun(w))
 return kSuz==='Damga'?a.filter(w=>w.damga):kSuz==='Üret'?a.filter(w=>w.adimlar.some(x=>['foto','bag'].includes(x.tip))&&w.tur!=='Eğitim'):kSuz==='Öğren'?a.filter(w=>w.tur==='Eğitim'):a
}
const panel=(ad,sat,yol,renk)=>`<div class="kPanel" style="--p:${renk}"><h3>${ad}</h3>${sat}${link(yol,'Hepsi','duz')}</div>`
const yolPaneli=()=>`<div class="kVitrin"><div class="bas"><h3>Yolculuklar</h3>${link('/yolculuklar','Hepsi','pill')}</div>${liste(['y-kosu','y-barista','y-sahne'].map(isBul),yolSatiri)}</div>`
function kesfetHTML(tam){
 const s=SERILER[0],kart=(id,k='')=>{const w=isBul(id);return isKarti(w,k)}
 let ic
 if(kSuz==='Hepsi'&&!tam){
  const is=tumIsler().filter(w=>w.tur==='Açık iş'&&isDurum(w.id)==='yeni').slice(0,3),v=tumVitrin().filter(x=>x.kim!=='sen'),b=tumBulten()[0]
  ic=`<div class="kesfet">${kart('perfect-week')}${kart('ordinary-things')}
  ${link('/seri/'+s.id,`<span class="seriDesen">${desen(9)}</span><small>Firma işi · örnek</small><b>${s.ad}</b><span class="havuzY">${s.havuz.toLocaleString('tr')} TL havuz</span><em>5 parça</em>`,'kSeri')}
  <div class="kCift">${panel('Kampüsten işler',liste(is,isSatiri),'/kesfet/isler','#1c1c20')}${panel('Öğrenmeye başla',liste(EGITIM.slice(0,3),([k,ad,n])=>link('/egitim/'+k,`<span class="egMini">${im('oku')}</span><span><b>${ad}</b><small>${n}</small></span>${im('ok')}`,'satir')),'/kesfet/ogren','#241d3a')}</div>
  ${yolPaneli()}
  <div class="kEgitim">${egKart('salGuidePhoto')}</div>${kart('missing-page')}
  ${bultenKarti(b,'mansete kGenis')}
  ${kart('open-investigation')}<div class="kBetween">${pulse()}</div>
  <div class="kVitrin"><div class="bas"><h3>Vitrinden</h3>${link('/vitrin','Hepsi','pill')}</div><div class="serit">${liste(v.slice(0,7),vitrinKarti)}</div></div>
  ${kart('brief-48')}${kart('exchange')}</div>`
 }else if(kSuz==='Oyna')ic=`<div class="kesfet">${liste(oyunlar(),oyunKarti)}<div class="kBetween">${pulse()}</div>${kart('missing-page')}</div>`
 else ic=`<div class="kesfet">${kSuz==='Hepsi'?yolPaneli():''}${kSuz==='Öğren'?liste(EGITIM,e=>`<div class="kEgitim">${egKart(e[0])}</div>`):''}${liste(kEslesen(),(w,i)=>isKarti(w,kSuz!=='Öğren'&&i%7===2?'enli':''))}</div>`
 return `<section class="bolum" id="kesif"><div class="bas"><h2>Keşfet</h2></div><div class="suzgec">${liste(['Hepsi','Damga','Üret','Öğren','Oyna'],x=>dug(x,`kSec('${x}')`,'tab',`aria-pressed="${kSuz===x}"`))}</div>${ic}</section>`
}
function kSec(x){kSuz=x;const yap=()=>{document.getElementById('kesif').outerHTML=kesfetHTML(yolda()!=='/');draw()};document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches?document.startViewTransition(yap):yap()}
sayfa('/kesfet',()=>ust('')+kesfetHTML(true),()=>draw())
sayfa('/kesfet/isler',()=>{const a=tumIsler().filter(w=>!w.seri&&!w.yol&&w.tur!=='Eğitim'),t=[...new Set(a.map(w=>w.tur))],f=t.includes(db.kv.isTur)?db.kv.isTur:t[0]
 return ust('Kampüsten işler','','/kesfet')+`<div class="suzgec">${liste(t,x=>dug(x,`writeLab('isTur','${x}');tazele()`,'tab',`aria-pressed="${f===x}"`))}</div><div class="kesfet">${liste(a.filter(w=>w.tur===f),(w,i)=>isKarti(w,i%7===2?'enli':''))}</div>`})
sayfa('/kesfet/ogren',()=>ust('Öğren','','/kesfet')+`<div class="kesfet">${liste(tumIsler().filter(w=>w.tur==='Eğitim'),w=>isKarti(w))}${liste(EGITIM,e=>`<div class="kEgitim">${egKart(e[0])}</div>`)}</div>`,()=>draw())

const HEDEF=[['Kart','Kahveni içerken damga biriktirirsin.','Şimdi','/kart',4],['Topluluk','Yan masada ne olduğunu görür, oturursun.','Şimdi','/topluluklar',3],['İş','Küçük, bitirilebilir işler yaparsın. Kanıtı sende kalır.','Şimdi','/kesfet',0],['Vitrin','Yaptıkların bir yerde durur, seni sen anlatmadan anlatır.','Şimdi','/vitrin',2],['Gelir','Firmaların işi küçük parçalara bölünür. Beğenilen kişiyle firma tanışır, iş ödenir.','İlk örnek','/seri/akro',7]]
sayfa('/hedef',()=>ust('')+`<div class="hedefBas"><h1>Bir kahveyle girer, bir işle çıkarsın.</h1><p>SAL, kampüsteki insanları önce aynı masaya, sonra aynı işe getirmek için var.</p></div><div class="hedefler">${liste(HEDEF,([a,t,d,y,r],i)=>link(y,`<i>${i+1}</i><span><small>${d}</small><b>${a}</b><em>${t}</em></span>${im('ok')}`,'hedefK" style="--z:'+murekkep[r][0]+';--m:'+murekkep[r][1]))}</div>`)

const aiSayfa=k=>({salGuidePhoto:'openGuide',salGuideVideo:'openVideo',salGuideScience:'openScience',salGuideCode:'openCode',salGuideCowork:'openCowork'}[k])
const asil={}
sayfa('/egitim/:k',k=>{
 const f=aiSayfa(k),m=k.match(/^salMcpSeries2-([012])$/)
 if(!f&&!m)return null
 main.dataset.sayfa='/egitim';f?asil[f]():asil.openMcp(+m[1])
})
sayfa('/between',()=>{main.dataset.sayfa='/between';asil.enter()})

// Karşılama: ilk görev burada. Basılı tut, ilk mürekkep damlasını bırak.
let hg=0
const PROFILNE={ogrenci:'Öğrenir, dener, ekip bulur',mezun:'Yol gösterir, küçük iş açar',akademisyen:'Sorusunu masaya taşır',personel:'Mekânı ve atölyeyi bilir'}
sayfa('/hosgeldin',()=>{
 const atla=dug('Atla',"db.tanisti=true;persist();git('/',true)",'duz')
 if(hg===0)return `<div class="hosgeldin"><img class="hLogo" alt="SAL" src="sal.png"><div class="kagit damlaK"><svg id="damla" viewBox="0 0 300 300" aria-hidden="true"><g filter="url(#yapis)" fill="#101010"><circle id="dAna" cx="150" cy="150" r="16"/><circle class="uy" cx="150" cy="150" r="9"/><circle class="uy" cx="150" cy="150" r="7"/><circle class="uy" cx="150" cy="150" r="8"/><circle class="uy" cx="150" cy="150" r="5"/><circle class="uy" cx="150" cy="150" r="6"/></g></svg><button type="button" id="damlaB" aria-label="Basılı tut, ilk izini bırak"></button></div><h1>İlk izini bırak.</h1><p>Mürekkebe basılı tut.</p>${atla}</div>`
 if(hg===1)return `<div class="hosgeldin"><img class="hLogo" alt="SAL" src="sal.png"><h1>Masada sana nasıl seslenelim?</h1><form onsubmit="event.preventDefault();db.ad=this.ad.value.trim();persist();hg=2;tazele()"><label class="alan"><span class="gizli">Adın</span><input name="ad" required maxlength="24" autocomplete="given-name" placeholder="Adın" value="${kacis(db.ad)}"></label><button class="ana">Devam</button></form>${atla}</div>`
 if(hg===2)return `<div class="hosgeldin"><img class="hLogo" alt="SAL" src="sal.png"><h1>Kampüste neredesin?</h1><p>Sana açık işleri buna göre gösteririz.</p><div class="masaSec">${liste(Object.entries(PROFILLER),([k,a])=>`<button type="button" aria-pressed="${db.profil===k}" onclick="db.profil='${k}';hg=3;persist();tazele()"><b>${a}</b><small>${PROFILNE[k]}</small></button>`)}</div>${atla}</div>`
 return `<div class="hosgeldin"><img class="hLogo" alt="SAL" src="sal.png"><h1>Kimin masasına yakınsın?</h1><p>Birkaçını seçebilirsin.</p><div class="masaSec">${liste(TOPLULUKLAR,(t,c)=>`<button type="button" aria-pressed="${takipte(c)}" onclick="takipDegis(${c})">${amblem(c)}<b>${KISA[c]}</b><small>${t.yapar[0]}</small></button>`)}</div>${dug('İçeri gir',"db.tanisti=true;hg=0;gunIsle();persist();git('/',true)",'ana')}</div>`
},()=>{
 const b=document.getElementById('damlaB');if(!b)return
 let t=0,r,basla=0;const ana=document.getElementById('dAna'),uy=[...document.querySelectorAll('.uy')]
 const ciz=()=>{ana.setAttribute('r',16+t*52);uy.forEach((c,i)=>{const a=i*1.27+.4,u=t*(70+i%3*22);c.setAttribute('cx',150+Math.cos(a)*u);c.setAttribute('cy',150+Math.sin(a)*u)})}
 const don=z=>{t+=(z-basla)/1100;basla=z;if(t>=1){t=1;ciz();b.disabled=true;setTimeout(()=>{hg=1;tazele()},420);return}ciz();r=requestAnimationFrame(don)}
 const bas=e=>{if(r||t>=1)return;e.preventDefault();basla=performance.now();r=requestAnimationFrame(don)},bir=()=>{cancelAnimationFrame(r);r=0;if(t<1&&t>0){t=0;ciz()}}
 b.onpointerdown=bas;b.onpointerup=b.onpointerleave=b.onpointercancel=bir;b.oncontextmenu=e=>e.preventDefault();b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')bas(e)};b.onkeyup=bir;birakirken(()=>cancelAnimationFrame(r))
})

// Eski ekranların düğmeleri de aynı adres düzenine bağlanır.
async function uygulamaAc(){
 for(const k of ['openGuide','openVideo','openScience','openCode','openCowork','openMcp','enter'])asil[k]=window[k]
 const G={openGuide:'salGuidePhoto',openVideo:'salGuideVideo',openScience:'salGuideScience',openCode:'salGuideCode',openCowork:'salGuideCowork'}
 for(const k in G)window[k]=()=>git('/egitim/'+G[k])
 window.openMcp=i=>git('/egitim/salMcpSeries2-'+i)
 window.enter=()=>git('/between')
 window.go=p=>p===4?git('/profil'):geri('/')
 window.render=()=>tazele()
 window.run=async()=>{esitle();return true}
 window.wallet=()=>git('/kart')
 window.openClubs=()=>git('/topluluklar')
 window.openGames=()=>git('/spatial')
 window.memberPage=()=>git('/profil')
 window.show=(b,i)=>{main.innerHTML=ust(b)+`<div class="metin">${i}</div>`}
 account={id:db.id,email:db.ad||'Üye'}
 modal.remove()
 document.head.insertAdjacentHTML('beforeend',`<style>${kesimStil()}</style>`)
 document.body.insertAdjacentHTML('beforeend',yapisSuzgec);document.body.classList.add('uyg')
 if(gunFark(db.taban)<-5){for(const id in db.kat)if(/^\d+$/.test(id)&&db.kat[id].durum!=='geldi')delete db.kat[id];db.taban=bugun()}
 if(!db.yetki.length&&!db.yetkiKuruldu){db.yetki=[['deniz','t0'],['ece','t1'],['can','t2'],['ada','t3'],['nil','t4'],['bora','kasa']].map(([kisi,tur])=>({kisi,tur,veren:'SAL ekibi',tarih:gunEkle(-9)}));db.yetkiKuruldu=1}
 if(!db.yetki.some(y=>y.tur==='t4')&&db.yetkiKuruldu===1){db.yetki.push({kisi:'nil',tur:'t4',veren:'SAL ekibi',tarih:bugun()});db.yetkiKuruldu=2}
 if(db.tanisti)gunIsle()
 persist();esitle();await loadBetween()
 if(location.hash==='#spatial-games')history.replaceState(null,'','#/spatial')
 if(location.hash==='#topluluklar')history.replaceState(null,'','#/topluluklar')
 sayfaKur();gecisle();acildi=true
}
