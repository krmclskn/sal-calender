const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
// Uygulama kuralları ve içerik bütünlüğü. Ekran çizmez; `node pilot.test.cjs` ile çalışır.
const modul=['temel','sorular','isler-veri','icerik','yolculuk','tasarim-liste','orgu-veri','orgu','gelisim','isler','olustur','topluluk','hamle','takvim','oyun','profil','deste','yonetim','ana']
const mock={assert,console,crypto:global.crypto,freeLab:false,inLab:true,clubs:[],logo:()=>'',icon:()=>'',escapeText:String,
 window:{addEventListener(){}},document:{addEventListener(){},documentElement:{dataset:{}},querySelector:()=>null,getElementById:()=>null},
 location:{hash:'',hostname:'localhost'},localStorage:{getItem(){return this.v??null},setItem(k,v){this.v=v}},scrollTo(){},scrollY:0,main:{dataset:{}},
 dosyaVar:f=>{try{return fs.readFileSync(f).length>0}catch{return false}}}
vm.runInNewContext(['preview.js',...modul.map(m=>'uygulama/'+m+'.js')].map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
tazele=()=>{};git=()=>{};duyur=()=>{}
const sifirla=(rol='uye')=>{db=fresh();db.taban=bugun();db.rol=rol}
const doldur=id=>isBul(id).adimlar.forEach((a,i)=>{db.is[id].adim[i]={...db.is[id].adim[i],ok:1}})

// Soru havuzu
assert.ok(SORULAR.length>=100)
assert.equal(new Set(SORULAR.map(s=>s.q)).size,SORULAR.length)
for(const s of SORULAR)assert.ok(s.o.length>=2&&s.o.length<=5)

// İşler: benzersiz kimlik, tipli adım, geçerli test yanıtı
const isler=[...OZEL,...PAKET]
assert.equal(new Set(isler.map(w=>w.id)).size,isler.length)
for(const w of isler){
 assert.ok(w.ad&&w.adimlar.length)
 for(const a of w.adimlar){assert.ok(TIPLER[a.tip]);assert.ok(a.t);if(a.tip==='test')for(const s of a.s)assert.ok(s.d==null||s.o[s.d]);if(a.tip==='isaret')assert.ok(a.liste.length)}
}
for(const s of SERILER)for(const p of s.parcalar)assert.ok(isBul(p))
for(const o of OYUNLAR)if(o.kok)assert.ok(oyunBul(o.kok))
for(const x of [...ETKINLIKLER,...BULTEN,...VITRIN,...OYUNLAR,...isler])if(x.foto)assert.ok(dosyaVar(x.foto))
for(const z of Object.values(IZLER))assert.ok(dosyaVar('uygulama/iz/'+z[0]+'.svg'))
for(const k of Object.values(KISILER))for(const z of k.iz)assert.ok(IZLER[z])

// Damga yalnız onayla ve bir kez verilir
sifirla();isBasla('one-frame');isGonder('one-frame');assert.notEqual(db.is['one-frame'].durum,'onayda')
doldur('one-frame');isGonder('one-frame');assert.equal(db.is['one-frame'].durum,'onayda')
const once=damgaSayisi();isOnayla('one-frame');assert.equal(damgaSayisi(),once)
db.rol='yonetici';isOnayla('one-frame');assert.equal(damgaSayisi(),once+1)
isOnayla('one-frame');assert.equal(damgaSayisi(),once+1)

// Topluluk sorumlusu yalnız kendi topluluğunu, firma yalnız serisini onaylar
sifirla('t1');assert.ok(toplulukYetkisi(1));assert.equal(toplulukYetkisi(0),false)
assert.equal(onayVerebilir(isBul('akro-2')),false);db.rol='firma';assert.ok(onayVerebilir(isBul('akro-2')))

// Seri kapısı
sifirla();assert.equal(kapiAcik(isBul('akro-2')),false)
db.is['akro-1']={durum:'tamam',adim:[]};assert.ok(kapiAcik(isBul('akro-2')))

// Yetkiyi yalnız yönetici verir ve alır
sifirla();yetkiSec={kisi:'sena',tur:'kasa'};yetkiVer();assert.equal(db.yetki.length,0)
db.rol='yonetici';yetkiVer();yetkiSec={kisi:'sena',tur:'kasa'};yetkiVer();assert.equal(db.yetki.length,1)
db.rol='uye';yetkiAl('sena','kasa');assert.equal(db.yetki.length,1)
db.rol='yonetici';yetkiAl('sena','kasa');assert.equal(db.yetki.length,0)

// Takvim: yer hakkı en çok altı, katılım yalnız canlı masada ve doğru kodla
sifirla();for(let i=0;i<9;i++)yerEkle(1,'x');assert.equal(db.yer.hak,6)
const e=etkinlikler().find(x=>x.id==='1'),f=v=>({kod:{value:v},querySelector:()=>({})})
etkKat('1');assert.equal(katDurum('1'),'geliyorum')
kodDene('1',f(kodUret(e)));assert.equal(katDurum('1'),'geliyorum')
db.canli='1';kodDene('1',f('yanlis'));assert.equal(katDurum('1'),'geliyorum')
kodDene('1',f(kodUret(e)));assert.equal(katDurum('1'),'geldi')

// Kasa kodu geçerlilik süresince aynı kalır, sonra değişir
sifirla();const k=kasaKod();assert.equal(kasaKod().kod,k.kod);assert.match(k.kod,/^\\d{6}$/)
db.kasaKod.bit=0;assert.ok(kasaKod().bit>Date.now())
// Kart: tek cümlelik iz yazılmadan alınmaz, desteye girer, damga vermez, vazgeçilince geri döner
sifirla();const kk=KARTLAR[0],dm=damgaSayisi();kartBasla(kk.id);assert.equal(kartHali(kk),'acik');kartAl(kk.id);assert.equal(desteM().length,0)
kartBirak(kk.id);assert.ok(!db.is[kk.id]);kartBasla(kk.id);yanitYaz(kk.id,0,{yazi:kk.adimlar[0].alan.map(()=>'Kapıyı açtım, gerisi geldi.')});kartAl(kk.id)
assert.equal(desteM().length,1);assert.equal(damgaSayisi(),dm);assert.ok(db.iz.deneyim)
for(const d of DESTELER)assert.ok(KARTLAR.filter(k=>k.deste===d.id).length>=6);assert.equal(new Set(KARTLAR.map(k=>k.ad)).size,KARTLAR.length);for(const w of KARTLAR){assert.ok(w.dk>=5&&w.dk<=25);assert.ok(w.neden&&w.hareket.length>1)}

// Her izin bir sözü ve yolu, her davetin resimli bir etkinliği, her sonucun üç yolculuğu var
for(const z in IZLER){assert.ok(IZSOZ[z]);assert.ok(ONERI[z])}
for(const d of DAVETLER)assert.ok(ETKINLIKLER.some(x=>x.ad===d.e&&x.foto))
for(const r of IZSONUC)for(const y of r[2])assert.ok(isBul(y))
for(const p in KISILER)for(const z of KISILER[p].iz)assert.ok(IZLER[z])
sifirla();for(const [v,ad] of [[0,'Sahne alan'],[2,'Demleyen'],[4,'Sessiz üreten']]){db.test={v:Array(5).fill(v)};assert.equal(testSonuc()[0],ad)}
// Gelişim ağacı: her modülün açılabilir kaynağı var; iş bitince modül açılır, silinince kapanır
assert.equal(Object.keys(ALANLAR).length,12)
for(const a in ALANLAR){assert.equal(ALANLAR[a].m.length,7);for(const [ad,ne,h,k] of ALANLAR[a].m){assert.ok(ad&&ne&&k.length>=h);for(const s of k){const x=kaynak(s);assert.ok(x.ad&&x.yol);assert.equal(x.ok,false)}
 // Öğrenciye kapalı işler tek yol olmasın
 assert.ok(k.filter(s=>kaynak(s).uygun).length>=h,ad)}}
sifirla();assert.equal(yollarim().length,0);assert.equal(siradakiModul(),null);yolSec('urun');assert.equal(siradakiModul().ad,'Sorun Gören')
isBasla('uc-kisi');doldur('uc-kisi');isGonder('uc-kisi');assert.equal(acikSay('urun'),1);assert.ok(db.is['uc-kisi'].modul.includes('urun-1'))
assert.ok(alanD('urun').slice(1).every(m=>!m.acik));delete db.is['uc-kisi'];modulKontrol();assert.ok(!db.modul['urun-1'])
assert.equal(ogrenmeTipi({a:1,b:1,c:1})[0],'Kâşif');assert.equal(ogrenmeTipi({urun:5})[0],'Derin öğrenen');assert.equal(ogrenmeTipi({urun:4,veri:4})[0],'Bağlayan')
// Örgü: her iş, kart ve eğitim bir modülü besler; her meslek ve evre var olan modüllere dayanır
for(const w of [...isler,...KARTLAR])assert.ok(besledigi(w.id).length,w.id)
for(const m of MESLEKLER){assert.ok(m.moduller.length>=4);for(const x of m.moduller)assert.ok(modulAdi(x))}
for(const e of EKIPYOL){for(const r of e.roller)assert.ok(meslekBul(r));for(const v of e.evreler)for(const x of v.moduller)assert.ok(modulAdi(x))}
// Her şey yapılınca bütün modüller, meslekler ve örgü izleri açılır: çıkmaz yol yok
sifirla();for(const w of [...isler,...KARTLAR])db.is[w.id]={durum:'tamam',adim:{}};for(const x of etkinlikler())db.kat[x.id]={durum:'geldi'};for(const g of EGITIM)db.ledger['egitim-'+g[0]]={label:g[1],date:'2026-01-01T00:00'};db.catal.push({id:'x'})
for(const a in ALANLAR)assert.equal(acikSay(a),7,a);assert.ok(MESLEKLER.every(m=>meslekD(m).tamam))
{const o=ozetim();for(const z of ORGU.izler)if(!z.kosul.damga){const [n,h]=IZLER[z.id][4](o);assert.ok(n>=h,z.id)}}
// Ortak iş iki topluluğun da onayına açık; başkasına kapalı. Mezun işini öğrenci başlatamaz
const oi=ORGU.isler.find(w=>w.ortak===1&&w.c===4);sifirla('t1');assert.ok(onayVerebilir(oi));db.rol='t4';assert.ok(onayVerebilir(oi));db.rol='t2';assert.equal(onayVerebilir(oi),false)
sifirla();isBasla('w-kod-okuma');assert.ok(!db.is['w-kod-okuma']);db.profil='mezun';isBasla('w-kod-okuma');assert.ok(db.is['w-kod-okuma'])
// Geri tuşu: iş adımından işe, işten geldiğin yere
assert.equal(derinlik('/is/one-frame/2'),4);assert.equal(derinlik('/is/one-frame'),3);assert.equal(derinlik('/gelisim/urun'),2.4);assert.ok(derinlik('/profil')<derinlik('/uye/ada'))
for(const s of SAYFALAR)if(!DERIN[s.kalip]&&s.kalip!=='/'&&s.kalip!=='/hosgeldin')assert.equal(derinlik(s.kalip.replace(/:\\w+/g,'x')),3)
console.log('Tamam: '+SORULAR.length+' soru, '+isler.length+' iş, '+KARTLAR.length+' kart, '+Object.keys(IZLER).length+' iz, '+SAYFALAR.length+' sayfa kalıbı.')
`,mock)
// Önizleme yalnız bu cihazda ve özel ağ adreslerinde açılır
const ortam=fs.readFileSync('environment.js','utf8')
const acik=h=>new Function('location','document',ortam+';return previewEnabled')({hostname:h},{write(){}})
for(const h of ['localhost','127.0.0.1','192.168.1.5','10.0.0.4','172.16.0.2'])assert.equal(acik(h),true)
for(const h of ['sal-calender.vercel.app','192.168.1.5.example.com','172.32.0.1','8.8.8.8'])assert.equal(acik(h),false)
