// Yönetim: kasa ve yetki. Başka bir şey yok.
const kasaKod=()=>{const k=db.kasaKod;if(k&&k.bit>Date.now())return k;db.kasaKod={kod:String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,'0'),bit:Date.now()+12e4};persist();return db.kasaKod}
const hediye=()=>Math.floor(damgaSayisi()/9)-db.used
sayfa('/kart',()=>{
 const k=kasaKod(),n=damgaSayisi()%9,is=tumIsler().filter(w=>w.damga&&isDurum(w.id)!=='tamam'&&kapiAcik(w)).slice(0,8),hr=(db.kasa||[]).slice(0,5)
 return ust('Kahve QR')+`<div class="qrKart"><div id="qr"></div><b class="kod">${k.kod.slice(0,3)} ${k.kod.slice(3)}</b><small id="qrSure"></small></div><p class="ortaY">${hediye()>0?`<b>${hediye()} hediye kahven var.</b> Kasada söylemen yeter.`:`Kasada okut. Hediye kahvene <b>${9-n} damga</b> kaldı.`}</p>
 ${bolum('Kahve almadan da kazan',`<div class="serit">${liste(is,w=>isKarti(w))}</div>`)}${hr.length?bolum('Kartındaki hareketler',`<ul class="sade">${liste(hr,h=>`<li><span><small>${gunAdi(h.gun)} · ${h.saat}</small><b>${h.ne}</b></span></li>`)}</ul>`):''}`
},()=>{
 const k=kasaKod();new QRCode(document.getElementById('qr'),{text:location.href.split('#')[0]+'#/yonetim/kasa/'+k.kod,width:220,height:220,colorDark:'#101010',colorLight:'#f4eedb'})
 const f=()=>{const e=document.getElementById('qrSure'),s=Math.ceil((k.bit-Date.now())/1000);if(!e)return;if(s<=0)return tazele();e.textContent=`${Math.floor(s/60)}.${String(s%60).padStart(2,'0')} sonra yenilenir`}
 f();const t=setInterval(f,1000);birakirken(()=>clearInterval(t))
})
const kapali=()=>ust('Yönetim')+bos('Burası kasa görevlisine ve yöneticiye açık.','/','Ana sayfaya dön')
const yonSekme=a=>yetkili('yonetici')?`<div class="suzgec">${link('/yonetim','Kasa','tab'+(a?'':' secili'))}${link('/yonetim/yetki','Yetkiler','tab'+(a?' secili':''))}</div>`:''
sayfa('/yonetim',()=>yetkili('kasa')?kasaSayfasi():kapali())
sayfa('/yonetim/kasa',()=>{git('/yonetim',true)})
sayfa('/yonetim/kasa/:kod',k=>yetkili('kasa')?kasaSayfasi(k):kapali())
let adet=1
function kasaSayfasi(kod){
 const g=kod&&db.kasaKod?.kod===kod&&db.kasaKod.bit>Date.now(),n=damgaSayisi(),hr=(db.kasa||[]).filter(h=>h.gun===bugun())
 return ust('Yönetim')+yonSekme(0)+(kod?g?`<div class="kasaUye"><span class="kim">${yuz('sen')}<b>${kacis(db.ad||'Üye')}</b><small>${katman()}</small></span><div class="kasaDamga">${tekrar(9,j=>`<i class="${j<n%9?'ok':j<n%9+adet?'yeni':''}">${j<n%9+adet?icon('cup'):j+1}</i>`)}</div>
 <div class="ayar"><span class="alanBas">Kaç kahve?</span><div class="sayac">${dug('−','adet=Math.max(1,adet-1);tazele()','simge','aria-label="Azalt"')}<b>${adet}</b>${dug('+','adet=Math.min(5,adet+1);tazele()','simge','aria-label="Artır"')}</div></div>${dug(`${adet} damga ekle`,`kasaIsle('damga')`,'ana')}${hediye()>0?dug(`Hediye kahveyi ver · ${hediye()} var`,`kasaIsle('hediye')`,'ikinci'):''}${link('/yonetim','Vazgeç','duz')}</div>`
 :bos('Bu kodun süresi dolmuş. Üye ekranını yenilesin.','/yonetim','Yeniden okut')
 :`<div class="kasaOkut">${'BarcodeDetector' in window?`<button type="button" class="kameraY" onclick="kameraAc(this)">${im('foto')}<b>QR okut</b></button>`:''}<form onsubmit="event.preventDefault();adet=1;git('/yonetim/kasa/'+this.k.value.replace(/\\D/g,''))"><label>Üyenin 6 haneli kodu<input name="k" inputmode="numeric" maxlength="7" pattern="[0-9 ]{6,7}" required autocomplete="off" placeholder="000 000"></label><button class="ana">Kartı aç</button></form>${freeLab?dug('Deneme · kendi kartını okut',"adet=1;git('/yonetim/kasa/'+kasaKod().kod)",'duz'):''}</div>`)+
 bolum('Bugün kasada',hr.length?`<ul class="sade">${liste(hr,h=>`<li><span><small>${h.saat} · ${kacis(h.kim)}</small><b>${h.ne}</b></span></li>`)}</ul>`:'<p class="metinP">Henüz hareket yok.</p>',`<small>${hr.length}</small>`)
}
function kasaIsle(t){
 if(!yetkili('kasa'))return
 if(t==='hediye'&&hediye()<1)return
 if(t==='damga')record('kasa-'+crypto.randomUUID(),'Kahve',0,adet);else db.used++
 ;(db.kasa??=[]).unshift({gun:bugun(),saat:simdiSaat(),kim:db.ad||'Üye',ne:t==='damga'?`+${adet} damga`:'Hediye kahve verildi'})
 delete db.kasaKod;persist();izKontrol();git('/yonetim',true);duyur(t==='damga'?'Damga karta işlendi.':'Hediye kahve işlendi.')
}
async function kameraAc(b){
 try{
  const a=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}),v=document.createElement('video');v.playsInline=true;v.muted=true;v.srcObject=a;b.replaceWith(v);v.className='kamera';await v.play()
  const d=new BarcodeDetector({formats:['qr_code']}),dur=()=>{a.getTracks().forEach(t=>t.stop());clearInterval(t)},t=setInterval(async()=>{const m=(await d.detect(v).catch(()=>[]))[0]?.rawValue.match(/kasa\/(\d{6})$/);if(m){dur();adet=1;git('/yonetim/kasa/'+m[1])}},350)
  birakirken(dur)
 }catch{duyur('Kamera açılamadı. Üyenin kodunu elle yaz.')}
}
const YETKITUR=[['kasa','Kasa','Kartı okutur, damga ve hediye işler'],...KISA.map((a,i)=>['t'+i,a+' sorumlusu','Bülten yazar, iş açar, teslim onaylar']),['firma','Firma masası','Akro serisine gelen işleri görür'],['yonetici','Yönetici','Her şeyi görür, yetki verir ve alır']]
const turAdi=t=>YETKITUR.find(x=>x[0]===t)?.[1]||t
let yetkiSec={kisi:'',tur:''}
sayfa('/yonetim/yetki',()=>{
 if(!yetkili('yonetici'))return kapali()
 const kisi=['sen',...Object.keys(KISILER)],g=YETKITUR.map(t=>[t,db.yetki.filter(y=>y.tur===t[0])])
 return ust('Yönetim','','/yonetim')+yonSekme(1)+`<div class="metin"><h1>${new Set(db.yetki.map(y=>y.kisi)).size} kişi yetkili</h1></div>
 ${liste(g,([t,a])=>`<section class="yetkiG"><div><b>${t[1]}</b><small>${t[2]}</small></div>${a.length?liste(a,y=>`<div class="yetkiS">${link(kisiYolu(y.kisi),yuz(y.kisi)+`<span><b>${kacis(kisiAdi(y.kisi))}</b><small>${kacis(y.veren)} verdi · ${gunAdi(y.tarih)}</small></span>`)}${dug('Al',`eminMisin(this,()=>yetkiAl('${y.kisi}','${y.tur}'))`,'pill')}</div>`):'<p>Kimsede yok</p>'}</section>`)}
 ${bolum('Yetki ver',`<span class="alanBas">Kime?</span><div class="kisiSec">${liste(kisi,k=>`<button type="button" aria-pressed="${yetkiSec.kisi===k}" onclick="yetkiSec.kisi='${k}';tazele()">${yuz(k)}<small>${kacis(kisiAdi(k))}</small></button>`)}</div><span class="alanBas">Hangi yetki?</span><div class="suzgec sar">${liste(YETKITUR,([t,a])=>dug(a,`yetkiSec.tur='${t}';tazele()`,'tab',`aria-pressed="${yetkiSec.tur===t}"`))}</div>${yetkiSec.kisi&&yetkiSec.tur?(verilen(yetkiSec.kisi,yetkiSec.tur)?'<p class="notu">Bu yetki zaten onda.</p>':dug(`${ekli(kisiAdi(yetkiSec.kisi),'e')} ${turAdi(yetkiSec.tur)} yetkisi ver`,'yetkiVer()','ana')):''}`)}`
})
function yetkiVer(){if(!yetkili('yonetici')||verilen(yetkiSec.kisi,yetkiSec.tur))return;db.yetki.push({...yetkiSec,veren:db.ad||'Yönetici',tarih:bugun()});yetkiSec={kisi:'',tur:''};persist();tazele()}
function yetkiAl(k,t){if(!yetkili('yonetici'))return;db.yetki=db.yetki.filter(y=>!(y.kisi===k&&y.tur===t));persist();tazele()}
sayfa('/deneme',()=>ust('Deneme ayarları','','/profil')+`<div class="metin"><h1>Kimin gözünden?</h1><p>Yalnız bu önizlemede var. Yayında bu sayfa olmayacak.</p></div><div class="secimler iki">${liste(Object.entries(ROLLER),([k,a])=>dug(`<b>${a}</b>`,`db.rol='${k}';persist();tazele()`,'',`aria-pressed="${db.rol===k}"`))}</div>
 ${bolum('Hızlandır',`${dug('+1 damga',"record('deneme-'+crypto.randomUUID(),'Deneme',0,1);persist();izKontrol();duyur('Şimdi '+damgaSayisi()+' damgan var.')")}${dug('Karşılamayı yeniden gör',"db.tanisti=false;persist();git('/hosgeldin')")}${dug('Her şeyi sıfırla',"eminMisin(this,()=>{localStorage.removeItem(labKey);depoVar=false;location.hash='#/';location.reload()})",'duz')}`)}`)
