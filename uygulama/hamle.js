// Fikirden ekibe: sorun → kanıt → deneme → roller → haftanın panosu → karar.
const ekipBul=id=>db.ekipler?.[id]||EKIPLER.find(e=>e.id===id)
const ekipler=()=>[...Object.values(db.ekipler||{}).filter(e=>e.kurucu==='sen'&&e.durum!=='bitti'),...EKIPLER.map(e=>ekipBul(e.id))]
const ekipYaz=(id,f)=>{db.ekipler??={};const e=db.ekipler[id]??=JSON.parse(JSON.stringify(ekipBul(id)));f(e);persist();return e}
const uyesi=e=>e.uye.some(([k])=>k==='sen')
const bosRol=e=>e.roller.filter(r=>!r.dolu)
const ekipKarti=e=>link('/ekip/'+e.id,kapak(e,'','yatay')+`<span class="ekipAlt">${yuzler(e.uye.map(u=>u[0]))}<span>${bosRol(e).length?liste(bosRol(e),r=>etiket(r.ad)):'Ekip tamam'}</span></span>`,'ekipKart')
sayfa('/ekipler',()=>{
 const r=[...new Set(ekipler().flatMap(e=>bosRol(e).map(x=>x.ad)))],f=db.kv.rol||''
 const a=ekipler().filter(e=>!f||bosRol(e).some(x=>x.ad===f))
 return ust('Ekipler','','/topluluk/0')+`<div class="metin"><h1>Kime ihtiyaç var?</h1></div><div class="suzgec">${dug('Hepsi',"writeLab('rol',null);tazele()",'tab',`aria-pressed="${!f}"`)}${liste(r,x=>dug(x,`writeLab('rol','${kacis(x)}');tazele()`,'tab',`aria-pressed="${f===x}"`))}</div>
 <div class="ekipListe">${liste(a,ekipKarti)}</div>${a.length?'':bos('Bu rol şu an dolu.')}<div class="altlik">${link('/fikir','Kendi fikrini getir','ana')}${link('/ekiplerim','Ekiplerim','ikinci')}</div>`
})
const gunlukTarih=g=>typeof g==='number'?gunEkle(g,db.taban):g
const ekipGunu=e=>e.kurucu==='sen'||e.basla?Math.min(7,Math.max(1,1-gunFark(e.basla))):e.gun
sayfa('/ekip/:id',id=>{
 const e=ekipBul(id);if(!e)return null
 const sahip=e.kurucu==='sen',uye=uyesi(e),b=db.basvuru[id],g=ekipGunu(e),bitti=e.isler.filter(x=>x[2]).length,ist=e.istek||[]
 return ust('Ekip','','/ekipler')+`<div class="ekipHero">${kapak(e,'','yatay')}</div>
 <p class="problem"><b>${kacis(e.kim)}</b>, ${kacis(e.ne)} <mark>${kacis(e.engel)}</mark>.</p>
 ${e.durum==='bakiliyor'?`<div class="bilgi">${im('saat')}<span><b>Deniz ilan metnine bakıyor</b><small>Sen çalışmaya başlayabilirsin. Roller, o onaylayınca herkese görünür.</small></span></div>${freeLab||yetkili('t0')?`<div class="denemeKutu"><small>${yetkili('t0')?'Hamle sorumlusu':'Deneme · Deniz yerine'}</small>${dug('İlanı aç',`ekipYaz('${id}',e=>e.durum='acik');tazele()`,'ikinci')}</div>`:''}`:''}
 ${e.karar?`<div class="bilgi">${im('dal')}<span><b>Karar: ${e.karar.ne}</b><small>${kacis(e.karar.neden)}</small></span></div>`:''}
 ${ist.length?bolum('Katılmak isteyenler',liste(ist,(x,i)=>`<div class="istek"><span class="kim">${yuz(x.kisi)}<b>${kisiAdi(x.kisi)}</b><small>${x.rol.join(' + ')}</small></span><p>${kacis(x.not)}</p><div class="ikili">${dug('Ekibe al',`istekKabul('${id}',${i})`,'ana')}${dug('Teşekkür et',`istekRet('${id}',${i})`,'ikinci')}</div></div>`)):''}
 ${bolum('Bu haftanın denemesi',`<div class="deneme"><div class="gunler" aria-label="${g}. gün">${tekrar(7,j=>`<i class="${j<g?'ok':''}">${j+1}</i>`)}</div><small>${kacis(e.yol)}</small><p>${kacis(e.deneme)}</p><span class="olcuS">${im('tik')} ${kacis(e.olcu)}</span></div>`)}
 ${bosRol(e).length&&!e.karar?bolum('Açık roller',`<div class="roller">${liste(bosRol(e),r=>`<div><b>${kacis(r.ad)}</b><p>${kacis(r.is)}</p><small>${im('saat')} ${kacis(r.saat)}</small></div>`)}</div>${sahip?(freeLab&&e.durum!=='bakiliyor'&&!ist.length?`<div class="denemeKutu"><small>Deneme · biri başvursun</small>${dug('Örnek başvuru getir',`ornekIstek('${id}')`,'ikinci')}</div>`:''):b?`<div class="bilgi">${im(b.durum==='kabul'?'tik':'saat')}<span><b>${b.durum==='kabul'?'Ekiptesin':b.durum==='ret'?'Bu sefer olmadı':'Başvurun '+ekli(kisiAdi(e.kurucu),'de')}</b><small>${b.rol.join(' + ')}</small></span></div>${b.durum==='bekliyor'?`${freeLab?`<div class="denemeKutu"><small>Deneme · ${kisiAdi(e.kurucu)} yerine</small>${dug('Ekibe al',`basvuruKabul('${id}')`,'ikinci')}</div>`:''}${dug('Başvurunu geri çek',`eminMisin(this,()=>{delete db.basvuru['${id}'];persist();tazele()})`,'duz')}`:''}`:!uye?link(`/ekip/${id}/basvur`,bosRol(e).length>1?'Bir ya da birkaç role başvur':'Başvur','ana'):''}`):''}
 ${bolum('Haftanın işleri',`<ul class="pano">${liste(e.isler,([ad,k,ok],i)=>`<li class="${ok?'ok':''}">${uye&&!e.karar?`<button type="button" class="tikKutu" aria-pressed="${!!ok}" aria-label="${kacis(ad)}" onclick="panoTik('${id}',${i})">${ok?im('tik'):''}</button>`:`<i class="tikKutu">${ok?im('tik'):''}</i>`}<span>${kacis(ad)}</span>${k?yuz(k):uye&&!e.karar?dug('Üstlen',`panoAl('${id}',${i})`,'pill'):'<small>Sahipsiz</small>'}</li>`)}</ul>${uye&&!e.karar?`<form class="tekSatir" onsubmit="event.preventDefault();panoEkle('${id}',this.is.value)"><input name="is" required maxlength="80" aria-label="Yeni iş" placeholder="Yeni bir iş"><button class="simge" aria-label="Ekle">${im('arti')}</button></form>`:''}`,`<small>${bitti}/${e.isler.length}</small>`)}
 ${bolum('Günlük',`${uye&&!e.karar?`<form class="tekSatir" onsubmit="event.preventDefault();gunlukYaz('${id}',this.not.value)"><input name="not" required maxlength="240" aria-label="Bugün ne oldu" placeholder="Bugün ne oldu?"><button class="simge" aria-label="Yaz">${im('yazi')}</button></form>`:''}<ol class="gunluk">${liste([...e.gunluk].reverse(),([d,k,t])=>`<li>${yuz(k)}<div><small>${kisiAdi(k)} · ${gunAdi(gunlukTarih(d))}</small><p>${kacis(t)}</p></div></li>`)}</ol>${e.gunluk.length?'':'<p class="metinP">İlk satırı sen yaz.</p>'}`)}
 ${bolum('Neye dayanıyor?',`<p class="metinP"><b>${kacis(e.kanit)}.</b> ${kacis(e.kanitNot)}</p>`)}
 ${bolum('Ekip',liste(e.uye,([k,r])=>link(kisiYolu(k),yuz(k)+`<span><b>${kacis(kisiAdi(k))}</b><small>${kacis(r)}${k===e.kurucu?' · başlatan':''}</small></span>${im('ok')}`,'satir')))}
 ${sahip&&!e.karar?bolum('Yedinci gün',`<form class="karar" onsubmit="event.preventDefault();ekipKarar('${id}',this)"><p class="metinP">Ölçüne bak, birini seç. Bırakmak da bir sonuç.</p><div class="secimler" role="radiogroup">${liste([['Devam','Ölçü tuttu, bir hafta daha'],['Değiştir','Sorun doğru, yol yanlış'],['Bırak','Öğrendik, kapatıyoruz']],([a,n])=>`<label><input type="radio" name="ne" value="${a}" required><b>${a}</b><small>${n}</small></label>`)}</div><label class="alan">Hangi sonuç bunu söyletti?<input name="neden" required maxlength="160" placeholder="Beş kişiden dördü ikinci gün de baktı."></label><button class="ikinci">Kararı kaydet</button></form>`):''}`
})
function panoTik(id,i){ekipYaz(id,e=>{e.isler[i][2]=e.isler[i][2]?0:1;e.isler[i][1]??='sen'});izKontrol();tazele()}
function panoAl(id,i){ekipYaz(id,e=>e.isler[i][1]='sen');tazele()}
function panoEkle(id,t){if(t.trim()){ekipYaz(id,e=>e.isler.push([t.trim(),null,0]));tazele()}}
function gunlukYaz(id,t){if(t.trim()){ekipYaz(id,e=>e.gunluk.push([bugun(),'sen',t.trim()]));gunIsle();persist();tazele()}}
function basvuruKabul(id){
 const b=db.basvuru[id];if(b?.durum!=='bekliyor')return
 b.durum='kabul'
 ekipYaz(id,e=>{e.uye.push(['sen',b.rol.join(' + ')]);e.roller.forEach(r=>{if(b.rol.includes(r.ad))r.dolu='sen'})
  const i=e.isler.find(x=>!x[1]);if(i)i[1]='sen'
  e.gunluk.push([bugun(),e.kurucu,`${db.ad||'Yeni arkadaşımız'} ekibe katıldı. ${b.rol.join(' ve ')} artık onda.`])})
 izKontrol();tazele()
}
function istekKabul(id,i){ekipYaz(id,e=>{const [x]=e.istek.splice(i,1);e.uye.push([x.kisi,x.rol.join(' + ')]);e.roller.forEach(r=>{if(x.rol.includes(r.ad))r.dolu=x.kisi});e.gunluk.push([bugun(),'sen',`${kisiAdi(x.kisi)} ekibe katıldı.`])});db.bagEkip=1;izKontrol();tazele()}
function istekRet(id,i){ekipYaz(id,e=>e.istek.splice(i,1));tazele()}
function ornekIstek(id){ekipYaz(id,e=>{e.istek=[{kisi:'sena',rol:bosRol(e).slice(0,2).map(r=>r.ad),not:'İkisini de yaparım. Önce üç kişiyle konuşur, sonra ne duyduysam onu çizerim. Salı ve perşembe öğleden sonra boşum.'}]});tazele()}
function ekipKarar(id,f){const ne=f.ne.value,neden=f.neden.value.trim();if(!ne||!neden)return;ekipYaz(id,e=>{e.gunluk.push([bugun(),'sen',`Karar: ${ne}. ${neden}`]);if(ne==='Devam'){e.basla=bugun();e.isler=e.isler.filter(x=>!x[2])}else if(ne==='Bırak')e.karar={ne,neden};else e.degis=1});if(ne==='Değiştir'){const e=ekipBul(id);db.taslak.fikir={...e,duzen:id,adim:2};persist();return git('/fikir/3')}tazele();scrollTo(0,0)}

sayfa('/ekip/:id/basvur',id=>{
 const e=ekipBul(id);if(!e)return null
 if(uyesi(e)||db.basvuru[id]){git('/ekip/'+id,true);return}
 return ust('Başvuru','','/ekip/'+id)+`<div class="metin"><h1>${kacis(e.ad)} ekibinde ne yaparsın?</h1><p>Birden fazla seçebilirsin.</p></div><form onsubmit="event.preventDefault();basvur('${id}',this)"><div class="secimler tek">${liste(bosRol(e),r=>`<label><input type="checkbox" name="rol" value="${kacis(r.ad)}"><b>${kacis(r.ad)}</b><small>${kacis(r.is)} ${kacis(r.saat)}.</small></label>`)}</div>
 <label class="alan">Buna yakın ne yaptın?<textarea name="not" required rows="4" maxlength="500" placeholder="Bitmemiş de olabilir. Geçen dönem yurttaki çamaşır sırası için bir çizelge yapmıştım."></textarea></label><p role="alert" class="ipucu"></p><button class="ana">${ekli(kisiAdi(e.kurucu),'e')} gönder</button></form>`
})
function basvur(id,f){
 const rol=[...f.querySelectorAll('[name=rol]:checked')].map(x=>x.value)
 if(!rol.length){f.querySelector('[role=alert]').textContent='En az bir rol seç.';return}
 db.basvuru[id]={rol,not:f.not.value.trim(),durum:'bekliyor',tarih:bugun()};persist();git('/ekip/'+id,true)
}

sayfa('/ekiplerim',()=>{
 const b=ekipler().filter(uyesi),k=Object.entries(db.basvuru).filter(([,x])=>x.durum==='bekliyor')
 return ust('Ekiplerim','','/profil')+(b.length?liste(b,e=>{const s=e.isler.filter(x=>x[1]==='sen'&&!x[2]),g=ekipGunu(e)
  return `<section class="ekipBlok">${link('/ekip/'+e.id,kapak(e,'','yatay'))}<div class="gunler">${tekrar(7,j=>`<i class="${j<g?'ok':''}">${j+1}</i>`)}</div>${s.length?`<small>Senden beklenen</small><ul class="pano">${liste(s,x=>`<li><button type="button" class="tikKutu" aria-label="${kacis(x[0])}" onclick="panoTik('${e.id}',${e.isler.indexOf(x)})"></button><span>${kacis(x[0])}</span></li>`)}</ul>`:'<p class="metinP">Üstünde iş yok. Panodan birini üstlenebilirsin.</p>'}${e.istek?.length?link('/ekip/'+e.id,`<b>${e.istek.length} kişi katılmak istiyor</b>${im('ok')}`,'satir kutulu'):''}</section>`}):bos('Henüz bir ekipte değilsin.','/ekipler','Açık rollere bak'))+
 (k.length?bolum('Yanıt beklediğin',liste(k,([id,x])=>link('/ekip/'+id,kapak(ekipBul(id),'','minik')+`<span><b>${kacis(ekipBul(id).ad)}</b><small>${x.rol.join(' + ')}</small></span>${im('ok')}`,'satir'))):'')+`<div class="altlik">${link('/fikir','Yeni fikir','ana')}</div>`
})

// Fikir formu: her ekranda tek karar.
const FT=()=>db.taslak.fikir
const YOLLAR=[['Konuş','Üç kişiye son yaşadığı anı sor.','Üç kişiyle on beşer dakika konuşacağız; son yaşadıkları anı soracağız.','Üç kişiden ikisi aynı ana takılıyorsa devam.'],['Kâğıttan yap','Ekranları çiz, elinle çalıştır.','Beş ekranı kâğıda çizip üç kişiye elle kullandıracağız.','Üç kişiden ikisi yardım almadan bitirirse devam.'],['Elle yap','Uygulamanın yapacağını bir hafta sen yap.','Bir hafta boyunca işi elle yapıp her sabah sonucu paylaşacağız.','Beş kişi ikinci gün de sorarsa devam.'],['Kapı koy','Tek sayfa hazırla, kim “ben de” diyor bak.','Tek sayfalık bir anlatım asıp kaç kişinin adını bıraktığını sayacağız.','Yüz bakıştan on kişi adını bırakırsa devam.']]
const ROLSEC=[['Araştırma','Üç kişiyle konuş, duyduğunu yaz.'],['Tasarım','İlk ekranı ya da kartı çiz.'],['Yazılım','Denenecek en küçük hali kur.'],['İçerik','Tek sayfalık anlatımı yaz.'],['Donanım','İlk parçayı elde kur.'],['Tanıtım','İlk on kişiyi bul.']]
const FADIM=['Sorun','Kanıt','Deneme','Ekip','Kapak']
const ornekFikir={kim:'Kulübe ilk kez gelenler',ne:'toplantı bittiğinde',engel:'kiminle konuşacağını bilmeden çıkıp gidiyor'}
function fikirEksik(n){const f=FT();return n===1?(!f.kim||!f.ne||!f.engel?'Üç boşluğu da doldur.':''):n===2?(!f.kanit||!f.kanitNot?'Nereden bildiğini seç ve bir cümle yaz.':''):n===3?(!f.yol||!f.deneme||!f.olcu?'Yolunu seç, denemeyi ve ölçüyü yaz.':''):n===4?(!f.benim?'Kendi rolünü seç.':f.roller.some(r=>!r.is.trim())?'Her rolün ilk haftadaki işini yaz.':''):!f.ad?.trim()?'Ekibe bir ad ver.':''}
sayfa('/fikir',()=>{
 const f=FT()
 return ust('Yeni fikir','','/topluluk/0')+`<div class="fikirBas">${kapak({ad:'Çözümü şimdilik unut.',renk:0,desen:5},'','yatay')}</div><div class="metin"><p>Beş kısa ekran. Sonunda elinde bir fikir değil, yedi günlük bir deneme ve aradığın kişiler olacak.</p></div><ol class="yolculuk">${liste(['Kim, nerede takılıyor?','Nereden biliyorsun?','Yedi günde ne denersin?','Kime ihtiyacın var?','Adı ve kapağı'],(t,i)=>`<li><i>${i+1}</i>${t}</li>`)}</ol><div class="altlik">${f?link('/fikir/'+Math.min(5,f.adim||1),'Kaldığın yerden devam','ana')+dug('Baştan başla',"eminMisin(this,()=>{delete db.taslak.fikir;persist();git('/fikir/1')})",'duz'):link('/fikir/1','Başla','ana')}</div>`
})
const falan=(k,ad,ip,uzun)=>`<label class="alan">${ad}${uzun?`<textarea rows="3" maxlength="300" placeholder="${kacis(ip)}" oninput="fYaz('${k}',this.value)">${kacis(FT()[k]||'')}</textarea>`:`<input maxlength="90" placeholder="${kacis(ip)}" value="${kacis(FT()[k]||'')}" oninput="fYaz('${k}',this.value)">`}</label>`
function fYaz(k,v){FT()[k]=v;persist();const p=document.querySelector('.problem');if(p)p.innerHTML=fCumle()}
const fCumle=()=>{const f=FT(),b=(k)=>f[k]?kacis(f[k]):`<u>${ornekFikir[k]}</u>`;return `<b>${b('kim')}</b>, ${b('ne')} <mark>${b('engel')}</mark>.`}
sayfa('/fikir/:n',n=>{
 n=+n;if(!(n>=1&&n<=5))return null
 const f=db.taslak.fikir??={roller:[{ad:'Araştırma',is:'Üç kişiyle konuş, duyduğunu yaz.',saat:'Haftada 2 saat'}],renk:Math.floor(Math.random()*5),desen:3,adim:1}
 for(let i=1;i<n;i++)if(fikirEksik(i)){git('/fikir/'+i,true);return}
 f.adim=n;persist()
 const ic=n===1?`<h1>Kim, nerede takılıyor?</h1><p class="problem canli">${fCumle()}</p>${falan('kim','Kim?',ornekFikir.kim)}${falan('ne','Ne yaparken?',ornekFikir.ne)}${falan('engel','Neye takılıyor?',ornekFikir.engel)}<p class="notu">“Herkes” yazıyorsan daralt. İlk hafta on kişi bulman yeter.</p>`
 :n===2?`<h1>Nereden biliyorsun?</h1><div class="secimler iki">${liste([['Kendim yaşadım','Bir kez değil, birkaç kez'],['Birinden duydum','Adı aklında'],['Gözlemledim','Orada durup izledin'],['Tahmin ediyorum','Dürüst cevap, sorun değil']],([a,b])=>dug(`<b>${a}</b><small>${b}</small>`,`fSec('kanit','${a}')`,'',`aria-pressed="${f.kanit===a}"`))}</div>${falan('kanitNot','Son olduğunda ne oldu?','Salı günü iki yeni kişi geldi, kimse adlarını sormadı, arada çıktılar.',1)}${f.kanit==='Tahmin ediyorum'?'<p class="notu">O zaman ilk haftanın işi belli: Konuşmak. Sonraki ekranda seni orada bekliyor.</p>':''}`
 :n===3?`<h1>Yedi günde ne denersin?</h1><div class="secimler iki">${liste(YOLLAR,([a,b],i)=>dug(`<b>${a}</b><small>${b}</small>`,`fYol(${i})`,'',`aria-pressed="${f.yol===a}"`))}</div>${f.yol?falan('deneme','Tam olarak ne yapacaksınız?',YOLLAR.find(y=>y[0]===f.yol)[2],1)+falan('olcu','Hangi sonuç devam ettirir?',YOLLAR.find(y=>y[0]===f.yol)[3]):''}`
 :n===4?`<h1>Kime ihtiyacın var?</h1><span class="alanBas">Sen ne yapıyorsun?</span><div class="suzgec">${liste(ROLSEC,([a])=>dug(a,`fSec('benim','${a}')`,'tab',`aria-pressed="${f.benim===a}"`))}</div><span class="alanBas">Aradıkların · birden fazla olabilir</span><div class="suzgec">${liste(ROLSEC,([a],i)=>dug(a,`fRol(${i})`,'tab',`aria-pressed="${f.roller.some(r=>r.ad===a)}"`))}</div>${liste(f.roller,(r,i)=>`<div class="rolKart"><b>${r.ad}</b><label class="alan">İlk hafta ne yapacak?<input maxlength="100" value="${kacis(r.is)}" oninput="FT().roller[${i}].is=this.value;persist()"></label><label class="alan">Zamanı<select onchange="FT().roller[${i}].saat=this.value;persist()">${liste(['Haftada 2 saat','Haftada 3 saat','Haftada 5 saat','Tek gün'],s=>`<option ${r.saat===s?'selected':''}>${s}</option>`)}</select></label></div>`)}${f.roller.length?'':'<p class="notu">Tek başına da başlayabilirsin.</p>'}`
 :`<h1>Kapıda ne yazsın?</h1><label class="alan">Ekibin adı<input maxlength="28" value="${kacis(f.ad||'')}" placeholder="İki kelime yeter" oninput="FT().ad=this.value;persist();document.querySelector('.onizle').innerHTML=kapak(FT())"></label>${kapakAraci(f,()=>persist())}<div class="ozetK"><p class="problem">${fCumle()}</p><small>${kacis(f.yol)}</small><p>${kacis(f.deneme)}</p></div>`
 return ust(FADIM[n-1],`${n}/5`,n>1?'/fikir/'+(n-1):'/fikir')+`<div class="oynat"><div class="cubuk">${tekrar(5,j=>`<i class="${j<n-1?'ok':j===n-1?'simdi':''}"></i>`)}</div>${ic}<div class="alt"><p role="alert" class="ipucu"></p>${dug(n<5?'Devam':f.duzen?'Değişikliği kaydet':'Ekibi kur',`fIleri(${n})`,'ana')}${n>1?dug('Önceki soru',`git('/fikir/${n-1}',true)`,'duz'):''}</div></div>`
})
function fSec(k,v){FT()[k]=v;persist();tazele()}
function fYol(i){const f=FT(),y=YOLLAR[i],e=YOLLAR.find(x=>x[0]===f.yol);if(!f.deneme||e&&f.deneme===e[2])f.deneme=y[2];if(!f.olcu||e&&f.olcu===e[3])f.olcu=y[3];f.yol=y[0];persist();tazele()}
function fRol(i){const f=FT(),[ad,is]=ROLSEC[i],j=f.roller.findIndex(r=>r.ad===ad);j<0?f.roller.push({ad,is,saat:'Haftada 2 saat'}):f.roller.splice(j,1);persist();tazele()}
function fIleri(n){
 const e=fikirEksik(n);if(e){document.querySelector('[role=alert]').textContent=e;return}
 if(n<5)return git('/fikir/'+(n+1),true)
 const f=FT(),id=f.duzen||'p'+Date.now().toString(36);db.ekipler??={}
 const eski=db.ekipler[id]
 db.ekipler[id]={id,ad:f.ad.trim(),renk:f.renk,desen:f.desen,foto:f.foto,kurucu:'sen',uye:eski?.uye||[['sen',f.benim]],kim:f.kim,ne:f.ne,engel:f.engel,kanit:f.kanit,kanitNot:f.kanitNot,yol:f.yol,deneme:f.deneme,olcu:f.olcu,roller:f.roller,basla:bugun(),durum:eski?.durum||'bakiliyor',istek:eski?.istek||[],gunluk:eski?.gunluk||[],
 isler:[...f.roller.map(r=>[r.is,r.dolu||null,0]),['Sonucu yaz, yedinci gün karar ver','sen',0]]}
 delete db.taslak.fikir;persist();izKontrol();git('/ekip/'+id,true)
}
