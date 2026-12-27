const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
// Uygulama kuralları ve içerik bütünlüğü. Ekran çizmez; `node pilot.test.cjs` ile çalışır.
const modul=['temel','sorular','isler-veri','icerik','isler','olustur','topluluk','hamle','takvim','oyun','profil','yonetim','ana']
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
console.log('Tamam: '+SORULAR.length+' soru, '+isler.length+' iş, '+SAYFALAR.length+' sayfa kalıbı.')
`,mock)
// Önizleme yalnız bu cihazda ve özel ağ adreslerinde açılır
const ortam=fs.readFileSync('environment.js','utf8')
const acik=h=>new Function('location','document',ortam+';return previewEnabled')({hostname:h},{write(){}})
for(const h of ['localhost','127.0.0.1','192.168.1.5','10.0.0.4','172.16.0.2'])assert.equal(acik(h),true)
for(const h of ['sal-calender.vercel.app','192.168.1.5.example.com','172.32.0.1','8.8.8.8'])assert.equal(acik(h),false)
