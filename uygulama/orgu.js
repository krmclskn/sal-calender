// AN, İZ ve BAĞ'ın ürettiği içeriği uygulamanın listelerine bağlar. Veri: orgu-veri.js (elle düzenlenmez, araclar/orgu-derle.py yazar).
TOPLULUKLAR.push({ad:'SAL Roastery',tur:'Kahve markası',renk:7,foto:'uygulama/sahne/espresso.webp',soz:'SAL’ın kahve markası. Adından paketine kadar burada, birlikte kuruluyor.',kisi:['nil','bora'],yapar:['Marka kimliği görevleri','Kahve Kulübü’yle ortak tadım','Kavurma ve satış masası']})
KISA.push('Roastery')
Object.assign(KISILER,{
 nil:{ad:'Nil',renk:7,bolum:'Endüstriyel Tasarım mezunu',profil:'mezun',soz:'Güzel duruyor mu diye sormam. Elinde nasıl açılıyor, onu sorarım.',gorev:'SAL Roastery sorumlusu',c:4,dal:[6,3,2,5,4],iz:['tohum','tezgah','masa','sohbet'],eser:[],sifat:'Paket açan · Marka kuran',kart:[8]},
 okan:{ad:'Okan',renk:8,bolum:'Gıda Mühendisliği öğretim üyesi',profil:'akademisyen',soz:'Raftaki sorularım var. Birini birlikte cevaplayalım.',c:1,dal:[2,6,3,3,5],iz:['tohum','fener','gozlem','arastir','masa'],eser:[],sifat:'Soru veren · Ölçen',kart:[2,10]}
})
BULTEN.unshift({id:'b-rst',c:4,tur:'Duyuru',ad:'Markayı birlikte kuruyoruz',gun:0,yazan:'nil',renk:7,desen:1,ozet:'SAL Roastery’nin adı var. Sesi, paketi ve ilk satış masası için on dört iş açtık.',govde:['Bir kahve markasını kurmak, logo çizmekten çok daha fazla küçük karar demek. Paket hangi elle açılacak, fincanın maliyeti ne, menü üç metreden okunuyor mu? Hepsini ayrı bir işe böldük.',{h:'Kahve Kulübü’yle ortak'},'Tadım dilini ve ev harmanını Kahve Kulübü’yle birlikte seçiyoruz. Çekirdeği tanıyan onlar, paketi anlatan sen olabilirsin.',{h:'Tasarımın kimin?'},'Yaptığın iş senin portfolyonda kalır. Bir tasarım ticari olarak kullanılacaksa hakkını ve karşılığını önce yazılı konuşuruz.'],git:['/topluluk/4','Kuruluş işlerini gör']})
PAKET.push(...ORGU.isler)
ETKINLIKLER.push(...ORGU.etkinlikler.map(e=>({dolu:[],...e})))
// Desteler: ilki SAL'ın on dört kartı, ötekiler bir gelişim yönüne bakar.
for(const k of KARTLAR)k.deste='sal'
const DESTELER=[{id:'sal',ad:'SAL destesi',soz:'On dört küçük karar.',renk:1},...ORGU.desteler.map(({kartlar,...d})=>d)]
for(const d of ORGU.desteler)for(const k of d.kartlar)KARTLAR.push({...k,kart:KARTLAR.length+1,deste:d.id,renk:d.renk,kim:d.kim,desen:0,ozet:k.soz,tur:'Kart',c:-1,damga:0,sure:k.dk+' dk',cikti:'Destene bir kart',adimlar:[Y(k.ad,k.soz,{alan:k.iz.map(([q,ipucu])=>({q,ipucu,uzun:k.iz.length===1})),dk:k.dk})]})
const desteBul=id=>DESTELER.find(d=>d.id===id)
const isBul0=id=>[...OZEL,...PAKET,...KARTLAR].find(w=>w.id===id)
// Tasarım klasöründe görseli olan her iş, etkinlik ve kart onu kendiliğinden kullanır.
for(const w of [...OZEL,...PAKET])if(TASARIM.has('is/'+w.id))w.foto=`uygulama/tasarim/is/${w.id}.webp`
for(const e of ETKINLIKLER)if(e.dosya&&TASARIM.has('etkinlik/'+e.dosya))e.foto=`uygulama/tasarim/etkinlik/${e.dosya}.webp`
for(const k of KARTLAR)if(TASARIM.has('kart/'+k.id))k.foto=`uygulama/tasarim/kart/${k.id}.webp`
