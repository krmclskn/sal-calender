// İş = quest, görev, eğitim, seri parçası. Hepsi aynı motordan geçer: adım adım yap, gönder, onay al, iz bırak.
const tumIsler=()=>[...OZEL,...PAKET,...db.ozel]
const isBul=id=>id==='taslak'?taslakIs():tumIsler().find(w=>w.id===id)||KARTLAR.find(w=>w.id===id)
const kayit=id=>db.is[id]
const isDurum=id=>{const k=kayit(id);return !k?'yeni':k.durum}
const DURUM={yeni:'',acik:'Devam ediyor',onayda:'Onayda',duzelt:'Düzeltme istendi',tamam:'Tamamlandı'}
const adimTamam=(w,i)=>!!kayit(w.id)?.adim[i]?.ok
const siradaki=w=>{const j=w.adimlar.findIndex((_,i)=>!adimTamam(w,i));return j<0?w.adimlar.length:j}
const onayGerek=w=>w.onay?w.onay==='sorumlu':w.damga>0||!!w.seri||w.tur==='Açık iş'
const kanitTipi=w=>w.adimlar.some(a=>a.tip==='foto')?['foto','Fotoğraf kanıtı']:w.adimlar.some(a=>a.tip==='bag')?['bag','Bağlantı kanıtı']:w.adimlar.some(a=>a.tip==='yazi')?['yazi','Yazılı teslim']:['isaret','İşaretle']
const dkYaz=w=>w.sure||w.adimlar.reduce((n,a)=>n+(+a.dk||5),0)+' dk'

function isKarti(w,sinif=''){
 const d=isDurum(w.id)
 return link('/is/'+w.id,kapak(w,DURUM[d]||w.tur)+`<span class="kunye"><span>${kacis(dkYaz(w))}</span>${w.havuz?`<b class="para">${w.havuz.toLocaleString('tr')} TL</b>`:w.damga?`<b class="dmg">+${w.damga} damga</b>`:`<span>${w.adimlar.length} adım</span>`}</span>`,'is '+sinif)
}
function isSatiri(w){
 const d=isDurum(w.id),n=siradaki(w)
 return link('/is/'+w.id,kapak(w,'','minik')+`<span><b>${kacis(w.ad)}</b><small>${d==='acik'||d==='duzelt'?n+'/'+w.adimlar.length+' adım':d==='yeni'?TAD(w.c)+(w.ortak!=null?' ve '+KISA[w.ortak]:'')+' · '+kacis(dkYaz(w)):DURUM[d]}</small></span>${w.damga?`<em class="dmg">+${w.damga}</em>`:im('ok')}`,'satir')
}
const kapiAcik=w=>!w.seri||w.id.endsWith('-1')||freeLab||isDurum(SERILER.find(s=>s.id===w.seri).parcalar[0])==='tamam'

sayfa('/is/:id',id=>{
 const w=isBul(id);if(!w)return null
 if(w.kart){git('/deste/'+w.kart,true);return}
 const d=isDurum(id),k=kayit(id),n=siradaki(w),seri=SERILER.find(s=>s.id===w.seri),sorumlu=w.c>=0?TOPLULUKLAR[w.c]?.kisi[0]:null,[ki,kt]=kanitTipi(w)
 const ana=!kimUygun(w)&&d==='yeni'?`<p class="kimNot">${im('kisi')}<span>Bu iş ${kimeAcik(w)} açık.</span></p>`:!kapiAcik(w)?link('/is/'+seri.parcalar[0],'Önce markayı tanı','ana'):d==='yeni'?dug('Başla',`isBasla('${id}')`,'ana'):d==='acik'||d==='duzelt'?link(`/is/${id}/${n<w.adimlar.length?n+1:'bitir'}`,n<w.adimlar.length?`Devam et · ${n+1}. adım`:'Teslimini gözden geçir','ana'):d==='onayda'?link(`/is/${id}/bitir`,'Teslimini gör','ana sakin'):link(`/is/${id}/bitir`,'Yaptığını gör','ana sakin')
 return ust(kacis(w.tur),'',seri?'/seri/'+seri.id:'/kesfet')+`<article class="isSayfa"><div class="anaKapak">${kapak(w,w.tur)}</div>
 <div class="isMetin"><p class="kisa">${kacis(w.ozet)}</p>
 <ul class="olgu"><li><small>Süre</small><b>${kacis(dkYaz(w))}</b></li><li><small>Kanıt</small><b>${kt}</b></li><li><small>Kazanç</small><b class="${w.damga?'dmg':''}">${w.havuz?w.havuz.toLocaleString('tr')+' TL havuz':w.damga?'+'+w.damga+' damga':'İz'}</b></li></ul>
 ${k?.not&&d==='duzelt'?`<p class="notKutu"><b>Düzeltme notu</b>${kacis(k.not)}</p>`:''}
 <div class="yapis">${ana}</div>
 <ol class="adimlar">${liste(w.adimlar,(a,i)=>{const ok=adimTamam(w,i),ic=`<i>${ok?im('tik'):i+1}</i><span><b>${kacis(a.t)}</b><small>${im(a.tip)} ${TIPLER[a.tip][0]}${a.dk?' · '+a.dk+' dk':''}</small></span>`
  return `<li class="${ok?'ok':i===n&&k?'simdi':''}">${k&&d!=='tamam'&&d!=='onayda'&&i<=n?link(`/is/${id}/${i+1}`,ic):`<div>${ic}</div>`}</li>`})}</ol>
 ${w.malzeme?.length?`<details class="ac"><summary>Yanında olsun</summary><ul>${liste(w.malzeme,m=>`<li>${kacis(m)}</li>`)}</ul></details>`:''}
 ${w.ornek?`<details class="ac"><summary>Bitmiş bir örnek</summary><p class="ornek">${kacis(w.ornek)}</p></details>`:''}
 ${w.dikkat?`<details class="ac"><summary>Dikkat</summary><p>${kacis(w.dikkat)}</p></details>`:''}
 ${seri?link('/seri/'+seri.id,`<span><small>Bu iş bir serinin parçası</small><b>${seri.ad}</b></span>${im('ok')}`,'satir kutulu'):w.c>=0?link('/topluluk/'+w.c,amblem(w.c)+`<span><small>Sorumlu ${kacis(kisiAdi(sorumlu))}</small><b>${TAD(w.c)}</b></span>${im('ok')}`,'satir kutulu'):''}${w.ortak!=null?link('/topluluk/'+w.ortak,amblem(w.ortak)+`<span><small>Ortak yürütüyor</small><b>${TAD(w.ortak)}</b></span>${im('ok')}`,'satir kutulu'):''}
 ${bagliBolum(id)}
 ${yapanlar(w)}</div></article>`
})
function yapanlar(w){
 const v=VITRIN.filter(x=>x.is===w.id)
 return v.length?bolum('Bunu yapanlar',`<div class="serit">${liste(v,vitrinKarti)}</div>`):''
}
function isBasla(id){
 if(!kimUygun(isBul(id)))return
 if(kayit(id))return git('/is/'+id+'/1')
 if(isBul(id).kart)return kartBasla(id)
 db.is[id]={durum:'acik',adim:{},bas:bugun()};gunIsle();persist();git('/is/'+id+'/1')
}

// Oynatıcı: her adım kendi sayfası, her türün kendi hareketi.
let taslakYanit={}
function yanitYaz(id,i,v){const k=kayit(id);k.adim[i]={...k.adim[i],...v};persist()}
function adimHazir(a,y){
 if(a.tip==='oku')return true
 if(!y)return false
 if(a.tip==='foto')return (y.foto?.length||0)>=(a.adet||1)
 if(a.tip==='isaret')return a.liste.every((_,j)=>y.isaret?.[j])
 if(a.tip==='test')return a.s.every((_,j)=>y.sec?.[j]!=null)
 if(a.tip==='bag')return /\S{4}/.test(y.bag||'')||!!y.dosya
 return a.alan.every((f,j)=>f.bos||(y.yazi?.[j]||'').trim()&&(!f.dogru||y.yazi[j].trim().toLocaleLowerCase('tr')===f.dogru))
}
const eksikYazi=a=>({foto:'Devam etmek için görseli ekle.',isaret:'Hepsini işaretleyince devam edebilirsin.',test:'Bir şık seç.',bag:'Bağlantını ya da dosyanı ekle.',yazi:'Boş alanları doldur.'}[a.tip]||'')
function adimAlani(w,i){
 const a=w.adimlar[i],y=kayit(w.id)?.adim[i]||{},g=`'${w.id}',${i}`
 if(a.tip==='foto'){
  const f=y.foto||[],n=Math.max(a.adet||1,f.length)
  return `<div class="fotolar ${n===1?'tek':''}">${Array.from({length:n},(_,j)=>f[j]?`<figure><img alt="Eklediğin görsel ${j+1}" src="${kacis(f[j])}">${dug('Değiştir',`fotoSil(${g},${j})`,'ustte')}</figure>`:`<label class="fotoYuva">${im('foto')}<b>${n>1?`${j+1}. görseli ekle`:'Görselini ekle'}</b><small>Çek ya da galeriden seç</small><input type="file" accept="image/*" onchange="fotoEkle(${g},this)"></label>`).join('')}</div>`
 }
 if(a.tip==='isaret')return `<div class="isaretler">${liste(a.liste,(t,j)=>`<label><input type="checkbox" ${y.isaret?.[j]?'checked':''} onchange="isaretle(${g},${j},this.checked)"><i>${im('tik')}</i><span>${kacis(t)}</span></label>`)}</div>`
 if(a.tip==='test')return liste(a.s,(s,j)=>{const v=y.sec?.[j],bilgi=v!=null&&s.d!=null
  return `<fieldset class="soru ${v!=null?'yanitli':''}"><legend>${kacis(s.q)}</legend>${liste(s.o,(o,k)=>`<button type="button" aria-pressed="${v===k}" class="${v===k?'secili':''} ${bilgi&&k===s.d?'dogru':bilgi&&v===k?'yanlis':''}" onclick="testSec(${g},${j},${k})"><i>${'ABCDEF'[k]}</i>${kacis(o)}</button>`)}${bilgi?`<p class="aciklama"><b>${v===s.d?'Evet.':'Değil.'}</b> ${kacis(s.n||'')}</p>`:''}</fieldset>`})
 if(a.tip==='bag')return `<label class="alan">Bağlantı<input type="url" inputmode="url" placeholder="https://" value="${kacis(y.bag||'')}" oninput="yanitYaz(${g},{bag:this.value});adimTus(${g})"></label><label class="ikinci dosya">${im('bag')} ${y.dosya?kacis(y.dosya):'Ya da dosya seç'}<input type="file" onchange="if(this.files[0]){yanitYaz(${g},{dosya:this.files[0].name});tazele()}"></label>`
 if(a.tip==='yazi')return liste(a.alan,(f,j)=>`<label class="alan">${kacis(f.q)}${f.bos?' <small>istersen</small>':''}${f.uzun||(f.ipucu||'').length>32?`<textarea rows="${f.uzun?4:2}" maxlength="1200" placeholder="${kacis(f.ipucu||'')}" oninput="yaziYaz(${g},${j},this.value)">${kacis(y.yazi?.[j]||'')}</textarea>`:`<input ${f.sayi?'type="number" inputmode="numeric"':''} maxlength="200" placeholder="${kacis(f.ipucu||'')}" value="${kacis(y.yazi?.[j]||'')}" oninput="yaziYaz(${g},${j},this.value)">`}</label>`)
 return ''
}
function adimSayfasi(id,no,onizleme){
 const w=isBul(id),i=+no-1,a=w?.adimlar[i];if(!a)return null
 if(w.kart){git('/deste/'+w.kart,true);return}
 if(!kayit(id)){git('/is/'+id,true);return}
 const n=w.adimlar.length,hazir=adimHazir(a,kayit(id).adim[i])
 return ust(`${i+1} / ${n}`,link('/is/'+id,im('carpi'),'evim simge" aria-label="İşin sayfasına dön'),'/is/'+id)+`<div class="oynat"><div class="cubuk" aria-hidden="true">${liste(w.adimlar,(_,j)=>`<i class="${j<i||adimTamam(w,j)?'ok':j===i?'simdi':''}"></i>`)}</div>
 <small class="tipi">${im(a.tip)} ${TIPLER[a.tip][0]}${a.dk?' · '+a.dk+' dk':''}</small><h1>${kacis(a.t)}</h1>${a.m?`<div class="anlat">${w.ozelMi||!/^</.test(a.m)&&!/<(span|a|ul)/.test(a.m)?kacis(a.m):a.m}</div>`:''}
 <div class="adimAlan">${adimAlani(w,i)}</div>
 <div class="alt"><p role="status" class="ipucu">${hazir?'':eksikYazi(a)}</p><button class="ana" id="adimDevam" ${hazir?'':'disabled'} onclick="adimBitir('${id}',${i})">${i===n-1?'Bitir':'Devam'}</button></div></div>`
}
sayfa('/is/:id/bitir',bitirSayfasi)
sayfa('/is/:id/:no',(id,no)=>adimSayfasi(id,no))
function adimTus(id,i){
 const a=isBul(id).adimlar[i],y=kayit(id).adim[i],ok=adimHazir(a,y),b=document.getElementById('adimDevam')
 b.disabled=!ok
 const f=a.alan?.findIndex((f,j)=>f.dogru&&(y.yazi?.[j]||'').trim().length>=f.dogru.length&&y.yazi[j].trim().toLocaleLowerCase('tr')!==f.dogru)
 document.querySelector('.alt .ipucu').textContent=ok?'':f>=0?a.alan[f].yanlis:eksikYazi(a)
}
function yaziYaz(id,i,j,v){const y=[...(kayit(id).adim[i]?.yazi||[])];y[j]=v;yanitYaz(id,i,{yazi:y});adimTus(id,i)}
function isaretle(id,i,j,v){const y=[...(kayit(id).adim[i]?.isaret||[])];y[j]=v;yanitYaz(id,i,{isaret:y});adimTus(id,i)}
function testSec(id,i,j,k){const y=[...(kayit(id).adim[i]?.sec||[])];y[j]=k;yanitYaz(id,i,{sec:y});tazele()}
async function fotoEkle(id,i,inp){
 try{
  const g=await gorselKucult(inp.files[0]),f=[...(kayit(id).adim[i]?.foto||[]),g]
  yanitYaz(id,i,{foto:f});if(kayitHatasi)duyur(kayitHatasi);tazele()
 }catch{duyur('Bu görsel açılamadı. JPEG ya da PNG dene.')}
}
function fotoSil(id,i,j){const f=[...kayit(id).adim[i].foto];f.splice(j,1);yanitYaz(id,i,{foto:f});tazele()}
function adimBitir(id,i){
 const w=isBul(id),a=w.adimlar[i],k=kayit(id)
 if(!adimHazir(a,k.adim[i]))return
 if(w.gunluk&&db.strict&&i&&k.adim[i-1]?.gun===bugun()){duyur('Bugünkü kaydın tamam. Yarın devam.');return}
 yanitYaz(id,i,{ok:true,gun:bugun()});gunIsle();const y=modulKontrol();if(y.length)k.modul=[...(k.modul||[]),...y];persist()
 const n=siradaki(w)
 git(`/is/${id}/${i+1<w.adimlar.length&&n<w.adimlar.length?(adimTamam(w,i+1)?n+1:i+2):n<w.adimlar.length?n+1:'bitir'}`,true)
 if(y.length)duyur('Yeni modül: '+modulAdi(y[0]),'/modul/'+y[0])
}
function teslimHTML(w,k){
 return `<div class="teslim">${liste(w.adimlar,(a,i)=>{const y=k.adim[i]||{}
  const ic=a.tip==='foto'?`<div class="fotolar ${(y.foto?.length||0)<2?'tek':''}">${liste(y.foto||[],f=>`<figure><img alt="" src="${kacis(f)}"></figure>`)}</div>`:a.tip==='yazi'?liste(a.alan,(f,j)=>y.yazi?.[j]?`<p><small>${kacis(f.q)}</small>${kacis(y.yazi[j])}</p>`:''):a.tip==='test'?liste(a.s,(s,j)=>`<p><small>${kacis(s.q)}</small>${kacis(s.o[y.sec?.[j]]||'')}</p>`):a.tip==='isaret'?`<p>${liste(a.liste,t=>`<span class="tikli">${im('tik')} ${kacis(t)}</span>`)}</p>`:a.tip==='bag'?`<p>${/^https?:\/\//.test(y.bag||'')?`<a href="${kacis(y.bag)}" target="_blank" rel="noopener">${kacis(y.bag)}</a>`:kacis(y.dosya||y.bag||'')}</p>`:''
  return ic?`<div><h3>${kacis(a.t)}</h3>${ic}</div>`:''})}</div>`
}
function bitirSayfasi(id){
 const w=isBul(id),k=kayit(id);if(!w)return null
 if(w.kart){git('/deste/'+w.kart,true);return}
 if(!k||siradaki(w)<w.adimlar.length&&k.durum!=='tamam'){git('/is/'+id,true);return}
 const d=k.durum,o=onayGerek(w),kisi=w.c>=0?kisiAdi(TOPLULUKLAR[w.c].kisi[0]):w.seri?'Akro':'SAL ekibi'
 const bas=d==='tamam'?`<div class="kutla">${damgaSesi(w)}<h1>${w.damga?`+${w.damga} damga`:'Bitti.'}</h1><p>${kacis(k.ovgu||'Yaptığın iş ağacında ve vitrininde.')}</p>${yeniModuller(k)}${yeniIzler(k)}</div>`:d==='onayda'?`<div class="metin"><small class="tipi">${im('saat')} Onayda</small><h1>${kacis(kisi)} bakıyor</h1><p>${w.damga?'Onaylanınca damgan kartına kendiliğinden düşer.':'Onaylanınca ağacına kanıt olarak eklenir.'} Düzeltme gerekirse not olarak burada görürsün.</p></div>`:`<div class="metin"><small class="tipi">Son bakış</small><h1>${kacis(w.ad)}</h1><p>${o?`${kacis(kisi)} bunu görecek. Göndermeden önce bir kez oku.`:'Hazırsan bitir; ağacına eklenecek.'}</p></div>`
 const alt=d==='acik'||d==='duzelt'?dug(o?'Onaya gönder':'Bitir',`isGonder('${id}')`,'ana')+link(`/is/${id}/1`,'Bir adıma dön','ikinci'):d==='onayda'?(freeLab&&id!=='taslak'?`<div class="denemeKutu"><small>Deneme · ${kacis(kisi)} yerine karar ver</small><div class="ikili">${dug('Onayla',`isOnayla('${id}')`,'ikinci')}${dug('Düzeltme iste',`isGeri('${id}','Fotoğrafta iz tam seçilmiyor. Bir adım yaklaşıp yeniden dener misin?')`,'ikinci')}</div></div>`:'')+link('/kesfet','Başka bir işe bak','duz'):link(sonrakiIs(w),'Sıradaki iş','ana')+link('/orgu','Örgünü gör','ikinci')
 return ust(d==='tamam'?'Tamamlandı':'Teslim','','/is/'+id)+bas+`<div class="altlik">${alt}</div>`+(d==='tamam'&&id!=='taslak'?bagliBolum(id,'Bu iş neyi besledi?'):'')+teslimHTML(w,k)+(d==='tamam'?`<div class="altlik">${dug(k.vitrin?'Vitrinden kaldır':'Vitrinime koy',`vitrinDegis('${id}')`,'ikinci')}${freeLab?dug('Baştan yap',`eminMisin(this,()=>isSil('${id}'))`,'duz'):''}</div>`:'')
}
const damgaSesi=w=>`<span class="buyukDamga ${w.damga?'':'iz'}">${w.damga?icon('cup'):'<img alt="" src="uygulama/iz/iz-01.svg">'}</span>`
function sonrakiIs(w){
 if(w.seri){const p=SERILER.find(s=>s.id===w.seri).parcalar.find(x=>isDurum(x)!=='tamam'&&x!==w.id);return p?'/is/'+p:'/seri/'+w.seri}
 const a=tumIsler().filter(x=>isDurum(x.id)==='yeni'&&!x.seri&&kimUygun(x)),s=a.find(x=>x.c===w.c)||a.find(x=>x.damga)||a[0]
 return s?'/is/'+s.id:'/kesfet'
}
function isGonder(id){
 const w=isBul(id),k=kayit(id)
 if(siradaki(w)<w.adimlar.length)return
 if(id==='taslak'){duyur('Önizleme burada bitiyor.');return git('/olustur')}
 if(onayGerek(w)){k.durum='onayda';k.gonder=bugun();persist();tazele();scrollTo(0,0)}else isOnayla(id,true)
}
function isOnayla(id,kendi){
 const w=isBul(id),k=kayit(id)
 if(!k||k.durum!=='onayda'&&!kendi||onayGerek(w)&&!freeLab&&!onayVerebilir(w))return
 const egitim=w.tur==='Eğitim'
 k.durum='tamam';k.bitis=bugun();delete k.not
 if(!w.kart)record('is-'+id,w.ad,oranlar[egitim?'egitim':'gorev'],w.damga||0,w.c>=0?w.c:null,w.c>=0?oranlar[egitim?'topEgitim':'topGorev']:0)
 if(w.c>=0||w.damga)yerEkle(1,w.ad)
 k.vitrin=w.adimlar.some(a=>a.tip==='foto')
 k.modul=[...new Set([...(k.modul||[]),...modulKontrol()])];persist();k.iz=izKontrol();persist();tazele();scrollTo(0,0)
}
const onayVerebilir=w=>w.seri?yetkili('firma')||yetkili('yonetici'):toplulukYetkisi(w.c)||w.ortak!=null&&toplulukYetkisi(w.ortak)
function isGeri(id,not){const k=kayit(id);if(k?.durum!=='onayda'||!not.trim())return;k.durum='duzelt';k.not=not.trim();k.geri=(k.geri||0)+1;persist();tazele();scrollTo(0,0)}
function isSil(id){delete db.is[id];delete db.ledger['is-'+id];persist();git('/is/'+id)}
function vitrinDegis(id){const k=kayit(id);k.vitrin=!k.vitrin;persist();tazele()}

// Onay masası: topluluk sorumlusu kendi işlerini, yönetici hepsini görür.
const bekleyenler=()=>Object.keys(db.is).filter(id=>kayit(id).durum==='onayda'&&isBul(id)&&onayVerebilir(isBul(id))).map(isBul)
sayfa('/onay/:id',id=>{
 const w=isBul(id),k=kayit(id)
 if(!w||!onayVerebilir(w))return null
 if(k?.durum!=='onayda')return ust('Teslim')+bos('Bu teslimle işin bitti.',w.c>=0?'/topluluk/'+w.c:'/','Geri dön')
 return ust('Teslimi incele')+`<div class="metin"><small class="tipi">${kacis(db.ad||'Üye')} · ${gunAdi(k.gonder)}</small><h1>${kacis(w.ad)}</h1></div>${w.kabul?.length?`<ul class="olcut">${liste(w.kabul,x=>`<li>${im('tik')}${kacis(x)}</li>`)}</ul>`:''}${teslimHTML(w,k)}
 <div class="altlik">${dug(w.damga?`Onayla · +${w.damga} damga ver`:'Onayla',`isOnayla('${id}')`,'ana')}</div>
 <form class="notlu" onsubmit="event.preventDefault();isGeri('${id}',this.n.value)"><label class="alan">Ya da neyi düzeltsin?<textarea name="n" required rows="3" placeholder="Tek bir şey söyle. İkinci fotoğrafta ölçü görünmüyor."></textarea></label><button class="ikinci">Düzeltme iste</button></form>`
})

// Firma işi
sayfa('/seri/:id',id=>{
 const s=SERILER.find(x=>x.id===id);if(!s)return null
 const p=s.parcalar.map(isBul),n=p.filter(w=>isDurum(w.id)==='tamam').length,m=db.marka[id]||{}
 return ust('Firma işi','','/kesfet')+`<div class="seriBas" style="background:#244eff"><span class="seriDesen">${desen(9)}</span>${etiket('Örnek firma işi')}<h1>${s.ad}</h1><p>${s.ozet}</p><div class="havuz"><b>${s.havuz.toLocaleString('tr')} TL</b><span>ödül havuzu · son gün ${tarihYaz(gunEkle(s.son))}</span></div></div>
 ${m.davet?`<div class="davet"><small>${im('mektup')} Akro seninle tanışmak istiyor</small>${m.davet==='kabul'?`<h2>Bağ kuruldu</h2><p>İletişim bilgin yalnız Akro ile paylaşıldı. Buluşma: MekanSAL, perşembe 15.00. SAL ekibinden biri ilk on dakika yanında olur.</p>`:m.davet==='ret'?'<p>Daveti geri çevirdin. Eserin değerlendirmede kalmaya devam ediyor.</p>':`<h2>“Bardağın yanındaki kalemi kadrajda bırakman hoşumuza gitti.”</h2><p>Kabul edersen iletişim bilgin yalnız Akro ile paylaşılır.</p><div class="ikili">${dug('Tanışalım',`davetYanit('${id}','kabul')`,'ana')}${dug('Şimdi değil',`davetYanit('${id}','ret')`,'ikinci')}</div>`}</div>`:''}
 ${bolum('Beş parça',`<div class="cubuk genis">${liste(p,w=>`<i class="${isDurum(w.id)==='tamam'?'ok':isDurum(w.id)!=='yeni'?'simdi':''}"></i>`)}</div><div class="parcalar">${liste(p,(w,i)=>link('/is/'+w.id,`<i>${isDurum(w.id)==='tamam'?im('tik'):!kapiAcik(w)?im('kilit'):i+1}</i>${kapak(w,'','minik')}<span><b>${w.ad}</b><small>${DURUM[isDurum(w.id)]||w.sure+' · '+w.cikti}</small></span><em>${w.havuz?w.havuz.toLocaleString('tr')+' TL':w.damga?'+'+w.damga+' damga':'Giriş'}</em>`,'parca'))}</div>`,`<small>${n}/5</small>`)}
 ${bolum('Akro ne istiyor?',`<p class="metinP">${s.istek}</p>`)}
 ${bolum('Havuz nasıl bölünüyor?',`<div class="paylar">${liste(s.paylar,([a,t])=>`<div><span>${a}</span><b>${t.toLocaleString('tr')} TL</b><i style="width:${t/s.havuz*200}%"></i></div>`)}</div>`)}
 ${bolum('Bilmen gerekenler',`<ul class="kurallar">${liste(s.kural,k=>`<li>${im('tik')}${k}</li>`)}</ul>`)}
 ${yetkili('firma')?link('/seri/'+id+'/masa',`<span><small>Firma görünümü</small><b>Gelen işlere bak</b></span>${im('ok')}`,'satir kutulu'):''}
 <p class="dipnot">Akro ve tutarlar örnektir. Gerçek iş, firma onayı ve ödeme yöntemi belli olunca açılır.</p>`
})
function davetYanit(id,y){db.marka[id].davet=y;persist();izKontrol();tazele()}
const ORNEK_TESLIM=[['ipek','akro-2','uygulama/mekan/masa.jpg','Pencere kenarı, 08.40. Termosu sandalyenin gölgesine koydum.'],['sena','akro-2','uygulama/mekan/bahce.jpg','Gölet yansıması. Ürün küçük, yer büyük.'],['ege','akro-2','uygulama/mekan/tas.jpg','Taş duvar, tek renk. Logonun rengi kendiliğinden öne çıkıyor.']]
sayfa('/seri/:id/masa',id=>{
 const s=SERILER.find(x=>x.id===id)
 if(!s||!yetkili('firma'))return ust('Firma masası')+bos('Bu masayı yalnız firma ve yönetici görür.','/seri/'+id,'Seriye dön')
 const m=db.marka[id]??={},b=m.begen??={},benim=s.parcalar.filter(p=>['onayda','tamam'].includes(isDurum(p)))
 const kart=(k,ic,ad,not,anahtar)=>`<article class="aday ${b[anahtar]?'secili':''}">${ic}<div><span class="kim">${yuz(k)}<b>${kacis(kisiAdi(k))}</b><small>${ad}</small></span><p>${kacis(not)}</p><div class="ikili">${dug(b[anahtar]?'✓ Seçtin':'Beğen',`begen('${id}','${anahtar}')`,'ikinci')}${b[anahtar]?(k==='sen'?dug(m.davet?({kabul:'Bağ kuruldu',ret:'Şimdi değil dedi',bekliyor:'Davet gitti'}[m.davet]):'Tanışmak istiyorum',`tanis('${id}')`,'ana',m.davet?'disabled':''):dug('Örnek üye','','ikinci','disabled')):''}</div></div></article>`
 return ust('Akro masası','','/seri/'+id)+`<div class="metin"><h1>Gelen işler</h1><p>Beğendiğini seç. Tanışmak istediğin kişiye davet gider; iletişim bilgisi ancak o kabul ederse açılır.</p></div>
 ${liste(benim,p=>{const w=isBul(p),k=kayit(p),f=Object.values(k.adim).flatMap(a=>a.foto||[]).at(-1),y=Object.values(k.adim).flatMap(a=>a.yazi||[]).filter(Boolean)[0]
  return kart('sen',f?`<img alt="" src="${kacis(f)}">`:kapak(w),w.ad,y||w.cikti,'sen-'+p)})}
 ${liste(ORNEK_TESLIM,([k,p,f,n],i)=>kart(k,`<img alt="" src="${f}">`,isBul(p).ad,n,k+i))}`
})
function begen(id,a){const b=db.marka[id].begen;b[a]=!b[a];persist();tazele()}
function tanis(id){db.marka[id].davet='bekliyor';persist();izKontrol();tazele();duyur('Davet gönderildi.','/seri/'+id,'Üyenin gözünden gör')}
