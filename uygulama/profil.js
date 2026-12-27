// Profil: kimsin, nereye büyüyorsun, ne bıraktın. Sayı yarışı yok.
function ozetim(){
 const bitti=Object.keys(db.is).filter(id=>db.is[id].durum==='tamam').map(isBul).filter(Boolean),k=Object.keys(db.kat).filter(id=>db.kat[id].durum==='geldi').map(etkinlikBul).filter(Boolean)
 const eg=Object.keys(db.ledger).filter(x=>x.startsWith('egitim-')).length,eks=ekipler().filter(uyesi),kabul=Object.values(db.basvuru).filter(b=>b.durum==='kabul').length
 const ogren=eg+bitti.filter(w=>w.tur==='Eğitim').length,uret=bitti.filter(w=>w.tur!=='Eğitim'&&!w.kart).length,ev=db.etkinlik.filter(e=>e.dolu?.length).length
 const alan=new Set([...bitti.map(w=>w.c),...k.map(e=>e.c)].filter(c=>c>=0&&c<TOPLULUKLAR.length)).size,davet=db.marka.akro?.davet,isler=bitti.filter(w=>!w.kart)
 return {bitti:new Set(bitti.map(w=>w.id)),masa:k.length,tur:new Set(isler.map(w=>w.tur)).size,yolBitti:bitti.filter(w=>w.yol).length,yol:YOLCULUK.filter(w=>db.is[w.id]).length,kart:bitti.length-isler.length,mektup:Object.keys(db.mektup).length,vitrin:isler.filter(w=>db.is[w.id].vitrin).length,proje:db.projeler.length,test:db.test?1:0,toplam:isler.length+eg,ogren,uret,ekip:kabul,yazi:bitti.filter(w=>w.adimlar.some(a=>a.tip==='yazi')).length,gun:Object.keys(db.gunler).length,damga:damgaSayisi(),birlikte:k.length+eks.length,evsahibi:ev,alan,fork:db.catal.length,seri:bitti.filter(w=>w.seri).length,duzeltme:bitti.filter(w=>db.is[w.id].geri).length,davet,bagKurdu:(davet==='kabul'?1:0)+(db.bagEkip||0),iz:db.iz,...yayilim(sayimim())}
}
function izKontrol(){
 const o=ozetim(),y=[]
 for(const k in IZLER){if(db.iz[k])continue;const [n,h]=IZLER[k][4](o);if(n>=h){db.iz[k]=bugun();y.push(k)}}
 persist();return y
}
const glif=(k,ek='')=>`<img alt="" ${ek} src="uygulama/iz/${k}.svg">`
const sayac=a=>a.filter(([n])=>n).map(([n,t])=>`<b>${n}</b> ${t}`).join('<i></i>')
// Kimlik: tek cümlede öğrenme tipin, ardından yaptıklarının sana verdiği adlar.
const kimlikK=({tip,ad,say,yol})=>`<section class="kimlikK ${tip[2]?'tipli':''}"><small>Öğrenme tipi</small><h2>${tip[0]}</h2><p>${tip[1]}</p>${tip[2]?cikart(tip[2]):''}${ad?`<div class="adlar">${liste(ad.split(' · '),x=>`<span>${x}</span>`)}</div>`:''}${say?`<div class="say">${say}</div>`:''}${yol||''}</section>`
const profilGovde=({ad,alt,soz,kim,kimlik,agac,izler,masa,eser,sag=''})=>`<div class="profilBas">${yuz(kim,'buyuk')}<div><h1>${kacis(ad)}</h1><small>${kacis(alt)}</small></div>${sag}</div>${soz?`<p class="soz">${kacis(soz)}</p>`:''}<div class="profilD"><div class="pSol"><div class="pK">${kimlikK(kimlik)}</div><div class="pI">${izler}</div><div class="pM">${masa||''}</div></div><div class="pSag">${agac}</div></div>${eser}`
const katman=()=>{const n=damgaSayisi();return n>=27?'Aşırı müdavim':n>=9?'Müdavim':`Müdavim olmaya ${9-n} damga`}
const benMektup=()=>{const o=ozetim(),e=etkinlikler();return [...MEKTUPLAR.map(m=>({...m,acik:!!m.kosul(o),okundu:db.mektup[m.id]})),...DAVETLER.map(m=>{const x=e.find(y=>y.ad===m.e);return {...m,davet:1,etk:x,acik:!!x&&!gecti(x),okundu:db.mektup[m.id]}})]}
sayfa('/profil',()=>{
 izKontrol();modulKontrol();persist()
 const o=ozetim(),v=benimVitrin(),t=testSonuc(),e=ekipler().filter(uyesi),y=YOLCULUK.filter(w=>['acik','duzelt','onayda'].includes(isDurum(w.id))),ad=sifatlarim(o)
 const suren=liste(y,yolSatiri)+liste(e,x=>link('/ekip/'+x.id,kapak(x,'','minik')+`<span><b>${kacis(x.ad)}</b><small>Ekip · ${kacis(x.uye.find(u=>u[0]==='sen')[1])}</small></span>${im('ok')}`,'satir'))
 return ust('Profil',yetkili('kasa')?link('/yonetim','Yönetim','pill'):'')+profilGovde({ad:db.ad||'Adını yaz',alt:(profilim()==='ogrenci'?'':PROFILLER[profilim()]+' · ')+katman(),kim:'sen',sag:link('/ayarlar',im('yazi'),'simge" aria-label="Adını ve hesabını düzenle'),
 kimlik:{tip:ogrenmeTipi(sayimim()),ad,say:sayac([[o.toplam,'iş'],[o.masa,'etkinlik'],[o.kart,'kart']]),yol:link('/iz-testi',`<span>${t?`İz Testi: ${t[0]}`:'Sana yakın yolu bul, 5 soru'}</span>${im('ok')}`,'testY')},
 agac:agacBolumu()+meslekBolumu(),izler:izBolumu(o),masa:masaBolumu(),
 eser:(suren?bolum('Sürenler',suren,e.length?link('/ekiplerim','İşlerim','pill'):''):'')+bolum('Vitrinin',v.length?`<div class="mozaik">${liste(v,vitrinKarti)}</div>`:bosS('Bitirdiğin iş burada durur','/is/one-frame','İlk karene başla'))})+
 `<div class="altBilgi">${link('/yolculuklar','Yolculuklar')}${link('/ekipler','Ekipler')}${link('/ayarlar','Hesap')}${link('/deneme','Deneme ayarları')}</div>`
})
sayfa('/uye/:id',id=>{
 const k=KISILER[id];if(!k)return null
 const v=VITRIN.filter(x=>x.kim===id),e=EKIPLER.map(x=>ekipBul(x.id)).filter(x=>x.uye.some(u=>u[0]===id)),kr=k.kart.map(kartBul)
 const dal=Object.keys(k.yollar).map(a=>({a,d:ALANLAR[a].m.map((_,i)=>({acik:i<k.yollar[a],c:i<k.yollar[a]?1+(i+k.ad.length)%2:0,ust:!USTU[i].length||USTU[i].some(j=>j<k.yollar[a])}))}))
 return ust('Üye',etiket('Örnek üye'))+profilGovde({ad:k.ad,alt:k.gorev?k.gorev+' · '+k.bolum:k.bolum,soz:k.soz,kim:id,
 kimlik:{tip:ogrenmeTipi(k.yollar).map((x,i)=>i===1?tipSozu(k.yollar):x),ad:k.sifat,say:sayac([[k.dal[0]+k.dal[1],'iş'],[k.dal[4],'etkinlik'],[k.kart.length,'kart']])},
 agac:bolum('Gelişim ağacı',`<div class="tuvalK agacT">${agacCiz(dal,{bas:k.ad[0]})}</div>`),izler:bolum('Bıraktığı izler',pano(k.iz)),masa:kr.length?bolum('Yaptığı kartlar',`<div class="kartR">${liste(kr,w=>tkart(w))}</div>`):'',
 eser:(v.length?bolum('Yaptıkları',`<div class="mozaik">${liste(v,vitrinKarti)}</div>`):'')+(e.length?bolum('Ekipte',liste(e,x=>link('/ekip/'+x.id,kapak(x,'','minik')+`<span><b>${x.ad}</b><small>${x.uye.find(u=>u[0]===id)[1]}</small></span>${im('ok')}`,'satir'))):'')+bolum('Masası',link('/topluluk/'+k.c,amblem(k.c)+`<span><b>${TAD(k.c)}</b><small>${TOPLULUKLAR[k.c].tur}</small></span>${im('ok')}`,'satir'))})
})
const tipSozu=s=>Object.keys(s).sort((a,b)=>s[b]-s[a]).map(a=>ALANLAR[a].ad).join(', ')+'.'
const ONERI={tohum:'/is/one-frame',sapak:'/topluluklar',tezgah:'/kesfet',damla:'/ekipler',dil:'/is/ordinary-things',sarkac:'/soru',halka:'/kart',terazi:'/kesfet',fener:'/egitim/salGuidePhoto',kopru:'/seri/akro',yanki:'/fork/son-nokta',ocak:'/etkinlik/ac',emanet:'/seri/akro',kor:'/kesfet',mektup:'/posta',masa:'/takvim',sohbet:'/takvim',yabanci:'/is/exchange',gozlem:'/is/open-investigation',detay:'/is/ordinary-things',yeni:'/kesfet',zirve:'/yolculuklar',orman:'/is/y-sehir',kendin:'/is/perfect-week',enerji:'/is/y-kosu',akis:'/is/y-sessizlik',arastir:'/yolculuklar',iyilik:'/is/y-maya',yuzler:'/is/y-gece',anlam:'/iz-testi',deneyim:'/deste',an:'/deste',buyur:'/vitrin',sende:'/ekipler',derin:'/gelisim',kasif:'/gelisim',baglayan:'/gelisim',ogreten:'/is/exchange'}
Object.assign(ONERI,IZYOL)
// Bir izi besleyen her şey: işler, kartlar, modüller ya da bir meslek.
function izKaynak(id){
 const z=ORGU.izler.find(x=>x.id===id),k=z?.kosul||{}
 if(k.modul)return liste(k.modul,rozetSatir)
 if(k.meslek)return meslekSatir(meslekBul(k.meslek))
 if(k.deste)return link('/deste',yiginK(3,k.deste)+`<span><b>${desteBul(k.deste).ad}</b><small>${desteBul(k.deste).soz}</small></span>${im('ok')}`,'satir kutulu desteS')
 return liste([...tumIsler(),...KARTLAR].filter(w=>izVeren(w.id).includes(id)).slice(0,6),w=>link(w.kart?'/deste/'+w.kart:'/is/'+w.id,kapak(w,'','minik')+`<span><b>${kacis(w.ad)}</b><small>${kacis(w.tur)} · ${kacis(dkYaz(w))}</small></span>${isBitti(w.id)?im('tik'):im('ok')}`,'satir'))
}
sayfa('/iz/:id',id=>{
 const z=IZLER[id];if(!z)return null
 const [n,h]=z[4](ozetim()),var_=db.iz[id],diger=Object.keys(KISILER).filter(k=>KISILER[k].iz.includes(id))
 const kay=izKaynak(id)
 return ust(GIRISAD[girisi(id)]+' izi','','/izler')+`<div class="izSayfa"><div class="tuvalK">${cikart(id,(var_?'':'bekler ')+'dev egil')}</div><div><h1>${IZSOZ[id][0]}</h1><p>${z[3]}</p><small>${var_?tarihYaz(var_)+' günü bıraktın':`${z[2]}${h>1?` Şu an ${Math.min(n,h)} / ${h}.`:''}`}</small>${var_?'':link(ONERI[id],'Bu ize giden yol','ana')}</div></div>${kay?bolum(var_?'Bunu bırakan':'Bu izi ne bırakır?',kay):''}${diger.length?bolum('Bu izi taşıyanlar',liste(diger,k=>link('/uye/'+k,yuz(k)+`<span><b>${kisiAdi(k)}</b><small>${KISILER[k].bolum}</small></span>${im('ok')}`,'satir'))):''}`
})
sayfa('/mektup/:id',id=>{
 const m=benMektup().find(x=>x.id===id);if(!m)return null
 if(!m.acik)return ust('Mektup','','/posta')+bos(m.sart||'Bu mektubun zamanı gelmedi.','/profil','Profiline dön')
 const yeni=_acilan===id?'cikiyor':'',[bas,giris,...son]=m.yazi,selam=/^Merhaba,?$/.test(bas)
 if(!m.okundu)return ust('Mektup','','/posta')+`<div class="zarfSahne"><button type="button" class="zarfB" onclick="mektupAc('${id}',this)" aria-label="${m.ad} zarfını aç">${zarfG(m)}</button><h1>${m.ad}</h1><p>${m.altin?'Bu eşikten geçmeye niyetliysen mührü kır.':'Mühre dokun.'}</p></div>`
 return ust('Mektup','','/posta')+(m.davet?`<div class="davetZ ${yeni}"><img alt="" src="${m.etk.foto}"><div><h1>${m.yazi[0]}</h1><p>${m.yazi[1].replace('\n',' ')}</p></div></div>${etkinlikSatiri(m.etk)}${link('/etkinlik/'+m.etk.id,katDurum(m.etk.id)?'Etkinliğe git':'Yerini ayır','ana')}`
 :`<article class="mektup ${m.altin?'altin':''} ${yeni}"><header><span><b>${m.imza}</b><small>${tarihYaz(m.okundu)}</small></span>${glif(m.muhur)}</header><h1>${selam&&db.ad&&!m.altin?`Merhaba ${kacis(db.ad)},`:bas}</h1><p class="giris">${giris}</p>${liste(son,p=>`<p>${p}</p>`)}</article>${m.rituel?`<div class="ritueller"><h2>47 dakika</h2><p class="metinP">Bir kâğıt, bir kalem. Telefonu bu ekranda bırak.</p>${rituelSayaci()}<ol>${liste(m.rituel,([d,t])=>`<li><b>${d}</b><span>${t}</span></li>`)}</ol></div>`:''}${m.git?link(m.git[0],m.git[1],'ana'):''}`)+link('/posta','Bütün mektuplar','duz')
})
let _acilan=''
function mektupAc(id,b){
 const son=()=>{_acilan=id;db.mektup[id]=bugun();persist();izKontrol();tazele();scrollTo(0,0);_acilan=''}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return son()
 b.disabled=true;b.firstElementChild.classList.add('aciliyor');setTimeout(son,900)
}
let rit=null
const rituelSayaci=()=>`<div class="ritSayac">${rit?`<b id="ritS"></b>${dug('Bırak','rit=null;tazele()','duz')}`:dug('Süreyi başlat','rit=Date.now();ritDon();tazele()','ikinci')}</div>`
function ritDon(){const t=setInterval(()=>{const e=document.getElementById('ritS');if(!rit||!yolda().startsWith('/mektup/')){clearInterval(t);rit=null;return}const k=47*60-Math.floor((Date.now()-rit)/1000);if(k<=0){clearInterval(t);rit=null;return tazele()}if(e)e.textContent=Math.floor(k/60)+'.'+String(k%60).padStart(2,'0')},250)}
sayfa('/ayarlar',()=>ust('Hesap','','/profil')+`<form onsubmit="event.preventDefault();db.ad=this.ad.value.trim();db.profil=this.profil.value;persist();git('/profil')"><label class="alan">Adın<input name="ad" maxlength="24" required autocomplete="given-name" value="${kacis(db.ad)}" placeholder="Masada sana nasıl seslenelim?"></label><label class="alan">Kampüste<select name="profil">${liste(Object.entries(PROFILLER),([k,a])=>`<option value="${k}" ${profilim()===k?'selected':''}>${a}</option>`)}</select></label><button class="ana">Kaydet</button></form>${bolum('Kimler görür?','<ul class="kurallar"><li>'+im('tik')+'<span>Ağacını, izlerini ve vitrinini bütün üyeler görür.</span></li><li>'+im('kilit')+'<span>Mektuplarını, soru yanıtlarını ve Between sonucunu yalnız sen görürsün.</span></li></ul>')}${link('/soru','Soru yanıtlarım','ikinci')}`)
