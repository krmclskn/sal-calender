// Takvim, yer hakkı, etkinlik sayfası, etkinlik açma.
const etkinlikler=()=>[...ETKINLIKLER.map((e,i)=>({...e,id:String(i),tarih:gunEkle(e.gun,db.taban),durum:'acik'})),...db.etkinlik].sort((a,b)=>(a.tarih+a.s).localeCompare(b.tarih+b.s))
const etkinlikBul=id=>etkinlikler().find(e=>e.id===id)
const simdiSaat=()=>new Date().toLocaleTimeString('tr',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit'})
const dk=s=>s.split(':').reduce((n,x)=>n*60+ +x,0)
const gecti=e=>e.tarih<bugun()||e.tarih===bugun()&&dk(simdiSaat())>dk(e.e)+15
const canli=e=>db.canli===e.id||e.tarih===bugun()&&dk(simdiSaat())>=dk(e.s)&&dk(simdiSaat())<=dk(e.e)+15
const katDurum=id=>db.kat[id]?.durum
const gelenler=e=>[...(e.dolu||[]),...(katDurum(e.id)?['sen']:[])]
const benimE=e=>e.kisi==='sen'||!!katDurum(e.id)
const bosYer=e=>e.acik-gelenler(e).length
const etkinlikYonet=e=>e.kisi==='sen'||(e.c>=0&&e.c<TOPLULUKLAR.length?toplulukYetkisi(e.c)||e.ortak!=null&&toplulukYetkisi(e.ortak):yetkili('yonetici'))
const yerKime=e=>e.c>=0&&e.c<TOPLULUKLAR.length?KISA[e.c]+(e.ortak!=null?' ve '+KISA[e.ortak]:''):e.diger||(e.kisi==='sen'?db.ad||'Sen':'SAL')
const etkinlikKarti=e=>link('/etkinlik/'+e.id,kapak(e,`${gunAdi(e.tarih)} ${e.s}`,'yatay')+`<span class="kunye"><span>${e.yer} · ${kacis(yerKime(e))}</span><b>${katDurum(e.id)?'Gidiyorsun':bosYer(e)>0?bosYer(e)+' yer':'Dolu'}</b></span>`,'etk')
const etkinlikSatiri=e=>link('/etkinlik/'+e.id,`<time>${e.s}<small>${e.e}</small></time>${kapak(e,'','minik')}<span><b>${kacis(e.ad)}</b><small>${e.yer} · ${kacis(yerKime(e))}</small></span><em class="${katDurum(e.id)==='geliyorum'||e.kisi==='sen'?'benim':''}">${e.durum==='onayda'?'Onayda':e.kisi==='sen'?'Senin':katDurum(e.id)?'Gidiyorsun':e.acik?bosYer(e)>0?bosYer(e)+' yer':'Dolu':'Kapalı'}</em>`,'satir etkS')

// Yer hakkı: takvimde masa açmanın tek anahtarı. Test ve topluluk işleriyle kazanılır.
function yerEkle(n,neden){db.yer.hak=Math.min(6,db.yer.hak+n);db.yer.log.unshift([bugun(),n,neden]);persist()}
const yerler=()=>`<span class="sandalyeler" aria-label="${db.yer.hak} yer hakkın var">${tekrar(6,j=>`<svg viewBox="0 0 24 28" class="${j<db.yer.hak?'dolu':''}" aria-hidden="true"><path d="M6 2h12a2 2 0 0 1 2 2v11H4V4a2 2 0 0 1 2-2ZM3 17h18v4H3ZM5 22h3v5H5ZM16 22h3v5h-3Z"/></svg>`)}</span>`

let takvimGun=''
sayfa('/takvim',()=>{
 const a=etkinlikler(),pz=(new Date(bugun()+'T12:00Z').getUTCDay()+6)%7,bas=gunEkle(-pz),g=Array.from({length:21},(_,i)=>gunEkle(i,bas))
 const sec=a.filter(e=>takvimGun==='benim'?benimE(e):takvimGun?e.tarih===takvimGun:!gecti(e)),gunler=[...new Set(sec.map(e=>e.tarih))]
 return ust('Takvim',link('/etkinlik/ac',im('arti'),'evim simge" aria-label="Etkinlik aç'))+`<div class="takvimKutu"><div class="bas"><h1>${tarihYaz(bugun(),{month:'long'})}</h1><button type="button" class="tab" aria-pressed="${takvimGun==='benim'}" onclick="takvimSec('benim')">Benimkiler</button></div>
 <div class="ay" role="group" aria-label="Günler">${liste(['P','S','Ç','P','C','C','P'],x=>`<small>${x}</small>`)}${liste(g,d=>{const e=a.filter(x=>x.tarih===d),b=e.some(benimE);return `<button type="button" class="${d===bugun()?'bugun':''} ${d<bugun()?'eski':''} ${b?'benim':''}" aria-pressed="${takvimGun===d}" aria-label="${tarihYaz(d)}, ${e.length} etkinlik" onclick="takvimSec('${d}')">${+d.slice(8)}<span>${liste(e.slice(0,3),x=>`<i style="background:${murekkep[x.renk][0]}"></i>`)}</span></button>`})}</div></div>
 ${link(db.yer.hak?'/etkinlik/ac':'/takvim/yer',`${yerler()}<span><b>${db.yer.hak?`${db.yer.hak} yer hakkın var`:'Bu takvimde sen de yer aç'}</b><small>${db.yer.hak?'Kendi masanı kur':'Altı sandalyeyi doldur, ilk masanı kazan'}</small></span>${im('ok')}`,'yerBant')}
 ${liste(gunler,d=>bolum(gunAdi(d),liste(sec.filter(e=>e.tarih===d),etkinlikSatiri),`<small>${tarihYaz(d,{day:'numeric',month:'long'})}</small>`))}${sec.length?'':bos(takvimGun==='benim'?'Henüz bir masaya oturmadın.':'Bu gün boş. İlk masayı sen kurabilirsin.',takvimGun==='benim'?'':'/etkinlik/ac','Etkinlik aç')}`
})
function takvimSec(d){takvimGun=takvimGun===d?'':d;tazele()}

// Ev sahibi testi: her doğru karar masaya bir sandalye koyar.
const EVSAHIBI=[
 S('Masanı açtın, altı kişi yazıldı. Saat geldi, iki kişi var.',['Biraz bekler, iptal ederim','Başlarım, gelen iki kişiyle','Gruba kızgın bir mesaj atarım'],1,'Gelen iki kişi zamanını sana verdi. Masa onlarla başlar.'),
 S('Biri kapıda durmuş, içeri bakıyor.',['Kalkıp adını sorarım','Kendi gelir','Sesimi yükseltirim'],0,'Yeni gelenlerin çoğu ilk otuz saniyede karar verir.'),
 S('O gün hastalandın. Ne yaparsın?',['Gitmem, anlarlar','Akşam özür dilerim','Hemen iptal ederim, yer başkasına açılır'],2,'Erken iptal edersen yer hakkın geri gelir. Haber vermezsen gelmez.'),
 S('Etkinlik bitti, masa dağınık.',['Personel toplar','Birlikte toplar, öyle çıkarız','Fotoğrafını çekerim'],1,'Sonraki masa on beş dakika sonra kuruluyor.'),
 S('Masada bir kişi herkesin yerine konuşuyor.',['Sözü hiç konuşmayana veririm','Bırakırım, anlatsın','Ben daha çok konuşurum'],0,'“Sen ne düşünüyorsun?” çoğu zaman yeter.'),
 S('Davet metni yazıyorsun. Hangisi?',['Kaçırılmayacak bir akşam!','Verimli bir buluşma olacak','İki kavrum tadacağız. Hangisi taze, bulmaya çalış.'],2,'Ne olacağını söyle. Merakı o uyandırır.')
]
const masaCiz=n=>`<svg class="masa" viewBox="0 0 260 190" role="img" aria-label="Masada ${n} sandalye"><g fill="none" stroke="#c5afff" stroke-width="1.5" stroke-dasharray="3 5">${tekrar(6,j=>{const a=(j*60-90)*Math.PI/180;return `<circle cx="${130+100*Math.cos(a)}" cy="${95+70*Math.sin(a)}" r="16"/>`})}</g><g fill="#ff582d">${tekrar(n,j=>{const a=(j*60-90)*Math.PI/180;return `<circle class="${j===n-1?'yeniS':''}" style="transform-origin:${130+100*Math.cos(a)}px ${95+70*Math.sin(a)}px" cx="${130+100*Math.cos(a)}" cy="${95+70*Math.sin(a)}" r="17"/>`})}</g><ellipse cx="130" cy="95" rx="66" ry="40" fill="#f4eedb"/><text x="130" y="104" text-anchor="middle" font-size="26" font-weight="800" fill="#101010">${n}/6</text></svg>`
let ev={i:0,v:null}
sayfa('/takvim/yer',()=>{
 const y=db.yer
 if(y.test)return ust('Yer hakkın','','/takvim')+`<div class="masaKutu">${masaCiz(6)}</div><div class="metin"><h1>${y.hak} yer hakkın var</h1><p>Açık masa 1, kapalı çalışma 2 hak kullanır. En çok 6 hak birikir.</p></div>
 <div class="altlik">${y.hak?link('/etkinlik/ac','Masanı kur','ana'):''}</div>${bolum('Nasıl çoğalır?',`<ul class="kurallar"><li>${im('arti')}<span><b>+1</b> Bir topluluk işini bitir</span></li><li>${im('arti')}<span><b>+1</b> Açtığın masaya misafir gelsin</span></li><li>${im('sol')}<span>Bir gün önceden iptal edersen hakkın geri gelir</span></li></ul>${link('/kesfet','Bir iş seç','ikinci')}`)}
 ${y.log.length?bolum('Hareketler',`<ul class="sade">${liste(y.log.slice(0,12),([d,n,t])=>`<li><span><small>${gunAdi(d)}</small><b>${kacis(t)}</b></span><em>${n>0?'+':''}${n}</em></li>`)}</ul>`):''}`
 const n=ev.i+(ev.v===EVSAHIBI[ev.i]?.d?1:0),s=EVSAHIBI[ev.i]
 return ust('Masanı kur','','/takvim')+`<div class="masaKutu">${masaCiz(n)}</div><fieldset class="soru ${ev.v!=null?'yanitli':''}"><legend>${s.q}</legend>${liste(s.o,(o,k)=>`<button type="button" class="${ev.v===k?(k===s.d?'dogru':'yanlis'):''}" aria-pressed="${ev.v===k}" onclick="evYanit(${k})"><i>${'ABC'[k]}</i>${o}</button>`)}${ev.v!=null?`<p class="aciklama"><b>${ev.v===s.d?'Bir sandalye geldi.':'Bir daha düşün.'}</b> ${ev.v===s.d?s.n:''}</p>`:''}</fieldset>${ev.v===s.d?dug(n===6?'Masayı aç · +2 yer hakkı':'Sıradaki','evIleri()','ana'):ev.i===0&&ev.v==null?'<p class="notu">Altı kısa an. Hepsi bu takvimde gerçekten yaşanıyor. Masa dolunca iki etkinlik açabilirsin.</p>':''}`
})
function evYanit(k){if(ev.v===EVSAHIBI[ev.i].d)return;ev.v=k;tazele()}
function evIleri(){ev={i:ev.i+1,v:null};if(ev.i===6){ev.i=0;db.yer.test=bugun();yerEkle(2,'Ev sahibi testi');izKontrol()}tazele();scrollTo(0,0)}

const kodUret=e=>{const t=Math.floor(Date.now()/3e5);let h=7;for(const c of e.id+t+'sal')h=(h*31+c.charCodeAt(0))%1000003;return String(h%1000000).padStart(6,'0')}
sayfa('/etkinlik/:id',id=>{
 if(id==='ac')return etkAc()
 const e=etkinlikBul(id);if(!e)return null
 const d=katDurum(id),yon=etkinlikYonet(e),g=gelenler(e),bitti=gecti(e)&&db.canli!==id,c=canli(e),b=bosYer(e),w=e.is&&isBul(e.is)
 let eylem=''
 if(e.durum==='onayda')eylem=`<div class="bilgi">${im('saat')}<span><b>Onay bekliyor</b><small>${['Amfi','Salon'].includes(e.yer)?'Bu alan için yüz yüze kısa bir görüşme gerekiyor. SAL ekibi tezgâhta, 12.00–14.00.':'Onaylanınca takvimde herkese görünür.'}</small></span></div>${freeLab||yon&&e.kisi!=='sen'?`<div class="denemeKutu"><small>Deneme · SAL ekibi yerine</small><div class="ikili">${dug('Onayla',`etkOnay('${id}')`,'ikinci')}</div></div>`:''}`
 else if(bitti)eylem=''
 else if(!e.acik)eylem=`<div class="bilgi">${im('kilit')}<span><b>Kapalı çalışma</b><small>Alan bu saatte dolu, davet yok.</small></span></div>`
 else if(e.kisi==='sen')eylem=''
 else if(d==='geldi')eylem=`<div class="bilgi iyi">${im('tik')}<span><b>Buradaydın</b><small>${kacis(db.kat[id].not||'Bir cümlelik iz bırakmak ister misin?')}</small></span></div>${db.kat[id].not?'':`<form class="tekSatir" onsubmit="event.preventDefault();etkNot('${id}',this.n.value)"><input name="n" required maxlength="160" aria-label="Bu masadan kalan" placeholder="Bu masadan sana ne kaldı?"><button class="simge" aria-label="Kaydet">${im('yazi')}</button></form>`}`
 else if(c&&d)eylem=`<form class="kodGir" onsubmit="event.preventDefault();kodDene('${id}',this)"><label>Masadaki 6 haneli kod<input name="kod" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required placeholder="000000"></label><p role="alert" class="ipucu"></p><button class="ana">Buradayım</button></form>${freeLab?`<div class="denemeKutu"><small>Deneme · ev sahibinin ekranındaki kod</small><b class="kod">${kodUret(e)}</b></div>`:''}`
 else eylem=dug(d?im('tik')+' Geliyorsun':b>0?'Geleceğim':'Dolu',`etkKat('${id}')`,'ana'+(d?' sakin':''),!d&&b<=0?'disabled':'')+(d?`<p class="notu">${e.s}’te masadaki kodu gir, katıldığın işlensin. Vazgeçersen düğmeye yeniden dokun.</p>${freeLab?dug('Deneme · etkinliği başlat',`db.canli='${id}';persist();tazele()`,'duz'):''}`:'')
 const kontrol=yon&&!bitti&&e.durum!=='onayda'?`<div class="yonet"><b>${e.kisi==='sen'?'Bu masa senin':'Masayı sen yönetiyorsun'}</b>${c?`<div class="kodGoster"><small>Katılım kodu · 5 dakikada bir yenilenir</small><b class="kod">${kodUret(e)}</b></div>`:`<small>Kod ${gunAdi(e.tarih).toLocaleLowerCase('tr')} ${e.s}’te burada açılır.</small>`}${e.kisi==='sen'?`${freeLab?dug('Deneme · misafirler gelsin',`misafir('${id}')`,'ikinci'):''}${dug('Etkinliği iptal et',`eminMisin(this,()=>etkSil('${id}'))`,'duz')}`:''}</div>`:''
 return ust(kacis(yerKime(e)),'','/takvim')+`<article class="isSayfa"><div class="anaKapak">${kapak(e)}</div><div class="isMetin"><ul class="olgu"><li><small>${gunAdi(e.tarih)}</small><b>${tarihYaz(e.tarih)}</b></li><li><small>Saat</small><b>${e.s}–${e.e}</b></li><li><small>Yer</small><b>${e.yer}</b></li></ul>
 <p class="kisa">${kacis(e.ozet)}</p><div class="yapis">${eylem}</div>${kontrol}
 ${e.sonuc?`<blockquote>${kacis(e.sonuc)}</blockquote>`:''}
 ${e.acik?`<div class="kimler"><span class="yuzler">${liste(bitti?e.geldi||g:g,k=>link(kisiYolu(k),yuz(k)))}${bitti?'':tekrar(Math.max(0,Math.min(8,b)),()=>'<i class="bosYuz"></i>')}</span><small>${bitti?(e.geldi||g).length+' kişi geldi':b>0?`${g.length} kişi geliyor, ${b} yer boş`:'Masa doldu'}</small></div>`:''}
 ${e.plan?.length?bolum('Nasıl geçecek?',`<ol class="plan">${liste(e.plan,([m,t],i)=>{const s=dk(e.s)+e.plan.slice(0,i).reduce((n,p)=>n+ +p[0],0);return `<li><time>${String(Math.floor(s/60)).padStart(2,'0')}.${String(s%60).padStart(2,'0')}</time><span>${kacis(t)}</span><small>${m} dk</small></li>`})}</ol>`):''}
 ${e.getir?bolum('Yanında',`<p class="metinP">${kacis(e.getir)}</p>`):''}
 ${bolum('Ev sahibi',link(kisiYolu(e.kisi),yuz(e.kisi)+`<span><b>${kacis(kisiAdi(e.kisi))}</b><small>${kacis(e.kisi==='sen'?'Bu masayı sen açtın':KISILER[e.kisi]?.soz||'')}</small></span>${im('ok')}`,'satir'))}
 ${w?bolum('Gelmeden dene',isSatiri(w)):e.oyun?bolum('Gelmeden dene',link('/oyun/'+e.oyun,kapak(oyunBul(e.oyun),'','minik')+`<span><b>${oyunBul(e.oyun).ad}</b><small>Üç dakikada öğren</small></span>${im('ok')}`,'satir')):e.seri?bolum('Hangi işin parçası?',link('/seri/'+e.seri,`<span><b>${SERILER[0].ad}</b><small>Beş parça, ${SERILER[0].havuz.toLocaleString('tr')} TL havuz</small></span>${im('ok')}`,'satir kutulu')):''}
 </div></article>`
})
function etkKat(id){if(db.kat[id])delete db.kat[id];else if(bosYer(etkinlikBul(id))>0)db.kat[id]={durum:'geliyorum',tarih:bugun()};persist();tazele()}
function kodDene(id,f){
 const e=etkinlikBul(id)
 if(!canli(e)||f.kod.value!==kodUret(e)){f.querySelector('[role=alert]').textContent='Kod tutmadı. Yenilenmiş olabilir, ekrandakine bir daha bak.';return}
 db.kat[id].durum='geldi';if(db.canli===id)delete db.canli;record('kat-'+id,e.ad,oranlar.katilim,0,e.c>=0?e.c:null,oranlar.topKatilim);gunIsle();persist();izKontrol();tazele()
}
function etkNot(id,n){if(n.trim()){db.kat[id].not=n.trim();persist();tazele()}}
function etkOnay(id){db.etkinlik.find(e=>e.id===id).durum='acik';persist();tazele()}
function misafir(id){const e=db.etkinlik.find(x=>x.id===id);e.dolu=['ege','sena','bora'].slice(0,e.acik);if(!e.odul){e.odul=1;record('ev-'+id,e.ad,oranlar.evsahibi);yerEkle(1,'Masana misafir geldi')}persist();izKontrol();tazele()}
function etkSil(id){const e=db.etkinlik.find(x=>x.id===id);if(gunFark(e.tarih)>=1)yerEkle(e.hak,'İptal edilen masa');db.etkinlik=db.etkinlik.filter(x=>x.id!==id);persist();git('/takvim',true)}

// Etkinlik açma: şablon, kapak, zaman, yer, akış.
const ESAB=[
 ['Sohbet masası','Tek soru, birkaç insan',{ad:'Bir Soruyla Gel',ozet:'Herkes haftanın aklında kalan sorusunu getirir.',renk:0,desen:5,sure:60,acik:7,plan:[[10,'Sorular masaya'],[40,'En çok merak edileni konuş'],[10,'Herkes bir cümle yazar']]}],
 ['Atölye','Elle yapıp çıkılan iş',{ad:'Kartondan Lamba',ozet:'Bir saatte katla, kes, yak. Akşam eve ışıkla dön.',renk:7,desen:7,sure:90,acik:6,plan:[[15,'Göster'],[60,'Yap'],[15,'Işıkları kapat, bak']]}],
 ['Oyun gecesi','Öğret, oyna, boz',{ad:'Üç Oyun, Bir Akşam',ozet:'Üç kısa oyun. Kuralı bilen bilmeyene anlatır.',renk:2,desen:2,sure:90,acik:8,plan:[[10,'Masalar kurulur'],[60,'Tur tur oyna'],[20,'Bir kuralı değiştir']]}],
 ['Kısa sunum','On dakika anlat, sonra konuş',{ad:'On Dakikada Bildiğim',ozet:'Üç kişi, onar dakika. Slayt şart değil.',renk:4,desen:9,sure:60,acik:10,plan:[[30,'Üç kısa anlatım'],[30,'Sorular']]}],
 ['Sahne','Bitmemiş de olur',{ad:'Yarım İşler Gecesi',ozet:'Beş dakikalık, tamamlanmamış bir şey getir.',renk:6,desen:3,sure:90,yer:'Amfi',acik:24,plan:[[10,'Sıra kâğıdı'],[60,'Beşer dakika'],[20,'Birer soru']]}],
 ['Fokus','Sessiz ya da kapalı çalışma',{ad:'Sessiz Masa',ozet:'Telefonlar kutuda. Elli dakika iş, on dakika kahve.',renk:9,desen:4,sure:120,acik:0,plan:[[50,'Çalış'],[10,'Kahve'],[60,'Çalış']]}]
]
const ET=()=>db.taslak.etk
const etkAc=()=>{
 if(!db.yer.hak)return ust('Etkinlik aç','','/takvim')+`<div class="masaKutu">${masaCiz(0)}</div><div class="metin"><h1>${db.yer.test?'Hakkın bitti':'Önce masanı kur'}</h1><p>${db.yer.test?'Bir topluluk işi bitir ya da masana misafir ağırla, yeni hakkın gelsin.':'Altı kısa an, altı sandalye. Masa dolunca takvimde iki etkinliklik yerin olur.'}</p></div>${link(db.yer.test?'/kesfet':'/takvim/yer',db.yer.test?'Bir iş seç':'Başla','ana')}`
 const t=ET()
 if(!t)return ust('Etkinlik aç','','/takvim')+`<div class="metin"><h1>Nasıl bir masa?</h1></div><div class="sablonlar">${liste(ESAB,([ad,ne,v],i)=>`<button type="button" onclick="etkBasla(${i})">${kapak({...v,ad})}<small>${ne}</small></button>`)}</div>`
 const doluluk=etkinlikler().filter(e=>e.tarih===t.tarih&&e.yer===t.yer&&e.durum!=='onayda'),son=dk(t.s)+ +t.sure,hak=t.acik?1:2
 return ust('Yeni etkinlik',`<span class="hak">${db.yer.hak} hak</span>`,'/takvim')+`<div class="editor"><aside>${kapakAraci(t,()=>persist())}</aside><div>
 <label class="alan">Adı<input maxlength="40" value="${kacis(t.ad)}" oninput="ET().ad=this.value;persist();document.querySelector('.onizle').innerHTML=kapak(ET())"></label>
 <label class="alan">Gelen ne yaşayacak?<textarea rows="2" maxlength="180" oninput="ET().ozet=this.value;persist()">${kacis(t.ozet)}</textarea></label>
 <span class="alanBas">Gün</span><div class="gunSec" role="group">${tekrar(14,j=>{const d=gunEkle(j+1);return `<button type="button" aria-pressed="${t.tarih===d}" onclick="etYaz('tarih','${d}')"><small>${tarihYaz(d,{weekday:'short'})}</small>${+d.slice(8)}</button>`})}</div>
 <span class="alanBas">Yer</span><div class="yerSec" role="group">${liste(Object.entries(YERLER),([y,n])=>`<button type="button" aria-pressed="${t.yer===y}" onclick="etYaz('yer','${y}')"><img alt="" src="${YERFOTO[y]}"><b>${y}</b><small>${n} kişi</small></button>`)}</div>
 <div class="ikili"><label class="alan">Başlangıç<select onchange="etYaz('s',this.value)">${liste(['09:00','10:00','11:00','12:30','14:00','15:00','16:00','17:30','18:00','19:00','19:30'],s=>`<option ${s===t.s?'selected':''}>${s}</option>`)}</select></label><label class="alan">Süre<select onchange="etYaz('sure',+this.value)">${liste([45,60,90,120],s=>`<option value="${s}" ${s===t.sure?'selected':''}>${s} dk</option>`)}</select></label></div>
 <div class="gunCizgi" aria-label="${t.yer} o gün">${liste(doluluk,e=>`<i style="left:${(dk(e.s)-540)/7.8}%;width:${(dk(e.e)-dk(e.s))/7.8}%"></i>`)}<i class="sen" style="left:${(dk(t.s)-540)/7.8}%;width:${t.sure/7.8}%"></i></div><small class="cizgiAlt"><span>09.00</span><span>${doluluk.length?liste(doluluk,e=>`${e.s}–${e.e} ${kacis(e.ad)}`):`${t.yer} bu gün boş`}</span><span>22.00</span></small>
 <span class="alanBas">Davet</span><div class="secimler iki"><button type="button" aria-pressed="${t.acik>0}" onclick="etYaz('acik',6)"><b>Açık davet</b><small>Herkes gelebilir · 1 hak</small></button><button type="button" aria-pressed="${!t.acik}" onclick="etYaz('acik',0)"><b>Kapalı çalışma</b><small>Yalnız ekibin · 2 hak</small></button></div>
 ${t.acik?`<div class="ayar"><span class="alanBas">Kaç yer açık?</span><div class="sayac">${dug('−',"etYaz('acik',Math.max(1,ET().acik-1))",'simge','aria-label="Azalt"')}<b>${t.acik}</b>${dug('+',"etYaz('acik',Math.min(YERLER[ET().yer]-ET().ekip,ET().acik+1))",'simge','aria-label="Artır"')}</div></div>`:''}
 <div class="ayar"><span class="alanBas">Sen ve ekibin</span><div class="sayac">${dug('−',"etYaz('ekip',Math.max(1,ET().ekip-1))",'simge','aria-label="Azalt"')}<b>${t.ekip}</b>${dug('+',"etYaz('ekip',Math.min(YERLER[ET().yer]-ET().acik,ET().ekip+1))",'simge','aria-label="Artır"')}</div></div>
 <span class="alanBas">Akış · ${t.plan.reduce((n,p)=>n+ +p[0],0)}/${t.sure} dk</span>${liste(t.plan,([m,x],i)=>`<div class="ekSatir"><select aria-label="Süre" onchange="ET().plan[${i}][0]=+this.value;persist();tazele()">${liste([5,10,15,20,25,30,40,45,50,60,90],n=>`<option value="${n}" ${n===+m?'selected':''}>${n} dk</option>`)}</select><input aria-label="${i+1}. bölüm" maxlength="70" value="${kacis(x)}" oninput="ET().plan[${i}][1]=this.value;persist()">${dug(im('carpi'),`ET().plan.splice(${i},1);persist();tazele()`,'simge','aria-label="Sil"')}</div>`)}${dug(im('arti')+' Bölüm ekle',"ET().plan.push([15,'']);persist();tazele()",'duz')}
 <label class="alan">Yanında ne getirsin?<input maxlength="90" value="${kacis(t.getir||'')}" placeholder="Hiçbir şey de olur" oninput="ET().getir=this.value;persist()"></label>
 <div class="altlik"><p role="alert" class="ipucu"></p>${dug(`Takvime gönder · ${hak} hak`,'etkGonder()','ana')}${dug('Taslağı sil',"eminMisin(this,()=>{delete db.taslak.etk;persist();tazele()})",'duz')}</div></div></div>`
}
function etkBasla(i){db.taslak.etk={yer:'Atölye',s:'17:30',tarih:gunEkle(6),ekip:2,...JSON.parse(JSON.stringify(ESAB[i][2]))};persist();tazele();scrollTo(0,0)}
function etYaz(k,v){const t=ET();t[k]=v;if(k==='yer'){t.ekip=Math.min(t.ekip,YERLER[v]-1);t.acik=Math.min(t.acik,YERLER[v]-t.ekip)}persist();tazele()}
function etkGonder(){
 const t=ET(),bit=dk(t.s)+ +t.sure,hak=t.acik?1:2
 const cak=etkinlikler().find(e=>e.tarih===t.tarih&&e.yer===t.yer&&dk(e.s)<bit+15&&dk(e.e)+15>dk(t.s))
 const h=!t.ad.trim()?'Adını yaz.':!t.ozet.trim()?'Gelen ne yaşayacak, bir cümle yaz.':cak?`${t.yer} ${cak.s}–${cak.e} arası dolu (${cak.ad}). Arada 15 dakika bırak ya da yer değiştir.`:t.plan.some(p=>!p[1].trim())?'Akışta boş bölüm var.':t.plan.reduce((n,p)=>n+ +p[0],0)>t.sure?'Akış, etkinlikten uzun.':db.yer.hak<hak?`Bu masa ${hak} hak istiyor, sende ${db.yer.hak} var.`:''
 if(h){const p=document.querySelector('[role=alert]');p.textContent=h;p.scrollIntoView({block:'center'});return}
 const id='e'+Date.now().toString(36)
 db.yer.hak-=hak;db.yer.log.unshift([bugun(),-hak,t.ad])
 db.etkinlik.push({...t,id,hak,c:-1,e:`${String(Math.floor(bit/60)).padStart(2,'0')}:${String(bit%60).padStart(2,'0')}`,kisi:'sen',dolu:[],durum:'onayda'})
 delete db.taslak.etk;persist();git('/etkinlik/'+id,true)
}
