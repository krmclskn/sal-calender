// Spatial Games: oyna, masada oyna, kuralını değiştir.
const oyunlar=()=>[...db.catal,...OYUNLAR]
const oyunBul=id=>oyunlar().find(o=>o.id===id)
const oyunKarti=o=>link('/oyun/'+o.id,kapak(o,o.kok?'Fork':o.kisi)+`<span class="kunye"><span>${o.sure}</span><b>${kacis(kisiAdi(o.kim))}</b></span>`,'is')
const forklar=id=>oyunlar().filter(o=>o.kok===id)
sayfa('/spatial',()=>{
 const o=oyunlar(),a=OYUNLAR[0],k=o.filter(x=>x!==a)
 return ust('Spatial Games','')+`<a class="sahne" href="#/oyun/${a.id}"><img alt="" src="${a.foto}"><span><b>${a.ad}</b><em>${a.ozet}</em><i>Oyna</i></span></a>
 ${bolum('Masada da oynanır',`<div class="serit">${liste(k,oyunKarti)}</div>`)}
 <div class="forkBant"><div>${im('dal')}<h2>Bir kuralı değiştir, oyun senin olsun.</h2></div><div class="soyagac">${kapak(oyunBul('son-nokta'),'','minik')}<i></i>${kapak(oyunBul('ters-nokta'),'','minik')}<i></i><span class="bosKapak">?</span></div><div class="ikili">${link('/fork/son-nokta','Son Nokta’yı forkla','ana')}${link('/fork/mekan-bingo','Bingoyu forkla','ikinci')}</div></div>
 ${bolum('Oyun mu yapıyorsun?',link('/is/oyununu-getir',kapak(isBul('oyununu-getir'),'','yatay')+'<span class="kunye"><span>Beş kişi oynar, sen izlersin</span><b>+1 damga</b></span>','etk')+liste(etkinlikler().filter(e=>e.c===2&&!gecti(e)),etkinlikSatiri))}
 ${bolum('Stüdyodan',`<div class="haberler">${liste(tumBulten().filter(b=>b.c===2).slice(0,3),b=>bultenKarti(b))}</div>`,link('/topluluk/2','Topluluk','pill'))}`
})
const kuralYaz=o=>o.tur==='nokta'?[`Kâğıda ${o.kural.n} nokta koy.`,`Sırayla ${o.kural.en===1?'bir':'en az bir, en çok '+o.kural.en} noktanın üstünü çiz.`,o.kural.kazan==='silen'?'Son noktayı çizen kazanır.':'Son noktayı çizmek zorunda kalan kaybeder.']:o.masada
sayfa('/oyun/:id',id=>{
 const o=oyunBul(id);if(!o)return null
 const kok=o.kok&&oyunBul(o.kok),f=forklar(o.kok||o.id)
 return ust(o.kok?'Fork':'Oyun','','/spatial')+`<article class="isSayfa"><div class="anaKapak">${kapak(o,o.kisi)}</div><div class="isMetin"><p class="kisa">${kacis(o.ozet)}</p><ul class="olgu"><li><small>Kişi</small><b>${kacis(o.kisi)}</b></li><li><small>Süre</small><b>${kacis(o.sure)}</b></li><li><small>Yapan</small><b>${kacis(kisiAdi(o.kim))}</b></li></ul>
 ${o.tur==='dis'?'<a class="ana" href="son-sinyal.html">Oyna</a>':link('/oyna/'+id,'Oyna','ana')}${o.tur!=='dis'?link('/fork/'+id,im('dal')+' Kuralını değiştir','ikinci'):''}
 ${kok?link('/oyun/'+kok.id,kapak(kok,'','minik')+`<span><small>Şundan forklandı</small><b>${kacis(kok.ad)}</b></span>${im('ok')}`,'satir kutulu'):''}
 ${bolum('Masada oynamak için',`<ol class="kuralL">${liste(kuralYaz(o),k=>`<li>${kacis(k)}</li>`)}</ol>`)}
 ${f.length&&!o.kok?bolum('Bundan çıkanlar',`<div class="serit">${liste(f,oyunKarti)}</div>`):''}
 ${id==='son-sinyal'?bolum('Geliştirmeye yardım et',isSatiri(isBul('nerede-takildin'))):''}
 ${o.kim==='sen'?dug('Oyunu sil',`eminMisin(this,()=>{db.catal=db.catal.filter(o=>o.id!=='${id}');persist();git('/spatial',true)})`,'duz'):link(kisiYolu(o.kim),yuz(o.kim)+`<span><b>${kisiAdi(o.kim)}</b><small>${KISILER[o.kim].soz}</small></span>${im('ok')}`,'satir')}</div></article>`
})

let oy=null
sayfa('/oyna/:id',id=>{
 const o=id==='taslak'?{...db.taslak.fork,id}:oyunBul(id);if(!o||o.tur==='dis'||id==='taslak'&&!db.taslak.fork)return null
 if(oy?.id!==id)oy=o.tur==='nokta'?{id,sil:[],sec:[],sira:0,rakip:'sal',bitti:null}:{id,isaret:[]}
 const yedek=id==='taslak'?'/fork/'+o.kok:'/oyun/'+id
 if(o.tur==='bingo'){
  const b=bingoVar(oy.isaret)
  return ust(kacis(o.ad),'',yedek)+`<div class="bingo ${b?'oldu':''}">${liste(o.kural.kare,(t,i)=>`<button type="button" aria-pressed="${oy.isaret.includes(i)}" onclick="bingoSec(${i})">${kacis(t)}</button>`)}</div><p class="durumY" role="status">${b?'Mekân! Bir sıra tamam.':oy.isaret.length?'Üçü yan yana gelsin.':'Gördüğün kareye dokun.'}</p>${b?dug('Yeniden','oy=null;tazele()','ana'):''}`
 }
 const {n}=o.kural,kalan=n-oy.sil.length
 return ust(kacis(o.ad),`${kalan}`,yedek)+`<div class="suzgec orta">${dug('SAL’a karşı',"rakip('sal')",'tab',`aria-pressed="${oy.rakip==='sal'}"`)}${dug('İki kişi',"rakip('iki')",'tab',`aria-pressed="${oy.rakip==='iki'}"`)}</div>
 <div class="noktalar">${tekrar(n,i=>`<button type="button" aria-label="${i+1}. nokta" ${oy.sil.includes(i)||oy.bitti!=null?'disabled':''} class="${oy.sil.includes(i)?'silik':''}" aria-pressed="${oy.sec.includes(i)}" onclick="noktaSec(${i})"></button>`)}</div>
 <p class="durumY" role="status">${oy.bitti!=null?(oy.rakip==='iki'?`${oy.bitti+1}. oyuncu kazandı.`:oy.bitti===0?'Kazandın. SAL bir daha istiyor.':'SAL kazandı. Dördün katlarına dikkat et.'.replace('Dördün',['','','Üçün','Dördün','Beşin','Altının'][o.kural.en])):oy.rakip==='iki'?`${oy.sira+1}. oyuncu, en çok ${o.kural.en} nokta seç`:oy.sira?'SAL düşünüyor…':`Sıra sende, en çok ${o.kural.en} nokta seç`}</p>
 ${oy.bitti!=null?dug('Bir daha',`oy={...oy,sil:[],sec:[],sira:0,bitti:null};tazele()`,'ana')+(id!=='taslak'?link('/fork/'+id,'Kuralını değiştir','ikinci'):''):dug('Sil','noktaSil()','ana',oy.sec.length&&!(oy.rakip==='sal'&&oy.sira)?'':'disabled')}`
})
const oyunSuan=()=>oy.id==='taslak'?db.taslak.fork:oyunBul(oy.id)
const bingoVar=a=>[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(s=>s.every(i=>a.includes(i)))
function bingoSec(i){oy.isaret=oy.isaret.includes(i)?oy.isaret.filter(x=>x!==i):[...oy.isaret,i];tazele()}
function rakip(r){oy={...oy,rakip:r,sil:[],sec:[],sira:0,bitti:null};tazele()}
function noktaSec(i){const en=oyunSuan().kural.en;if(oy.rakip==='sal'&&oy.sira)return;oy.sec=oy.sec.includes(i)?oy.sec.filter(x=>x!==i):oy.sec.length<en?[...oy.sec,i]:[...oy.sec.slice(1),i];tazele()}
function noktaSil(){
 const {kural}=oyunSuan(),ben=oy
 oy.sil.push(...oy.sec);oy.sec=[]
 if(oy.sil.length===kural.n)oy.bitti=kural.kazan==='silen'?oy.sira:1-oy.sira
 else{oy.sira=1-oy.sira
  if(oy.rakip==='sal'&&oy.sira)setTimeout(()=>{if(oy!==ben||!yolda().startsWith('/oyna/'))return;oy.sec=salHamle(oy,kural);tazele();setTimeout(()=>{if(oy===ben&&oy.sira&&yolda().startsWith('/oyna/'))noktaSil()},650)},550)}
 tazele()
}
function salHamle({sil},{n,en,kazan}){
 const bos=Array.from({length:n},(_,i)=>i).filter(i=>!sil.includes(i)),k=bos.length,hedef=(kazan==='silen'?k:k-1)%(en+1)
 return bos.sort(()=>Math.random()-.5).slice(0,Math.min(k,hedef||1+Math.floor(Math.random()*en)))
}

sayfa('/fork/:id',id=>{
 const o=oyunBul(id);if(!o||o.tur==='dis')return null
 let f=db.taslak.fork
 if(f?.kok!==id){f=db.taslak.fork={kok:id,tur:o.tur,kural:JSON.parse(JSON.stringify(o.kural)),ad:'',ozet:'',renk:(o.renk+3)%12,desen:o.desen,kisi:o.kisi,sure:o.sure,masada:o.masada};persist()}
 const deg=(k,v,ad)=>dug(ad,`FK().kural.${k}=${typeof v==='string'?`'${v}'`:v};oy=null;persist();tazele()`,'tab',`aria-pressed="${f.kural[k]===v}"`)
 return ust('Forkla','','/oyun/'+id)+`<div class="soyagac">${kapak(o,'','minik')}<i></i>${kapak({...f,ad:f.ad||'?'},'','minik')}</div><div class="metin"><h1>${kacis(o.ad)}<br>senin kuralınla</h1></div>
 ${o.tur==='nokta'?`<span class="alanBas">Kaç nokta?</span><div class="suzgec">${liste([9,12,15,16,21,24],n=>deg('n',n,n))}</div><span class="alanBas">Bir elde en çok</span><div class="suzgec">${liste([2,3,4,5],n=>deg('en',n,n))}</div><span class="alanBas">Son noktayı silen</span><div class="suzgec">${deg('kazan','silen','Kazanır')}${deg('kazan','kalan','Kaybeder')}</div>`:`<span class="alanBas">Dokuz kare</span><div class="bingo duzen">${liste(f.kural.kare,(t,i)=>`<textarea aria-label="${i+1}. kare" maxlength="34" oninput="FK().kural.kare[${i}]=this.value;persist()">${kacis(t)}</textarea>`)}</div>`}
 ${link('/oyna/taslak','Şimdi dene','ikinci')}
 <label class="alan">Oyunun adı<input maxlength="24" value="${kacis(f.ad)}" placeholder="Kısa bir ad" oninput="FK().ad=this.value;persist();document.querySelector('.onizle').innerHTML=kapak(FK())"></label>
 <label class="alan">Neyi değiştirdin?<input maxlength="120" value="${kacis(f.ozet)}" placeholder="${o.tur==='nokta'?'Bir elde beş nokta silinebiliyor.':'Kareleri kütüphaneye çevirdim.'}" oninput="FK().ozet=this.value;persist()"></label>${kapakAraci(f,()=>persist())}
 <div class="altlik"><p role="alert" class="ipucu"></p>${dug('Oyunu yayınla',`forkla('${id}')`,'ana')}</div>`
})
const FK=()=>db.taslak.fork
function forkla(id){
 const f=FK(),o=oyunBul(id),e=!f.ad.trim()?'Oyuna bir ad ver.':!f.ozet.trim()?'Neyi değiştirdiğini yaz.':f.tur==='bingo'&&f.kural.kare.some(k=>!k.trim())?'Boş kare kalmasın.':JSON.stringify(f.kural)===JSON.stringify(o.kural)?'Kurallar hâlâ aynı. En az birini değiştir.':''
 if(e){document.querySelector('[role=alert]').textContent=e;return}
 const y='f'+Date.now().toString(36)
 db.catal.unshift({...f,id:y,kim:'sen',oynanma:0});delete db.taslak.fork;persist();izKontrol();git('/oyun/'+y,true)
}
