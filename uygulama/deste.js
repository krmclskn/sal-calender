// Kart destesi, yolculuklar, iz stickerları, posta kutusu ve İz Testi.
const kartHali=w=>({tamam:'sende',yeni:'kapali'})[isDurum(w.id)]||'acik'
const desteM=()=>KARTLAR.filter(w=>isDurum(w.id)==='tamam')
const acikKart=()=>KARTLAR.find(w=>kartHali(w)==='acik')
const gunKarti=()=>acikKart()||(db.cek?.gun===bugun()?kartBul(db.cek.n):null)
const tkart=(w,s='')=>w.foto?`<span class="tkart ${s}"><img alt="${w.ad} kartı" src="${w.foto}"><i></i></span>`:`<span class="tkart yazili ${s}" style="${renkS(w.renk)};--u:${murekkep[w.renk][1]}" role="img" aria-label="${w.ad} kartı"><em>${desen(kartDesen(w))}</em><b>${w.ad.toLocaleUpperCase('tr')}</b><small>${desteBul(w.deste).ad}</small><i></i></span>`
const kartDesen=w=>(w.kart*3+w.renk)%10
const arkaK=(s='',d='sal')=>{const t=tasarim('deste',d);return d==='sal'||t?`<span class="tkart arka ${s}"><img alt="" src="${t||'uygulama/kart/sirt.webp'}"></span>`:`<span class="tkart arka renkli ${s}" style="${renkS(desteBul(d).renk)};--u:${murekkep[desteBul(d).renk][1]}"><img alt="" src="uygulama/kart/sirt.webp"></span>`}
// Kapalı deste: masada duran bir yığın.
const yiginK=(n=5,d)=>`<span class="yiginK" aria-hidden="true">${tekrar(n,i=>`<i style="--i:${i}">${arkaK('',d)}</i>`)}</span>`

// Ana ekran: günün tek şeyi.
function gunBandi(){
 const w=gunKarti(),h=w&&kartHali(w)
 if(!w)return desteM().length===KARTLAR.length?'':link('/cek',`${yiginK()}<span><b>Bir kart çek.</b><p>5 ile 25 dakika arası, bugün yapılacak tek bir şey.</p></span>`,'gunK')
 return link('/deste/'+w.kart,`${tkart(w)}<span><small>${h==='sende'?'Bugün yaptın':h==='acik'?'Yarım kaldı':'Bugünün kartı · '+w.dk+' dk'}</small><b>${w.soz}</b></span>`,'gunK')
}
// Üç kapalı karttan birini seç; seçtiğin döner.
let cekim=null
sayfa('/cek',()=>{
 const v=acikKart();if(v){git('/deste/'+v.kart,true);return}
 const a=KARTLAR.filter(w=>w.deste===acikDeste()&&kartHali(w)==='kapali')
 if(!a.length)return ust('Deste','','/deste')+bos('Bu destenin bütün kartları sende.','/deste','Desteni gör')
 if(!cekim){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}cekim=a.slice(0,3)}
 return ust('','','/')+`<div class="cek"><h1>Birini seç.</h1><p>Hangisi gelirse gelsin, en çok yirmi beş dakika.</p><div class="cekL">${liste(cekim,(w,i)=>`<button type="button" style="--i:${i}" onclick="kartCek(${i},this)" aria-label="${i+1}. kapalı kart"><span class="cevir">${tkart(w)}${arkaK('',w.deste)}</span></button>`)}</div></div>`
},()=>birakirken(()=>{cekim=null}))
function kartCek(i,b){
 const w=cekim[i];db.cek={gun:bugun(),n:w.kart};persist()
 const son=()=>git('/deste/'+w.kart,true)
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return son()
 b.parentElement.querySelectorAll('button').forEach(x=>x.disabled=true);b.classList.add('secilen');b.parentElement.classList.add('secildi');setTimeout(son,1250)
}
// Masan: kapalı deste ve mektuplar, kutusuz.
function masaBolumu(){
 const a=desteM().length,m=benMektup().filter(x=>x.acik).sort((x,y)=>!!x.okundu-!!y.okundu),y=okunmamis().length
 return bolum('Masan',`<div class="masan">${link('/deste',yiginK(6)+`<b>Desteler</b><small>${desteAcik().length} deste, ${a} kart sende</small>`)}${link('/posta',`<span class="yiginZ" aria-hidden="true">${liste(m.slice(0,3).reverse(),(x,i,t)=>`<i style="--i:${t.length-1-i}">${zarfG(x)}</i>`)}</span><b>Mektuplar</b><small>${y?y+' yeni':'Hepsi okundu'}</small>`)}</div>`)
}
const desteAcik=()=>DESTELER.filter(d=>!d.kim||d.kim.includes(profilim()))
const acikDeste=()=>desteAcik().some(d=>d.id===db.deste)?db.deste:'sal'
sayfa('/deste',()=>{
 const id=acikDeste(),d=desteBul(id),K=KARTLAR.filter(w=>w.deste===id),a=K.filter(w=>kartHali(w)==='sende'),g=gunKarti(),acik=g&&kartHali(g)==='acik',yon=[...new Set(K.flatMap(w=>besledigi(w.id)))].map(x=>ALANLAR[x.split('-')[0]].ad)
 return ust('Desteler','','/profil')+`<div class="desteR">${liste(desteAcik(),x=>`<button type="button" aria-pressed="${x.id===id}" onclick="db.deste='${x.id}';persist();tazele();desteDiz()">${yiginK(4,x.id)}<b>${x.ad}</b><small>${KARTLAR.filter(w=>w.deste===x.id&&kartHali(w)==='sende').length} / ${KARTLAR.filter(w=>w.deste===x.id).length}</small></button>`)}</div><div class="metin"><h1>${d.soz}</h1><p>${yon.length?[...new Set(yon)].slice(0,3).join(', ')+' yolunu besler. ':''}Her kart en çok 25 dakika.</p></div>${a.length===K.length&&!acik?'':acik||g&&g.deste===id&&kartHali(g)==='kapali'?link('/deste/'+g.kart,acik?`Yarım kalan: ${g.ad}`:`Bugünün kartı: ${g.ad}`,'ana'):link('/cek','Bir kart çek','ana')}
 <div class="desteler">${liste(K,w=>kartHali(w)==='sende'?link('/deste/'+w.kart,tkart(w)+`<small>${w.ad}</small>`):link('/cek',arkaK('',id)+`<small>${w.dk} dk</small>`,'" aria-label="Kapalı kart, '+w.dk+' dakika. Bir kart çek'))}</div>`
},()=>desteDiz())
// Deste tek yığından sırayla dizilir.
function desteDiz(){
 if(document.documentElement.dataset.yon==='geri'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const k=[...document.querySelectorAll('.desteler>a')],r=k[0].getBoundingClientRect(),p=k[0].parentElement.getBoundingClientRect(),x=p.left+p.width/2-r.width/2
 k.forEach((e,i)=>{const q=e.getBoundingClientRect();e.animate([{transform:`translate(${x-q.left+i*1.5-10}px,${r.top-q.top-i*1.5}px) rotate(${(i%3-1)*2}deg)`,zIndex:20-i},{transform:'none',zIndex:20-i}],{duration:460,delay:140+i*55,easing:'cubic-bezier(.2,.85,.25,1)',fill:'backwards'})})
}
// Kartın kendisi: söz, neden, hareket, süre ve iz tek sayfada.
let yeniKart=''
sayfa('/deste/:n',n=>{
 const w=kartBul(n);if(!w)return null
 const h=kartHali(w),k=kayit(w.id),y=k?.adim[0]?.yazi||[],A=w.adimlar[0],hazir=k&&adimHazir(A,k.adim[0])
 const ilk=yeniKart===w.id;yeniKart=''
 const yuzu=ilk?`<span class="cevir don">${tkart(w,'buyuk')}${arkaK('buyuk',w.deste)}</span>`:tkart(w,'buyuk egil')
 const hareket=`<ol class="hareket">${liste(w.hareket,x=>`<li><span>${x}</span></li>`)}</ol>`
 const govde=h==='kapali'?`<p class="neden">${w.neden}</p>${hareket}<div class="yapis">${dug(`Şimdi yap · ${w.dk} dk`,`kartBasla('${w.id}')`,'ana')}</div>${link('/cek','Başka kart çek','duz')}${bagliBolum(w.id,'Bu kart neyi besler?')}`
 :h==='acik'?`<div class="sure"><b id="kSure" role="timer"></b><small id="kSureY">Acele yok. Süre yalnız yol göstersin.</small></div>${hareket}<div class="izY">${liste(A.alan,(f,j)=>`<label class="alan">${f.q}<${f.uzun?'textarea rows="3"':'input'} maxlength="400" placeholder="${kacis('Örneğin: '+f.ipucu)}" oninput="kartYaz('${w.id}',${j},this.value)"${f.uzun?`>${kacis(y[j]||'')}</textarea>`:` value="${kacis(y[j]||'')}">`}</label>`)}<small>${im('kilit')} Yazdığını yalnız sen görürsün.</small></div>${dug('Kartı al',`kartAl('${w.id}')`,'ana',`id="kartAlB" ${hazir?'':'disabled'}`)}${dug('Şimdi olmadı, desteye geri koy',`kartBirak('${w.id}')`,'duz')}`
 :`${ilk?yeniModuller(k)+yeniIzler(k):''}<div class="yazdigin">${liste(A.alan,(f,j)=>y[j]?`<p><small>${f.q}</small>${kacis(y[j])}</p>`:'')}<small>${tarihYaz(k.bitis)}</small></div><details class="ac"><summary>Kart ne diyordu?</summary><p>${w.neden}</p>${hareket}</details>${bagliBolum(w.id,'Neyi besledi?')}${link('/deste','Desteni gör','ana')}`
 return ust(h==='sende'?ilk?'Kart senin':'Destende':w.dk+' dakika','','/deste')+`<article class="kartSayfa ${h}"><div class="kartSahne">${yuzu}</div><div><h1>${w.soz}</h1>${govde}</div></article>`
},n=>{
 const w=kartBul(n),k=w&&kayit(w.id);if(!k||k.durum!=='acik')return
 const yaz=()=>{const e=document.getElementById('kSure');if(!e)return;const s=w.dk*60-Math.floor((Date.now()-(k.basT||=Date.now()))/1000);e.textContent=s>0?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'Tamam';if(s<=0)document.getElementById('kSureY').textContent='Süre doldu. Bitirdiysen bir cümle bırak.'}
 yaz();const t=setInterval(yaz,500);birakirken(()=>clearInterval(t))
})
function kartBasla(id){if(!kayit(id)){db.is[id]={durum:'acik',adim:{},bas:bugun(),basT:Date.now()};db.cek={gun:bugun(),n:isBul(id).kart};gunIsle();persist()}tazele();scrollTo(0,0)}
function kartYaz(id,j,v){const y=[...(kayit(id).adim[0]?.yazi||[])];y[j]=v;yanitYaz(id,0,{yazi:y});document.getElementById('kartAlB').disabled=!adimHazir(isBul(id).adimlar[0],kayit(id).adim[0])}
function kartAl(id){const w=isBul(id),k=kayit(id);if(!k||!adimHazir(w.adimlar[0],k.adim[0]))return;yanitYaz(id,0,{ok:true,gun:bugun()});yeniKart=id;isGonder(id)}
function kartBirak(id){if(kayit(id)?.durum!=='acik')return;delete db.is[id];delete db.cek;persist();git('/cek',true)}
const yeniIzler=k=>(k.iz||[]).length?`<div class="yeniIz">${liste(k.iz,z=>link('/iz/'+z,cikart(z)+`<span><small>Yeni iz</small><b>${IZSOZ[z][0]}</b></span>`))}</div>`:''

// Yolculuklar
const yolSatiri=w=>{const n=siradaki(w),d=isDurum(w.id),m=w.adimlar.length
 return link('/is/'+w.id,kapak(w,'','minik')+`<span><b>${w.ad}</b><small>${w.rota}</small>${d==='yeni'?'':`<span class="cizgi"><i style="width:${n/m*100}%"></i></span>`}</span><em>${d==='tamam'?im('tik'):d==='yeni'?m+' adım':n+'/'+m}</em>`,'satir yolS')}
sayfa('/yolculuklar',()=>{
 const s=testSonuc(),surer=YOLCULUK.filter(w=>['acik','duzelt','onayda'].includes(isDurum(w.id))),kalan=YOLCULUK.filter(w=>!surer.includes(w))
 return ust('Yolculuklar','','/kesfet')+(surer.length?bolum('Devam edenler',liste(surer,yolSatiri)):'')+
 (s?bolum(`${s[0]} için`,`<div class="serit">${liste(s[2].map(isBul),w=>isKarti(w))}</div>`,link('/iz-testi','İz Testi','pill')):link('/iz-testi',`<span class="goz" style="--k:#ffbc36"><i></i></span><span><b>Hangi yol sana yakın?</b><small>Beş soruluk İz Testi</small></span>${im('ok')}`,'satir kutulu'))+
 liste([...new Set(YOLCULUK.map(w=>w.grup))],g=>{const a=kalan.filter(w=>w.grup===g);return a.length?bolum(g,(g==='Akademik'?'<p class="notu">Okumayı bitir, kodu yaz, kanıtını bırak. Son adımda bunu bir hocaya ya da laboratuvara götürürsün.</p>':'')+liste(a,yolSatiri)):''})
})

// İzler: kâğıda siyah basılmış stickerlar. Kesimini izin nereden geldiği, kâğıdını izin kendisi belirler.
const izRenk=k=>renkS(IZSOZ[k][1])
const kutupK=f=>'M'+tekrar(144,i=>{const a=i/144*Math.PI*2,r=f(a);return (i?'L':'')+(50+Math.cos(a)*r).toFixed(1)+' '+(50+Math.sin(a)*r).toFixed(1)})+'Z'
const KESIM={
 quest0:kutupK(a=>45+2.6*Math.sin(a*3+.6)+1.6*Math.sin(a*2)),quest1:kutupK(a=>45.5+3.4*Math.cos(a*5+.4)),quest2:kutupK(a=>45+2.2*Math.sin(a*2+2)+2*Math.cos(a*3)),
 yarisma:kutupK(a=>45.5+2.4*Math.cos(a*16)),damga:kutupK(()=>47.5),
 etkinlik:'M3 19H97V24A3 3 0 0 0 97 30V34A3 3 0 0 0 97 40V44A3 3 0 0 0 97 50V54A3 3 0 0 0 97 60V64A3 3 0 0 0 97 70V81H3V70A3 3 0 0 0 3 64V60A3 3 0 0 0 3 54V50A3 3 0 0 0 3 44V40A3 3 0 0 0 3 34V30A3 3 0 0 0 3 24Z',
 kart:'M22 2H78A7 7 0 0 1 85 9V91A7 7 0 0 1 78 98H22A7 7 0 0 1 15 91V9A7 7 0 0 1 22 2Z',modul:'M50 2Q53 2 56 4L88 22Q92 25 92 29V71Q92 75 88 78L56 96Q50 99 44 96L12 78Q8 75 8 71V29Q8 25 12 22L44 4Q47 2 50 2Z',
 kisilik:kutupK(a=>41+7.5*Math.abs(Math.cos(a*3))),meslek:'M20 12H42Q42 20 50 20Q58 20 58 12H80A8 8 0 0 1 88 20V88A8 8 0 0 1 80 96H20A8 8 0 0 1 12 88V20A8 8 0 0 1 20 12Z'
}
const kesimStil=()=>Object.entries(KESIM).map(([k,d])=>`.ks-${k}{--ks:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='${d}'/%3E%3C/svg%3E")}`).join('')
const izSira=k=>Object.keys(IZLER).indexOf(k)
const izNo=k=>'İZ #'+String(izSira(k)+1).padStart(4,'0')
function cikart(k,s='',ek=''){
 const n=izSira(k),g=girisi(k),t=tasarim('iz',k),bas=IZSOZ[k][0].replace(/\.$/,'').toLocaleUpperCase('tr')
 if(t)return `<span class="cikart resim ${s}" style="${ek}"><img alt="" loading="lazy" src="${t}"></span>`
 const kagit=g==='kisilik'?'siyah':g==='damga'||g==='modul'?'kraft':['krem','kraft','krem','siyah'][n%4],boy=bas.length<19?'':bas.length<27?'orta':'uzun'
 const ic=g==='damga'?(()=>{const w=bas.split(' '),o=Math.ceil(w.length/2),u=w.slice(0,o).join(' '),l=w.slice(o).join(' '),y=(v,ust)=>{const h=v.length,m=Math.min(150,h*9.4)*Math.PI/180,p=ust?35.5:41.5,z=ust?1:-1;return [...v].map((c,i)=>{const q=h<2?0:(i/(h-1)-.5)*m;return `<text transform="translate(${(50+Math.sin(q)*p).toFixed(1)} ${(50-z*Math.cos(q)*p).toFixed(1)}) rotate(${(q*z*180/Math.PI).toFixed(1)})" text-anchor="middle">${c}</text>`}).join('')};return `<svg viewBox="0 0 100 100" aria-hidden="true">${y(u,true)}${y(l,false)}<circle cx="13" cy="50" r="2.4"/><circle cx="87" cy="50" r="2.4"/></svg>`})():''
 return `<span class="cikart ks-${g==='quest'?'quest'+n%3:g} t-${g} ${kagit} ${s}" style="${ek}"><span class="kes"><span class="sal">SAL</span>${glif(IZLER[k][0])}${ic||`<b class="${boy}">${bas}</b>`}<small>${izNo(k)}</small>${g==='etkinlik'?'<i class="barkod"></i>':''}</span></span>`
}
const rast=(n,t)=>{const x=Math.sin(n*127.1+t*311.7)*43758.5453;return x-Math.floor(x)}
// Pano: üçerli, yarı dağınık. Ölçüler panonun genişliğine göre (cqw).
function pano(a,{bek=[],kendi}={}){
 const t=[...a,...bek],yer=t.map((k,i)=>{const n=izSira(k),o=kendi&&db.pano?.[k];return o||[2.8+i%3*30.7+(rast(n,1)-.5)*5,4+Math.floor(i/3)*32+(i%3===1?8:0)+(rast(n,2)-.5)*5]})
 const boy=Math.max(48,...yer.map(y=>y[1]+38))
 return `<div class="panoD"><div class="pano" style="height:${boy}cqw">${liste(t,(k,i)=>link('/iz/'+k,cikart(k,i<a.length?'':'bekler'),`" data-iz="${k}" aria-label="${IZLER[k][1]}${i<a.length?'':', henüz senin değil'}" style="left:${yer[i][0].toFixed(1)}cqw;top:${yer[i][1].toFixed(1)}cqw;--r:${((rast(izSira(k),3)-.5)*24).toFixed(1)}deg`))}</div></div>`
}
const izOran=(k,o)=>{const [n,h]=IZLER[k][4](o);return Math.min(1,n/h)}
const izlerim=()=>Object.keys(db.iz).filter(k=>IZLER[k]).sort((a,b)=>db.iz[b].localeCompare(db.iz[a])||izSira(b)-izSira(a))
const bekleyenIz=o=>Object.keys(IZLER).filter(k=>!db.iz[k]).sort((a,b)=>izOran(b,o)-izOran(a,o))
function izBolumu(o){
 const a=izlerim(),g=a.slice(0,9),b=bekleyenIz(o).slice(0,Math.max(0,g.length<4?6-g.length:(3-g.length%3)%3))
 return bolum('Bıraktığın izler',pano(g,{bek:b}),link('/izler',`${a.length} / ${Object.keys(IZLER).length}`,'pill'))
}
let panoD=false,izSuz='Yakın'
sayfa('/izler',()=>{izKontrol();const o=ozetim(),a=izlerim(),b=bekleyenIz(o)
 return ust('İzler','','/profil')+`<div class="metin"><h1>${a.length?a.length+' iz bıraktın.':'Pano senin, henüz boş.'}</h1><p>${panoD?'Tut, sürükle, istediğin yere yapıştır.':'Her iz, yaşadığın bir şeyin stickerı.'}</p></div>${a.length?pano(a,{kendi:true})+dug(panoD?'Bitti':'Panoyu düzenle','panoD=!panoD;tazele()',panoD?'ana':'ikinci'):''}
 ${bolum('Seni bekleyenler',`<div class="suzgec">${liste(['Yakın',...Object.keys(GIRISAD)],x=>dug(GIRISAD[x]||x,`izSuz='${x}';tazele()`,'tab',`aria-pressed="${izSuz===x}"`))}</div><div class="bekS">${liste(izSuz==='Yakın'?b.slice(0,12):b.filter(k=>girisi(k)===izSuz),k=>{const [n,h]=IZLER[k][4](o);return link('/iz/'+k,cikart(k,'bekler')+`<b>${IZLER[k][1]}</b><small>${h>1?`${Math.min(n,h)} / ${h}`:GIRISAD[girisi(k)]}</small>`)})}</div>`)}`
},()=>{
 birakirken(()=>{if(yolda()!=='/izler')panoD=false})
 if(!panoD)return
 const p=document.querySelector('.pano');p.classList.add('duzen')
 // Taşınmayanların yeri de sabitlensin, yeni iz gelince pano kaymasın.
 db.pano??={};for(const e of p.children)db.pano[e.dataset.iz]??=[parseFloat(e.style.left),parseFloat(e.style.top)]
 p.onclick=e=>{e.preventDefault();e.stopPropagation()}
 p.ondragstart=e=>e.preventDefault()
 const koy=(e,x,y)=>{const b=p.clientHeight/p.clientWidth*100;x=Math.max(-2,Math.min(68,x));y=Math.max(0,Math.min(b-34,y));db.pano[e.dataset.iz]=[x,y];e.style.left=x+'cqw';e.style.top=y+'cqw'}
 p.onpointerdown=v=>{const e=v.target.closest('[data-iz]');if(!e)return;const [x,y]=db.pano[e.dataset.iz],b=100/p.clientWidth,X=v.clientX,Y=v.clientY
  p.append(e);e.setPointerCapture(v.pointerId);e.classList.add('elde')
  e.onpointermove=m=>koy(e,x+(m.clientX-X)*b,y+(m.clientY-Y)*b)
  e.onpointerup=e.onpointercancel=()=>{e.onpointermove=e.onpointerup=e.onpointercancel=null;e.classList.remove('elde');persist()}}
 p.onkeydown=v=>{const e=v.target.closest('[data-iz]'),d={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[v.key];if(!e||!d)return;v.preventDefault();const [x,y]=db.pano[e.dataset.iz];koy(e,x+d[0],y+d[1]);persist()}
})

// Yaptıkların sana ad verir.
function sifatlarim(o){
 const b=[...o.bitti].map(isBul),a=[...b.filter(w=>w?.sifat).map(w=>w.sifat)]
 if(o.evsahibi)a.push('Masa kuran');if(o.fork)a.push('Kural bozan')
 if(b.some(w=>w?.c===1))a.push('Demleyen');if(b.some(w=>w?.c===3))a.push('Çözen')
 if(o.ogren)a.push('Öğrenen');if(o.masa)a.push('Masaya oturan');if(o.uret)a.push('Üreten')
 return [...new Set(a)].slice(0,3).join(' · ')
}
const bosS=(t,yol,d)=>link(yol,`<span><small>${t}</small><b>${d}</b></span>${im('ok')}`,'satir kutulu')

// Mektuplar: destenin gravürüyle basılmış zarflar.
const zarfG=(m,s='')=>`<span class="zarf ${s}"><img alt="" src="uygulama/zarf/zarf-${s.includes('kapali')?'kapali':m.zarf||(m.altin?'kehribar':'krem')}.webp">${glif(m.muhur)}</span>`
const okunmamis=()=>benMektup().filter(m=>m.acik&&!m.okundu)
sayfa('/posta',()=>{
 const m=benMektup(),a=m.filter(x=>x.acik).sort((a,b)=>!!a.okundu-!!b.okundu),k=m.filter(x=>!x.acik&&!x.davet),y=okunmamis().length
 return ust('Mektuplar','','/profil')+`<div class="metin"><h1>${y?y+' yeni mektup.':'Hepsini okudun.'}</h1></div><div class="zarflar">${liste(a,x=>link('/mektup/'+x.id,zarfG(x,x.okundu?'okundu':'')+`<b>${x.ad}</b><small>${x.okundu?'Okundu':'Yeni'}</small>`))}</div>
 ${k.length?bolum('Yolda',`<div class="zarflar">${liste(k,x=>`<div>${zarfG(x,'kapali')}<b>${x.sart?x.ad:'Mühürlü'}</b><small>${x.sart||'Sırası gelince açılır'}</small></div>`)}</div>`):''}`
})

// İz Testi
let izt=null
const GOZR=['#f4eedb','#ff8a69','#a9a5b2','#ffbc36','#94d7fb']
sayfa('/iz-testi',()=>{
 if(!izt&&db.test){const s=testSonuc()
  return ust('İz Testi','','/profil')+`<div class="izTest sonuc"><small>İz profilin</small><h1>${s[0]}</h1><p>${s[1]}</p></div>${bolum('Sana yakın yolculuklar',liste(s[2].map(isBul),yolSatiri))}<div class="altlik">${link('/yolculuklar','Bütün yolculuklar','ana')}${dug('Yeniden çöz','izt={i:0,v:[2,2,2,2,2]};tazele()','duz')}</div>`}
 izt??={i:0,v:[2,2,2,2,2]}
 const {i,v}=izt,[q,a]=IZTEST[i]
 return ust(`${i+1} / 5`,'','/profil')+`<div class="izTest" style="--v:${v[i]};--k:${GOZR[v[i]]}"><div class="cubuk" aria-hidden="true">${liste(IZTEST,(_,j)=>`<i class="${j<i?'ok':j===i?'simdi':''}"></i>`)}</div><h1>${q}</h1><div class="kizak"><div class="uclar" aria-hidden="true"><span>${a[0]}</span><span>${a[4]}</span></div><div class="ray">${tekrar(5,j=>`<u style="--j:${j};background:${GOZR[j]}"></u>`)}<span class="goz"><i></i></span><input type="range" min="0" max="4" step="1" value="${v[i]}" aria-label="${q}" aria-valuetext="${a[v[i]]}" oninput="iztSec(this)"></div><p id="iztY" role="status">${a[v[i]]}</p></div>${dug(i<4?'Devam':'Profilimi göster','iztIleri()','ana')}${i?dug('Önceki soru','izt.i--;tazele()','duz'):''}</div>`
})
function iztSec(r){const n=+r.value,a=IZTEST[izt.i][1],k=r.closest('.izTest');izt.v[izt.i]=n;k.style.setProperty('--v',n);k.style.setProperty('--k',GOZR[n]);r.setAttribute('aria-valuetext',a[n]);document.getElementById('iztY').textContent=a[n]}
function iztIleri(){if(izt.i<4)izt.i++;else{db.test={v:izt.v,gun:bugun()};izt=null;persist();izKontrol()}tazele();scrollTo(0,0)}

// Kart parmağın altında hafifçe eğilir.
document.addEventListener('pointermove',e=>{const k=e.target.closest?.('.egil');if(!k)return;const r=k.getBoundingClientRect();k.style.setProperty('--x',((e.clientX-r.left)/r.width-.5).toFixed(2));k.style.setProperty('--y',((e.clientY-r.top)/r.height-.5).toFixed(2));k.classList.add('elde')},{passive:true})
document.addEventListener('pointerout',e=>{const k=e.target.closest?.('.egil');if(k&&!k.contains(e.relatedTarget)){k.classList.remove('elde');k.style.setProperty('--x',0);k.style.setProperty('--y',0)}},{passive:true})
