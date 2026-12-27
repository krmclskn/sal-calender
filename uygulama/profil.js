// Profil: ağaç, izler, mektuplar. Sayı yarışı yok.
function ozetim(){
 const bitti=Object.keys(db.is).filter(id=>db.is[id].durum==='tamam').map(isBul).filter(Boolean),k=Object.keys(db.kat).filter(id=>db.kat[id].durum==='geldi').map(etkinlikBul).filter(Boolean)
 const eg=Object.keys(db.ledger).filter(x=>x.startsWith('egitim-')).length,eks=ekipler().filter(uyesi),kabul=Object.values(db.basvuru).filter(b=>b.durum==='kabul').length
 const ogren=eg+bitti.filter(w=>w.tur==='Eğitim').length,uret=bitti.filter(w=>w.tur!=='Eğitim').length,ev=db.etkinlik.filter(e=>e.dolu?.length).length
 const alan=new Set([...bitti.map(w=>w.c),...k.map(e=>e.c)].filter(c=>c>=0&&c<4)).size,davet=db.marka.akro?.davet
 return {toplam:bitti.length+eg,ogren,uret,ekip:kabul,yazi:bitti.filter(w=>w.adimlar.some(a=>a.tip==='yazi')).length,gun:Object.keys(db.gunler).length,damga:damgaSayisi(),birlikte:k.length+eks.length,evsahibi:ev,alan,fork:db.catal.length,seri:bitti.filter(w=>w.seri).length,duzeltme:bitti.filter(w=>db.is[w.id].geri).length,davet,bagKurdu:(davet==='kabul'?1:0)+(db.bagEkip||0),iz:db.iz,
  dal:[uret+db.catal.length,ogren,Object.keys(db.gunler).length,ev+eks.length,k.length+(davet==='kabul'?1:0)]}
}
function izKontrol(){
 const o=ozetim(),y=[]
 for(const k in IZLER){if(db.iz[k])continue;const [n,h]=IZLER[k][4](o);if(n>=h){db.iz[k]=bugun();y.push(k)}}
 persist();return y
}
// Gelişim ağacı: beş dal, her düğüm yapılmış bir iş. Koordinatlar kübik eğri üstünde.
const DALYOL=[[[150,262],[122,220],[64,206],[34,150]],[[150,246],[134,190],[92,150],[82,66]],[[150,240],[152,180],[146,110],[151,30]],[[150,246],[168,190],[208,150],[219,66]],[[150,262],[178,220],[236,206],[266,150]]]
function agac(dal,secili){
 const nokta=(p,t)=>[0,1].map(i=>(1-t)**3*p[0][i]+3*(1-t)**2*t*p[1][i]+3*(1-t)*t*t*p[2][i]+t**3*p[3][i])
 let govde='',ince='',son=''
 DALYOL.forEach((p,i)=>{
  const n=Math.min(9,dal[i]||0),adim=Array.from({length:9},(_,j)=>nokta(p,.17+.83*j/8))
  ince+=adim.slice(n).map(([x,y],j)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${j?1.5:2.4}"/>`).join('')
  if(!n)return
  const u=[p[0],...adim.slice(0,n)]
  govde+=`<g class="dal" style="--g:${i}">`+u.slice(1).map((q,j)=>`<line x1="${u[j][0].toFixed(1)}" y1="${u[j][1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke-width="${(8-j*.65).toFixed(1)}"/>`).join('')+u.slice(1).map(([x,y],j)=>`<circle cx="${(x+(j%2?3.5:-3.5)).toFixed(1)}" cy="${y.toFixed(1)}" r="${(j===n-1?7.6:4.6+(j*7+i*5)%4).toFixed(1)}"/>`).join('')+'</g>'
  const [x,y]=adim[n-1];son+=`<circle cx="${(x+((n-1)%2?3.5:-3.5)).toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>`
 })
 const kok=dal.some(Boolean)
 return `<svg class="agac" viewBox="0 0 300 330" role="img" aria-label="${DALLAR.map((d,i)=>d[1]+' '+(dal[i]||0)).join(', ')}"><g fill="#10101038">${ince}</g><g filter="url(#yapis)" fill="#101010" stroke="#101010" stroke-linecap="round"><path d="M150 296V${kok?240:276}" stroke-width="10"/><path d="M150 292L122 312M150 292L180 314M150 292L148 320" stroke-width="6"/><circle cx="150" cy="292" r="${kok?13:10}"/><circle cx="120" cy="313" r="6"/><circle cx="182" cy="315" r="5"/><circle cx="148" cy="321" r="4.5"/>${govde}</g><g fill="#ff582d">${son}</g></svg>`
}
const glif=(k,ek='')=>`<img alt="" ${ek} src="uygulama/iz/${k}.svg">`
function profilGovde({k,ad,alt,soz,dal,izler,eser,kendi}){
 return `<div class="profilBas">${yuz(k,'buyuk')}<div><h1>${kacis(ad)}</h1><small>${kacis(alt)}</small></div></div>${soz?`<p class="soz">${kacis(soz)}</p>`:''}
 <div class="kagit agacK">${agac(dal)}<div class="dallar">${liste(DALLAR,([,t],i)=>kendi?link('/dal/'+i,`<b>${dal[i]||0}</b><span>${t}</span>`):`<div><b>${dal[i]||0}</b><span>${t.replace(/n$/,'')}</span></div>`)}</div></div>
 ${izler}${eser}`
}
const katman=()=>{const n=damgaSayisi();return n>=27?'Aşırı müdavim':n>=9?'Müdavim':`Müdavim olmaya ${9-n} damga`}
const benMektup=()=>{const o=ozetim();return MEKTUPLAR.map(m=>({...m,acik:!!m.kosul(o),okundu:db.mektup[m.id]}))}
const zarf=m=>{
 const ic=`<span class="zarf ${m.okundu?'acildi':m.acik?'hazir':'kapali'} ${m.altin?'altin':''}"><i></i><b>${glif(m.muhur)}</b></span><strong>${m.acik?kacis(m.ad):m.altin?'47':'?'}</strong><small>${m.okundu?gunAdi(m.okundu):m.acik?'Açılmayı bekliyor':m.sart||'Sırası gelince'}</small>`
 return m.acik?link('/mektup/'+m.id,ic,'mektupK'):`<div class="mektupK">${ic}</div>`
}
sayfa('/profil',()=>{
 izKontrol()
 const o=ozetim(),v=benimVitrin(),m=benMektup(),e=ekipler().filter(uyesi),kz=Object.keys(IZLER).filter(k=>db.iz[k]),son=kz.at(-1)
 return ust('Profil',yetkili('kasa')?link('/yonetim','Yönetim','pill'):'')+profilGovde({k:'sen',ad:db.ad||'Adını yaz',alt:katman(),dal:o.dal,kendi:true,
 izler:bolum('İzler',`<div class="izler">${liste(Object.entries(IZLER),([k,[g,ad,,,f]])=>{const [n,h]=f(o);return link('/iz/'+k,glif(g)+`<b>${ad}</b><small>${db.iz[k]?gunAdi(db.iz[k]):`${Math.min(n,h)}/${h}`}</small>`,db.iz[k]?'var':'')})}</div>`,`<small>${kz.length}/${Object.keys(IZLER).length}</small>`),
 eser:bolum('Mektuplar',`<div class="serit mektuplar">${liste(m,zarf)}</div>`)+bolum('Vitrinim',v.length?`<div class="mozaik">${liste(v,vitrinKarti)}</div>`:bos('İlk bitirdiğin iş burada duracak.','/is/one-frame','İlk karene başla'))+bolum('Ekiplerim',e.length?liste(e,x=>link('/ekip/'+x.id,kapak(x,'','minik')+`<span><b>${kacis(x.ad)}</b><small>${kacis(x.uye.find(u=>u[0]==='sen')[1])}</small></span>${im('ok')}`,'satir'))+link('/ekiplerim','Üstümdeki işler','ikinci'):bos('Bir ekip seni arıyor olabilir.','/ekipler','Açık rollere bak'))})+
 `<div class="altBilgi">${link('/ayarlar','Hesap')}${link('/hedef','SAL nedir?')}${link('/deneme','Deneme ayarları')}</div>`
})
sayfa('/uye/:id',id=>{
 const k=KISILER[id];if(!k)return null
 const v=VITRIN.filter(x=>x.kim===id),e=EKIPLER.map(x=>ekipBul(x.id)).filter(x=>x.uye.some(u=>u[0]===id))
 return ust('Üye',etiket('Örnek üye'))+profilGovde({k:id,ad:k.ad,alt:k.gorev?k.gorev+' · '+k.bolum:k.bolum,soz:k.soz,dal:k.dal,
 izler:bolum('İzler',`<div class="izler">${liste(k.iz,x=>link('/iz/'+x,glif(IZLER[x][0])+`<b>${IZLER[x][1]}</b>`,'var'))}</div>`),
 eser:(v.length?bolum('Yaptıkları',`<div class="mozaik">${liste(v,vitrinKarti)}</div>`):'')+(e.length?bolum('Ekipte',liste(e,x=>link('/ekip/'+x.id,kapak(x,'','minik')+`<span><b>${x.ad}</b><small>${x.uye.find(u=>u[0]===id)[1]}</small></span>${im('ok')}`,'satir'))):'')+bolum('Masası',link('/topluluk/'+k.c,amblem(k.c)+`<span><b>${TAD(k.c)}</b><small>${TOPLULUKLAR[k.c].tur}</small></span>${im('ok')}`,'satir'))})
})
const ONERI={tohum:'/is/one-frame',sapak:'/topluluklar',tezgah:'/kesfet',damla:'/ekipler',dil:'/is/ordinary-things',sarkac:'/soru',halka:'/kart',terazi:'/kesfet',fener:'/egitim/salGuidePhoto',kopru:'/seri/akro',yanki:'/fork/son-nokta',ocak:'/etkinlik/ac',emanet:'/seri/akro',kor:'/kesfet'}
sayfa('/iz/:id',id=>{
 const z=IZLER[id];if(!z)return null
 const [n,h]=z[4](ozetim()),var_=db.iz[id],diger=Object.keys(KISILER).filter(k=>KISILER[k].iz.includes(id))
 return ust('İz','','/profil')+`<div class="kagit izSayfa ${var_?'':'soluk'}">${glif(z[0])}<small>${var_?'Sende · '+tarihYaz(var_):`${Math.min(n,h)} / ${h}`}</small><h1>${z[1]}</h1><p>${z[3]}</p></div><div class="metin"><p>${z[2]}</p></div>${var_?'':link(ONERI[id],'Bu ize giden yol','ana')}${diger.length?bolum('Bu izi taşıyanlar',liste(diger,k=>link('/uye/'+k,yuz(k)+`<span><b>${kisiAdi(k)}</b><small>${KISILER[k].bolum}</small></span>${im('ok')}`,'satir'))):''}`
})
sayfa('/dal/:i',i=>{
 const d=DALLAR[i];if(!d)return null
 i=+i;const bit=Object.keys(db.is).filter(id=>db.is[id].durum==='tamam').map(isBul).filter(Boolean)
 const a=i<2?bit.filter(w=>(w.tur==='Eğitim')===(i===1)).map(isSatiri):i===3?[...db.etkinlik.filter(e=>e.dolu?.length).map(etkinlikSatiri),...ekipler().filter(uyesi).map(x=>link('/ekip/'+x.id,kapak(x,'','minik')+`<span><b>${kacis(x.ad)}</b></span>${im('ok')}`,'satir'))]:i===4?Object.keys(db.kat).filter(id=>katDurum(id)==='geldi').map(etkinlikBul).filter(Boolean).map(etkinlikSatiri):Object.keys(db.gunler).sort().reverse().map(g=>`<div class="satir"><span><b>${tarihYaz(g)}</b></span></div>`)
 if(i===0)a.push(...db.catal.map(o=>link('/oyun/'+o.id,kapak(o,'','minik')+`<span><b>${kacis(o.ad)}</b><small>Fork</small></span>${im('ok')}`,'satir')))
 if(i===1)a.push(...Object.keys(db.ledger).filter(k=>k.startsWith('egitim-')).map(k=>link('/egitim/'+k.slice(7),`<span><b>${kacis(db.ledger[k].label)}</b></span>${im('ok')}`,'satir')))
 return ust(d[0],'','/profil')+`<div class="dalBas kagit">${glif(d[2])}<h1>${d[1]}</h1></div>${a.join('')||bos(['Ağacının bu dalı ilk işini bekliyor.','Beş adımlık bir eğitim bu dalı başlatır.','','Bir masa aç ya da bir ekibe gir.','Bir masaya otur, bu dal filizlensin.'][i],['/kesfet','/is/yesil-cekirdek','','/ekipler','/takvim'][i],['Bir iş seç','Eğitime bak','','Ekipler','Takvim'][i])}`
})
sayfa('/mektup/:id',id=>{
 const m=benMektup().find(x=>x.id===id);if(!m)return null
 if(!m.acik)return ust('Mektup','','/profil')+bos(m.sart||'Bu mektubun zamanı gelmedi.','/profil','Profiline dön')
 const ac=!!m.okundu
 return ust('Mektup','','/profil')+(ac?`<article class="kagit mektup ${_acilan===id?'cikiyor':''}">${liste(m.yazi,p=>`<p>${p}</p>`)}<footer>${glif(m.muhur)}<cite>${m.imza}</cite></footer></article>${m.rituel?`<div class="ritueller"><h2>47 dakika</h2><p class="metinP">Bir kâğıt, bir kalem. Telefonu bu ekranda bırak.</p>${rituelSayaci()}<ol>${liste(m.rituel,([d,t])=>`<li><b>${d}</b><span>${t}</span></li>`)}</ol></div>`:''}${m.git?link(m.git[0],m.git[1],'ana'):''}`
 :`<div class="zarfSahne"><button type="button" class="zarfB" onclick="mektupAc('${id}',this)" aria-label="${m.ad} mektubunu aç"><span class="zarf dev hazir ${m.altin?'altin':''}"><i></i><b>${glif(m.muhur)}</b></span></button><h1>${m.ad}</h1><p>${m.altin?'Bu eşikten geçmeye niyetliysen mührü kır.':'Mühre dokun.'}</p></div>`)
})
let _acilan=''
function mektupAc(id,b){
 const son=()=>{_acilan=id;db.mektup[id]=bugun();persist();tazele();scrollTo(0,0);_acilan=''}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return son()
 b.disabled=true;b.firstElementChild.classList.add('aciliyor');setTimeout(son,900)
}
let rit=null
const rituelSayaci=()=>`<div class="ritSayac">${rit?`<b id="ritS"></b>${dug('Bırak','rit=null;tazele()','duz')}`:dug('Süreyi başlat','rit=Date.now();ritDon();tazele()','ikinci')}</div>`
function ritDon(){const t=setInterval(()=>{const e=document.getElementById('ritS');if(!rit||!yolda().startsWith('/mektup/')){clearInterval(t);rit=null;return}const k=47*60-Math.floor((Date.now()-rit)/1000);if(k<=0){clearInterval(t);rit=null;return tazele()}if(e)e.textContent=Math.floor(k/60)+'.'+String(k%60).padStart(2,'0')},250)}
sayfa('/ayarlar',()=>ust('Hesap','','/profil')+`<form onsubmit="event.preventDefault();db.ad=this.ad.value.trim();persist();git('/profil')"><label class="alan">Adın<input name="ad" maxlength="24" required autocomplete="given-name" value="${kacis(db.ad)}" placeholder="Masada sana nasıl seslenelim?"></label><button class="ana">Kaydet</button></form>${bolum('Kimler görür?','<ul class="kurallar"><li>'+im('tik')+'<span>Ağacını, izlerini ve vitrinini bütün üyeler görür.</span></li><li>'+im('kilit')+'<span>Mektuplarını, soru yanıtlarını ve Between sonucunu yalnız sen görürsün.</span></li></ul>')}${link('/soru','Soru yanıtlarım','ikinci')}`)
