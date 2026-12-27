// İş oluşturucu: şablon seç, adımları tek tek kur, her adımın türünü belirle, üye gözüyle dene, yayınla.
const SABLONLAR=[
 {ad:'Fotoğraf avı',renk:7,desen:4,ne:'Bul, çek, adını koy',v:{tur:'Quest',ad:'Kampüste Tek Renk',ozet:'Bir renk seç. Gün bitmeden onu üç ayrı yerde bul.',sure:'1 gün',adimlar:[{t:'Rengini seç',m:'Dolabından değil, dışarıdan bir renk.',tip:'yazi',alan:[{q:'Hangi renk?'}]},{t:'Üç yerde bul',m:'Üç ayrı yüzey, üç ayrı saat.',tip:'foto',adet:3},{t:'Hangisi en iyisi?',m:'',tip:'yazi',alan:[{q:'Neden o?',uzun:1}]}]}},
 {ad:'Kısa eğitim',renk:8,desen:5,ne:'Anlat, dene, sor',v:{tur:'Eğitim',ad:'V60 ile İlk Demleme',ozet:'On beş dakikada ilk filtre kahven.',sure:'15 dk',adimlar:[{t:'Önce bil',m:'15 gram kahve, 240 gram su, üç dakika.',tip:'oku'},{t:'Sırayla yap',m:'',tip:'isaret',liste:['Filtreyi ısladım','Kahveyi tarttım','Suyu üç döküşte ekledim']},{t:'Kontrol',m:'',tip:'test',s:[{q:'Kahve çok hızlı aktı. Ne yaparsın?',o:['Daha ince öğütürüm','Daha kalın öğütürüm'],d:0,n:'İnce öğütüm akışı yavaşlatır.'}]}]}},
 {ad:'Araştırma',renk:9,desen:8,ne:'Sor, say, karşılaştır',v:{tur:'Araştırma',ad:'Kaç Kişi Bekliyor?',ozet:'Bir sırayı yarım saat izle. Nerede tıkandığını bul.',sure:'45 dk',adimlar:[{t:'Yerini seç',m:'',tip:'yazi',alan:[{q:'Hangi sıra, hangi saat?'}]},{t:'Say',m:'Yarım saat boyunca.',tip:'yazi',alan:[{q:'Kaç kişi geldi?',sayi:1},{q:'En uzun bekleme kaç dakikaydı?',sayi:1}]},{t:'Notlarını göster',m:'',tip:'foto',adet:1}]}},
 {ad:'Üretim çağrısı',renk:0,desen:9,ne:'İhtiyaç, taslak, teslim',v:{tur:'Açık iş',ad:'Afişe İkinci Göz',ozet:'Hazır bir afişimiz var. Uzaktan okunur hale getir.',sure:'2 saat',adimlar:[{t:'Afişe bak',m:'Üç metre uzaktan ne okuyorsun?',tip:'yazi',alan:[{q:'İlk okuduğun kelime'}]},{t:'Yeni hali',m:'',tip:'foto',adet:1},{t:'Kaynak dosya',m:'',tip:'bag'}]}},
 {ad:'Alışkanlık',renk:2,desen:0,ne:'Her gün küçük bir kayıt',v:{tur:'Alışkanlık',ad:'Beş Gün, Beş Eskiz',ozet:'Her gün aynı masadan tek çizim.',sure:'5 gün',adimlar:['Birinci gün','İkinci gün','Üçüncü gün','Dördüncü gün','Beşinci gün'].map(t=>({t,m:'Beş dakika, silgi yok.',tip:'foto',adet:1}))}},
 {ad:'Boş sayfa',renk:5,desen:6,ne:'Kendin kur',v:{tur:'Quest',ad:'',ozet:'',sure:'',adimlar:[]}}
]
const yayinlayabilir=()=>[-1,...TOPLULUKLAR.keys()].filter(toplulukYetkisi)
const TS=()=>db.taslak.is
const taslakIs=()=>TS()?{...TS(),id:'taslak',ozelMi:true,ad:TS().ad||'Adsız iş'}:null
const tsYaz=(k,v)=>{TS()[k]=v;persist()}
sayfa('/olustur',()=>{
 const c=yayinlayabilir()
 if(!c.length)return ust('Yeni iş')+bos('İş yayınlama yetkisini yönetici verir. Fikrin varsa sorumluya bir masada anlat.','/topluluklar','Topluluklara git')
 const t=TS()
 return ust('Yeni iş')+`<div class="metin"><h1>Bir şablondan başla</h1><p>Hepsi değiştirilebilir. Adımları sonra tek tek kurarsın.</p></div>
 ${t?link('/olustur/duzenle',kapak(taslakIs(),'','minik')+`<span><small>Yarım kalan taslağın</small><b>${kacis(t.ad||'Adsız iş')}</b></span>${im('ok')}`,'satir kutulu'):''}
 <div class="sablonlar">${liste(SABLONLAR,(s,i)=>`<button type="button" onclick="sablonSec(${i})">${kapak(s)}<small>${s.ne}</small></button>`)}</div>`
})
function sablonSec(i){
 const s=SABLONLAR[i],c=yayinlayabilir()
 db.taslak.is={...JSON.parse(JSON.stringify(s.v)),renk:s.renk,desen:s.desen,c:c.find(x=>x>=0)??c[0],damga:0,onay:'sorumlu',malzeme:[],kabul:[]}
 delete db.is.taslak;persist();git('/olustur/duzenle')
}
let acikAdim=0
// Hepsi açıkken birine basmak onu dışarıda bırakır; hiç kimse kalmazsa yeniden herkese açılır.
function kimAc(k){const t=TS(),h=Object.keys(PROFILLER),v=t.kim?.length?t.kim:h,y=v.includes(k)?v.filter(x=>x!==k):[...v,k];t.kim=y.length===h.length?[]:y;persist();tazele()}
sayfa('/olustur/duzenle',()=>{
 const t=TS();if(!t){git('/olustur',true);return}
 const c=yayinlayabilir()
 return ust('Taslak',link('/olustur/dene','Dene','pill'),'/olustur')+`<div class="editor"><aside><div id="tsKapak">${kapakAraci(t,k=>{Object.assign(t,k);persist()})}</div></aside><div>
 <label class="alan">Adı<input maxlength="40" value="${kacis(t.ad)}" placeholder="Kısa ve merak uyandıran" oninput="tsYaz('ad',this.value);document.querySelector('.onizle').innerHTML=kapak(TS())"></label>
 <label class="alan">Tek cümlede ne?<textarea rows="2" maxlength="160" placeholder="Bir renk seç. Gün bitmeden onu üç yerde bul." oninput="tsYaz('ozet',this.value)">${kacis(t.ozet)}</textarea></label>
 <div class="ikili"><label class="alan">Tür<select onchange="tsYaz('tur',this.value)">${liste(['Quest','Görev','Eğitim','Araştırma','Açık iş','Alışkanlık','Birlikte'],x=>`<option ${x===t.tur?'selected':''}>${x}</option>`)}</select></label><label class="alan">Süre<input maxlength="14" value="${kacis(t.sure)}" placeholder="45 dk" oninput="tsYaz('sure',this.value)"></label></div>
 <label class="alan">Kim açıyor?<select onchange="tsYaz('c',+this.value)">${liste(c,x=>`<option value="${x}" ${x===t.c?'selected':''}>${TAD(x)}</option>`)}</select></label>
 <label class="alan">Başka bir toplulukla ortak mı?<select onchange="tsYaz('ortak',this.value===''?null:+this.value)"><option value="">Yalnız biz</option>${liste([...TOPLULUKLAR.keys()].filter(x=>x!==t.c),x=>`<option value="${x}" ${x===t.ortak?'selected':''}>${TAD(x)}</option>`)}</select></label>
 <div class="kimSec" role="group" aria-label="Kime açık?"><span class="alanBas">Kime açık?</span><div class="suzgec sar">${liste(Object.entries(PROFILLER),([k,a])=>dug(a,`kimAc('${k}')`,'tab',`aria-pressed="${!t.kim?.length||t.kim.includes(k)}"`))}</div></div></div></div>
 ${bolum('Adımlar',`<div id="tsAdimlar">${adimEditoru()}</div>`,`<small>${t.adimlar.length} adım</small>`)}
 ${bolum('Karşılığı',`<div class="secimler" role="group" aria-label="Damga">${[0,1,2].map(n=>`<button type="button" aria-pressed="${t.damga===n}" onclick="tsYaz('damga',${n});tazele()"><b>${n?'+'+n+' damga':'Damgasız'}</b><small>${['İz bırakır','Yarım saat ve kanıt','Birkaç gün ve kanıt'][n]}</small></button>`).join('')}</div>
 <div class="secimler iki" role="group" aria-label="Onay"><button type="button" aria-pressed="${t.onay==='sorumlu'||t.damga>0}" onclick="tsYaz('onay','sorumlu');tazele()"><b>Ben onaylarım</b><small>Teslimleri tek tek görürsün</small></button><button type="button" aria-pressed="${t.onay==='kendi'&&!t.damga}" ${t.damga?'disabled':''} onclick="tsYaz('onay','kendi');tazele()"><b>Kendiliğinden biter</b><small>${t.damga?'Damgalı işte onay şart':'Son adımda tamamlanır'}</small></button></div>`)}
 <div class="altlik"><p role="alert" class="ipucu"></p>${dug('Yayınla','tsYayinla()','ana')}${link('/olustur/dene','Üye gözüyle dene','ikinci')}</div>`
})
function adimEditoru(){
 const A=TS().adimlar
 return liste(A,(a,i)=>{
  const acik=i===acikAdim
  return `<article class="adimKart ${acik?'acik':''}"><button type="button" class="adimBas" aria-expanded="${acik}" onclick="acikAdim=${acik?-1:i};adimCiz()"><i>${i+1}</i><span><b>${kacis(a.t||'Adsız adım')}</b><small>${im(a.tip)} ${TIPLER[a.tip][0]}</small></span>${im(acik?'yukari':'asagi')}</button>
  ${acik?`<div class="adimIc"><label class="alan">Adımın adı<input maxlength="50" value="${kacis(a.t)}" placeholder="Üç yerde bul" oninput="adYaz(${i},'t',this.value)"></label>
  <label class="alan">Ne yapacak?<textarea rows="2" maxlength="400" placeholder="Kısa anlat. Ölçü ver." oninput="adYaz(${i},'m',this.value)">${kacis(a.m||'')}</textarea></label>
  <span class="alanBas">Üye bu adımı nasıl tamamlasın?</span><div class="tipler" role="group">${Object.entries(TIPLER).map(([k,[ad,ne]])=>`<button type="button" aria-pressed="${a.tip===k}" onclick="tipSec(${i},'${k}')">${im(k)}<b>${ad}</b><small>${ne}</small></button>`).join('')}</div>
  ${tipAyari(a,i)}
  <div class="adimAlt">${dug(im('yukari'),`adimTasi(${i},-1)`,'simge',`aria-label="Yukarı taşı" ${i?'':'disabled'}`)}${dug(im('asagi'),`adimTasi(${i},1)`,'simge',`aria-label="Aşağı taşı" ${i<A.length-1?'':'disabled'}`)}${dug(im('kopya'),`adimKopya(${i})`,'simge','aria-label="Çoğalt"')}${dug('Adımı sil',`eminMisin(this,()=>adimSil(${i}))`,'duz')}</div></div>`:''}</article>`
 })+`<div class="adimEkle"><b>${im('arti')} Adım ekle</b><div>${Object.entries(TIPLER).map(([k,[ad]])=>`<button type="button" onclick="adimEkle('${k}')">${im(k)}${ad}</button>`).join('')}</div></div>`
}
const adimCiz=()=>{persist();document.getElementById('tsAdimlar').innerHTML=adimEditoru()}
function adYaz(i,k,v){TS().adimlar[i][k]=v;persist();if(k==='t')document.querySelectorAll('.adimBas b')[i].textContent=v||'Adsız adım'}
const tipBos=k=>({foto:{adet:1},yazi:{alan:[{q:''}]},isaret:{liste:['']},test:{s:[{q:'',o:['',''],d:0,n:''}]},bag:{},oku:{}}[k])
function tipSec(i,k){const a=TS().adimlar[i];TS().adimlar[i]={...tipBos(k),...(a.tip===k?a:{}),t:a.t,m:a.m,tip:k};adimCiz()}
function adimEkle(k){TS().adimlar.push({t:'',m:'',tip:k,...tipBos(k)});acikAdim=TS().adimlar.length-1;adimCiz();const e=document.querySelectorAll('.adimKart')[acikAdim];e.scrollIntoView({block:'center',behavior:'smooth'});e.querySelector('input').focus({preventScroll:true})}
function adimTasi(i,y){const A=TS().adimlar;[A[i],A[i+y]]=[A[i+y],A[i]];acikAdim=i+y;adimCiz()}
function adimKopya(i){TS().adimlar.splice(i+1,0,JSON.parse(JSON.stringify(TS().adimlar[i])));acikAdim=i+1;adimCiz()}
function adimSil(i){TS().adimlar.splice(i,1);acikAdim=-1;adimCiz()}
function tipAyari(a,i){
 const satir=(dizi,yol,yer)=>liste(dizi,(v,j)=>`<div class="ekSatir"><input aria-label="${yer} ${j+1}" maxlength="120" value="${kacis(typeof v==='string'?v:v.q)}" placeholder="${yer}" oninput="ayarYaz(${i},'${yol}',${j},this.value)">${dizi.length>1?dug(im('carpi'),`ayarSil(${i},'${yol}',${j})`,'simge','aria-label="Sil"'):''}</div>`)+dug(im('arti')+' '+yer+' ekle',`ayarEkle(${i},'${yol}')`,'duz')
 if(a.tip==='foto')return `<div class="ayar"><span class="alanBas">Kaç görsel?</span><div class="sayac">${dug('−',`TS().adimlar[${i}].adet=Math.max(1,${a.adet||1}-1);adimCiz()`,'simge','aria-label="Azalt"')}<b>${a.adet||1}</b>${dug('+',`TS().adimlar[${i}].adet=Math.min(6,${a.adet||1}+1);adimCiz()`,'simge','aria-label="Artır"')}</div></div>`
 if(a.tip==='yazi')return `<div class="ayar"><span class="alanBas">Sorular</span>${satir(a.alan,'alan','Soru')}</div>`
 if(a.tip==='isaret')return `<div class="ayar"><span class="alanBas">İşaretlenecekler</span>${satir(a.liste,'liste','Madde')}</div>`
 if(a.tip==='test')return `<div class="ayar">${liste(a.s,(s,q)=>`<label class="alan">Soru<input maxlength="140" value="${kacis(s.q)}" placeholder="Kahve çok hızlı aktı. Ne yaparsın?" oninput="TS().adimlar[${i}].s[${q}].q=this.value;persist()"></label><span class="alanBas">Şıklar · doğruyu işaretle</span>${liste(s.o,(o,j)=>`<div class="ekSatir"><input type="radio" name="d${i}-${q}" aria-label="Doğru şık" ${s.d===j?'checked':''} onchange="TS().adimlar[${i}].s[${q}].d=${j};persist()"><input aria-label="Şık ${j+1}" maxlength="90" value="${kacis(o)}" placeholder="Şık" oninput="TS().adimlar[${i}].s[${q}].o[${j}]=this.value;persist()">${s.o.length>2?dug(im('carpi'),`sikSil(${i},${q},${j})`,'simge','aria-label="Sil"'):''}</div>`)}${s.o.length<5?dug(im('arti')+' Şık ekle',`TS().adimlar[${i}].s[${q}].o.push('');adimCiz()`,'duz'):''}<label class="alan">Yanıttan sonra görünen açıklama<input maxlength="180" value="${kacis(s.n||'')}" placeholder="İnce öğütüm akışı yavaşlatır." oninput="TS().adimlar[${i}].s[${q}].n=this.value;persist()"></label>`)}${dug(im('arti')+' Soru ekle',`TS().adimlar[${i}].s.push({q:'',o:['',''],d:0,n:''});adimCiz()`,'duz')}</div>`
 return ''
}
function ayarYaz(i,y,j,v){const d=TS().adimlar[i][y];if(typeof d[j]==='string')d[j]=v;else d[j].q=v;persist()}
function ayarEkle(i,y){TS().adimlar[i][y].push(y==='alan'?{q:''}:'');adimCiz()}
function ayarSil(i,y,j){TS().adimlar[i][y].splice(j,1);adimCiz()}
function sikSil(i,q,j){const s=TS().adimlar[i].s[q];s.o.splice(j,1);if(s.d>=j)s.d=Math.max(0,s.d-(s.d>j||s.d===s.o.length?1:0));adimCiz()}
function tsEksik(t){
 if(!t.ad.trim())return 'İşin adını yaz.'
 if(!t.ozet.trim())return 'Tek cümlelik anlatımı yaz.'
 if(!t.adimlar.length)return 'En az bir adım ekle.'
 for(const [i,a] of t.adimlar.entries()){
  const y=i+1+'. adım: '
  if(!a.t.trim())return y+'adını yaz.'
  if(a.tip==='yazi'&&a.alan.some(f=>!f.q.trim()))return y+'boş soru var.'
  if(a.tip==='isaret'&&a.liste.some(f=>!f.trim()))return y+'boş madde var.'
  if(a.tip==='test'&&a.s.some(s=>!s.q.trim()||s.o.some(o=>!o.trim())))return y+'soruyu ve şıkları tamamla.'
 }
 return t.damga&&t.adimlar.every(a=>['oku','test','isaret'].includes(a.tip))?'Damgalı işte en az bir görsel, yazı ya da bağlantı adımı olsun.':''
}
sayfa('/olustur/dene',()=>{
 const t=TS();if(!t){git('/olustur',true);return}
 const e=tsEksik(t)
 if(e)return ust('Deneme','','/olustur/duzenle')+bos(e,'/olustur/duzenle','Düzenlemeye dön')
 db.is.taslak={durum:'acik',adim:{},bas:bugun()};persist();git('/is/taslak',true)
})
function tsYayinla(){
 const t=TS(),e=tsEksik(t)
 if(e){const p=document.querySelector('.altlik [role=alert]');p.textContent=e;p.scrollIntoView({block:'center'});return}
 if(!toplulukYetkisi(t.c))return
 const id='y'+Date.now().toString(36)
 db.ozel.push({...t,id,ozelMi:true,sure:t.sure||'',tarih:bugun(),acan:'sen'})
 delete db.taslak.is;delete db.is.taslak;persist();git('/is/'+id,true);duyur('Yayında.',t.c>=0?'/topluluk/'+t.c:'/kesfet','Sayfada gör')
}
