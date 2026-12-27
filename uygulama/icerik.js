// Örnek içerik. Kişiler ve firma işi örnektir; ekranlarda da öyle yazar.
const KISILER={
 deniz:{ad:'Deniz',renk:0,bolum:'İşletme Mühendisliği',soz:'Fikrin iyi mi bilmiyorum. Gel, üç kişiye soralım.',gorev:'Hamle sorumlusu',c:0,dal:[5,2,6,4,7],iz:['tohum','damla','ocak','kopru'],eser:['v-bosmasa']},
 ece:{ad:'Ece',renk:1,bolum:'Gıda Mühendisliği',soz:'Kahveyi anlatmam, iki fincan koyarım.',gorev:'Kahve Kulübü sorumlusu',c:1,dal:[4,5,9,2,8],iz:['tohum','sarkac','halka','ocak','tezgah'],eser:['v-kart','v-kavurma']},
 can:{ad:'Can',renk:2,bolum:'Bilgisayar Mühendisliği',soz:'Oyuncu nerede sustuysa oyun orada bozuktur.',gorev:'Spatial Games sorumlusu',c:2,dal:[8,3,5,3,4],iz:['tohum','tezgah','yanki','ocak'],eser:['v-ters','v-sinyal']},
 ada:{ad:'Ada',renk:3,bolum:'Elektronik ve Haberleşme',soz:'Hatanı getir. Utanılacak olan, sormadan üç gün kaybetmek.',gorev:'ACM sorumlusu',c:3,dal:[7,6,4,3,6],iz:['tohum','fener','ocak','dil'],eser:['v-yoklama','v-rota']},
 ipek:{ad:'İpek',renk:6,bolum:'Endüstriyel Tasarım',soz:'Önce kartondan yap.',c:0,dal:[9,2,3,5,3],iz:['tohum','tezgah','emanet'],eser:['v-parca','v-afis']},
 ege:{ad:'Ege',renk:8,bolum:'Şehir ve Bölge Planlama',soz:'Haritada olmayan yerleri seviyorum.',c:0,dal:[3,6,4,2,4],iz:['tohum','sapak'],eser:['v-nokta']},
 bora:{ad:'Bora',renk:7,bolum:'Makina Mühendisliği',soz:'Sökmeden anlamam.',c:3,dal:[6,3,2,3,2],iz:['tohum','kor'],eser:['v-kavurma']},
 sena:{ad:'Sena',renk:9,bolum:'Mimarlık',soz:'Bir merdivende herkes aynı yerde durur. Nedenini arıyorum.',c:1,dal:[5,5,5,2,3],iz:['tohum','sapak','terazi'],eser:['v-renk','v-nokta']},
 mert:{ad:'Mert',renk:10,bolum:'Müzikoloji',soz:'Kampüsün sesi 440 değil.',c:2,dal:[4,2,3,2,5],iz:['tohum','dil'],eser:['v-ses']},
 arda:{ad:'Arda',renk:11,bolum:'Matematik',soz:'Kural az olsun, sonuç çok.',c:2,dal:[3,4,6,1,2],iz:['tohum','yanki'],eser:['v-ters']}
}
const TOPLULUKLAR=[
 {ad:'Hamle',tur:'Girişimcilik',renk:0,foto:'atelier.jpg',soz:'Fikrini masaya koy. Ekibini bul, yedi günde ilk denemeni yap.',kisi:['deniz','ipek','ege'],yapar:['Her pazartesi Fikir Masası','Açık ekipler','Yedi günlük denemeler']},
 {ad:'İTÜ Kahve Kulübü',tur:'Kulüp',renk:1,foto:'coffee.jpg',soz:'Çekirdekten fincana, elinle öğren.',kisi:['ece','sena'],yapar:['Kör tadım','Beş adımlık kavurma eğitimi','Yeni gelene demleme']},
 {ad:'Spatial Games',tur:'Oyun stüdyosu',renk:2,foto:'games.jpg',soz:'Oyna, boz, kendi kuralını yaz.',kisi:['can','mert','arda'],yapar:['Test masası','Masada oynanan oyunlar','Forklanan kurallar']},
 {ad:'ITU ACM Student Chapter',tur:'Kulüp',renk:3,foto:'code.jpg',soz:'Kampüsün elle yaptığı işleri küçük yazılımlarla kolaylaştır.',kisi:['ada','bora'],yapar:['Hata Masası','İlk araç eğitimi','Kulüplere küçük çözümler']}
]
const TAD=c=>c==null||c<0?'SAL':TOPLULUKLAR[c]?.ad||'SAL'
const KISA=['Hamle','Kahve Kulübü','Spatial Games','ACM']

// Adım türleri: üye ne yapacak? Oluşturucu da oynatıcı da aynı listeyi okur.
const TIPLER={
 foto:['Görsel','Fotoğraf ya da ekran görüntüsü yükler'],
 yazi:['Yazı','Kendi cümleleriyle yanıtlar'],
 isaret:['İşaretle','Yaptıklarını tek tek işaretler'],
 test:['Test','Şıklardan birini seçer, doğrusunu görür'],
 bag:['Bağlantı','Bir link ya da dosya ekler'],
 oku:['Yalnız oku','Okur ve devam eder, bir şey teslim etmez']
}
const F=(t,m,o={})=>({t,m,tip:'foto',...o}),Y=(t,m,o={})=>({t,m,tip:'yazi',...o}),I=(t,m,l,o={})=>({t,m,tip:'isaret',liste:l,...o}),T=(t,m,s,o={})=>({t,m,tip:'test',s,...o}),B=(t,m,o={})=>({t,m,tip:'bag',...o}),O=(t,m,o={})=>({t,m,tip:'oku',...o})
const S=(q,o,d,n)=>({q,o,d,n})

const OZEL=[
{id:'one-frame',ad:'One Frame',tur:'Quest',c:-1,sure:'24 saat',damga:1,renk:0,desen:4,ozet:'Kadrajda kimse yok. Ama biri az önce buradaydı.',cikti:'Tek kare ve üç kelimelik adı',adimlar:[
 I('İzi ara','Kampüste yürü ve birinin bıraktığı bir iz bul. Çekmeden önce üçüne de bak.',['Kadrajda insan yok','Birinin az önce orada olduğu belli','Işık izi gösteriyor, saklamıyor'],{dk:20}),
 F('Tek karede yakala','Bir kare hakkın var. Yaklaş, telefonu iki elle tut, izi kadrajın üçte birine koy.',{adet:1,dk:15}),
 Y('Adını koy','Müzede bu karenin altında ne yazardı? En fazla üç kelime.',{alan:[{q:'Eserin adı',ipucu:'Yarım kalan çay'},{q:'Bu izi bırakan kişi sence neye geç kaldı?',uzun:1,ipucu:'Bardak hâlâ sıcaktı, sandalye itilmemişti.'}],dk:5})]},
{id:'perfect-week',ad:'Perfect Week',tur:'Alışkanlık',c:-1,sure:'7 gün',damga:1,renk:2,desen:0,gunluk:true,ozet:'Yedi sabah. İlk yarım saati kime vereceksin?',cikti:'Yedi cümlelik sabah defteri',adimlar:['İlk sabah','İkinci sabah','Üçüncü sabah','Dördüncü sabah','Beşinci sabah','Altıncı sabah','Son sabah'].map((t,i)=>Y(t,['Kalkış saatini seç. İlk 30 dakikayı telefona değil, kendi işine ver.','Aynı saat. Dün takıldığın yerden devam et.','Bugün işi küçült: on dakikada biten bir parça seç.','Yarı yol. Dün yazdıklarını oku, sonra başla.','Bugün yerini değiştir. Pencere kenarı, bahçe, boş bir amfi.','Birine ne yaptığını tek cümleyle anlat.','Yedi cümleni art arda oku. Biri diğerlerinden farklı.'][i],{alan:[{q:'Bugünkü yarım saatten geriye ne kaldı?',uzun:1,ipucu:['Afişin ilk eskizini bitirdim, yarın renk var.','Üç sayfa okudum, birini anlamadım.','Sadece başlığı değiştirdim ama artık doğru.','Dün saçma gelen cümle bugün işe yaradı.','Bahçede yazdım, üşüdüm, bitirdim.','Anlatınca eksik olanı kendim duydum.','Yarın da kalkacağım.'][i]}],dk:30}))},
{id:'unplanned-table',ad:'The Unplanned Table',tur:'Birlikte',c:-1,sure:'90 dk',damga:1,renk:3,desen:3,ozet:'Sekiz yabancı, sekiz nesne. Zaman kapsülünde yalnız üç yer var.',cikti:'Seçilen üç nesne ve masanın itirazı',adimlar:[
 F('Nesneni getir','Cebinden ya da çantandan bir nesneyi masaya koy ve fotoğrafını çek. Değeri değil hikâyesi önemli.',{adet:1,dk:10}),
 Y('Başkasını savun','Yanındaki kişinin nesnesini sen savunacaksın. Onu dinle, en güçlü gerekçeyi yaz.',{alan:[{q:'Bu nesne neden kapsüle girmeli?',uzun:1,ipucu:'Çünkü 2126’da kimse anahtarın ne işe yaradığını bilmeyecek.'}],dk:25}),
 T('Masanın kararı','Oylama bitti. Masan nasıl karar verdi?',[S('Üç nesneyi hangi yolla seçtiniz?',['Oyladık','Konuşarak anlaştık','Biri ikna etti','Kura çektik'])],{dk:25}),
 Y('Dışarıda kalan','En sert itiraz hangi nesne içindi?',{alan:[{q:'Hangi nesne dışarıda kaldı, neden?',uzun:1}],dk:10})]},
{id:'three-objections',ad:'Three Objections',tur:'Quest',c:0,sure:'5 gün',damga:1,renk:4,desen:9,ozet:'En sevdiğin fikrin iptal edilmesi için üç iyi gerekçe bul.',cikti:'Üç itiraz ve değişen fikir',adimlar:[
 Y('Fikrini tek cümleye indir','Kim için, ne yapıyor? “Platform” ve “ekosistem” kelimeleri yasak.',{alan:[{q:'Fikrin',ipucu:'Maketten artan malzemeyi aynı gün başka birine ulaştırmak.'}],dk:10}),
 Y('Üç itiraz topla','Bir kullanıcı, bir organizatör ve bir şüpheciyle konuş. Savunma, yaz.',{alan:[{q:'Kullanıcı ne dedi?'},{q:'Organizatör ne dedi?'},{q:'Şüpheci ne dedi?'}],dk:60}),
 T('En pahalı varsayım','Bu üç itirazdan biri doğruysa fikir çöker. Hangisi?',[S('Hangisi en pahalı?',['Kullanıcının söylediği','Organizatörün söylediği','Şüphecinin söylediği'])],{dk:5}),
 Y('Yeniden yaz','O varsayımı çıkar. Geriye ne kalıyor?',{alan:[{q:'Fikrinin yeni hali',uzun:1}],dk:15})]},
{id:'open-investigation',ad:'Open Investigation',tur:'Araştırma',c:-1,sure:'10 gün',damga:2,renk:8,desen:5,ozet:'Bir kulübün ilk toplantısına gelenler ikinciye neden dönmüyor?',cikti:'Tahmin, anonim bulgular ve denenebilir bir çözüm',adimlar:[
 Y('Tahminini yaz','Kimseyle konuşmadan önce. Sonra değiştirmek yok.',{alan:[{q:'Neden dönmüyorlar?',uzun:1}],dk:10}),
 I('Dört kişiyle konuş','İkisi dönmüş, ikisi dönmemiş olsun. İsim yazma.',['Dönen 1. kişi','Dönen 2. kişi','Dönmeyen 1. kişi','Dönmeyen 2. kişi'],{dk:80}),
 Y('Seni çürüten bulgu','Tahminine uymayan bir şey mutlaka vardır.',{alan:[{q:'Beklemediğin ne duydun?',uzun:1,ipucu:'Dönmeyenler sıkılmamış. Kimse adlarını sormamış.'},{q:'Bunu bir toplantıda nasıl denersin?',uzun:1}],dk:30}),
 F('Notlarının fotoğrafı','El yazısı yeter. İsimleri kapat.',{adet:1,dk:5})]},
{id:'brief-48',ad:'The 48 Hour Brief',tur:'Yarışma',c:0,sure:'48 saat',damga:2,renk:7,desen:7,ozet:'Bir kulübe ilk kez gelen kişinin ilk on dakikasını yeniden tasarla. Bütçen sıfır.',cikti:'Çalışan prototip ve 60 saniyelik demo',adimlar:[
 I('Üç kişi ol','Tek başına başvurulmuyor.',['Biri konuşacak','Biri yapacak','Biri gözlemleyecek'],{dk:30}),
 F('Prototipi kur','Telefonsuz çalışmalı. Kâğıt, bant, sandalye serbest.',{adet:2,dk:240}),
 Y('Bir yabancıda dene','Yardım etme. Nerede durduğunu yaz.',{alan:[{q:'İlk takıldığı an',uzun:1},{q:'Neyi değiştirdiniz?'}],dk:60}),
 B('60 saniyelik demo','Videonun bağlantısını koy. Kesmesiz, tek çekim.',{dk:30})]},
{id:'ordinary-things',ad:'Museum of Ordinary Things',tur:'Quest',c:-1,sure:'3 gün',damga:0,renk:11,desen:8,ozet:'2126’da bu nesne İTÜ kazılarında bulunacak. Küratör onu nasıl yanlış anlar?',cikti:'Müze etiketi',adimlar:[
 F('Nesneyi belgele','Düz bir zemine koy, tepeden çek. Yanına ölçek için bir kalem.',{adet:1,dk:10}),
 Y('Etiketini yaz','Küratör ciddi, bilgili ve tamamen yanılıyor.',{alan:[{q:'Katalog numarası',ipucu:'İTÜ-2126-014'},{q:'Hayalî işlevi',uzun:1,ipucu:'Tören sırasında rahibin boynuna taktığı manyetik sicil. Üzerindeki yüz, tapınılan ata.'},{q:'Gerçekte ne?',ipucu:'Öğrenci kartım.'}],dk:20})]},
{id:'missing-page',ad:'The Missing Page',tur:'Bilmece',c:2,sure:'15 dk',damga:0,renk:5,desen:2,ozet:'Arşivde 14 ile 16 arasındaki sayfa kayıp. Yerinde bir not var: “Her satırın başında buluşalım.”',cikti:'Dört harf',adimlar:[
 O('Notu oku','<span class="not">Masanın altında bir anahtar.<br>Arka kapıda iki çizgi.<br>Saat durmuş.<br>Açık kalan tek defter.</span>Acele etme. Not, nereye bakacağını söylüyor.',{dk:5}),
 Y('Buluşma yeri','Dört harf.',{alan:[{q:'Şifre',dogru:'masa',yanlis:'Henüz değil. Satırların başına yeniden bak.'}],dk:5})]},
{id:'open-workshop',ad:'The Open Workshop',tur:'Birlikte',c:2,sure:'3 saat',damga:2,renk:9,desen:6,ozet:'Atölyeden çıkan tek nesne, sıradaki grubun oyununa dönüşecek.',cikti:'Bir ipucu nesnesi ve kapalı zarf',adimlar:[
 F('Artık bir parça seç','Atölyedeki artık kutusundan. Önceki hali görünsün.',{adet:1,dk:15}),
 I('Üret','Ekipmanı yalnızca eğitimini aldıysan kullan.',['Gözlük taktım','Parça keskin kenar bırakmıyor','Nesne tek başına bir şey düşündürüyor'],{dk:120}),
 F('Son hali','Aynı açıdan bir kare daha.',{adet:1,dk:5}),
 Y('Kapalı zarf','Çözümü yalnız Spatial ekibi görecek.',{alan:[{q:'Oyuncu bu nesneye bakınca ne anlamalı?',uzun:1}],dk:10})]},
{id:'exchange',ad:'The Exchange',tur:'Birlikte',c:-1,sure:'2 saat',damga:1,renk:6,desen:5,ozet:'İki saat sonra birbirinizin yapabildiği bir şeyi yapabiliyor olacaksınız.',cikti:'İki beceri, iki son deneme',adimlar:[
 Y('Takası yazın','Biri verecek, biri alacak. Sonra tersi.',{alan:[{q:'Sen ne öğreteceksin?'},{q:'Ne öğreneceksin?'}],dk:10}),
 I('İki saat','Telefonlar cepte.',['İlk saat ben öğrettim','İkinci saat ben öğrendim'],{dk:120}),
 F('Yardımsız son deneme','Öğrendiğin şeyi tek başına yap ve çek.',{adet:1,dk:10})]},
{id:'yesil-cekirdek',ad:'Yeşil Çekirdekten Son Deme',tur:'Eğitim',c:1,sure:'2 saat',damga:1,renk:1,desen:1,foto:'coffee.jpg',ozet:'Beş adımda ayıkla, kavur, tat, öğüt ve kendi reçeteni iki kişiye servis et.',cikti:'Kendi reçeten',malzeme:['100 g yeşil çekirdek','Tartı','Değirmen','Filtre'],adimlar:[
 F('Yeşil çekirdeği ayıkla','100 gramı açık renk tepsiye tek kat yay. Kırık, delik ve kararmışları kenara ayır. Ayırdıklarını yan yana diz ve çek.',{adet:1,dk:20}),
 Y('Kavurmayı izle','Makineyi yalnız Ece kullanır. Sen kronometreyi tut: sararma, kahverengiye dönüş, ilk çıtırtı.',{alan:[{q:'Sararma',ipucu:'04.20'},{q:'Kahverengi',ipucu:'07.10'},{q:'İlk çıtırtı',ipucu:'08.35'},{q:'Kokusu en çok hangi anda değişti?',uzun:1}],dk:25}),
 T('Kör tadım','A ve B aynı çekirdek, iki kavrum. Etiketlere bakmadan tat, ılıyınca bir daha tat.',[S('Hangisini seçtin?',['A fincanı','B fincanı','Ilıyınca fikrim değişti']),S('Koyu kavrulan çekirdek genelde nasıl olur?',['Daha ekşi','Daha acı ve gövdeli','Daha tuzlu'],1,'Kavurma uzadıkça asitlik azalır, acılık ve gövde artar.')],{dk:20}),
 Y('Öğütümü değiştir','Su, kahve ve döküş aynı kalsın. Yalnız öğütümü değiştir ve akış süresini ölç.',{alan:[{q:'İnce öğütüm kaç dakikada aktı?',ipucu:'3.20'},{q:'Kalın öğütüm?',ipucu:'2.30'},{q:'Tattaki fark',uzun:1,ipucu:'İnce olanın bitişi daha kuruydu.'}],dk:25}),
 Y('Son dem','Reçeteni yaz, iki kişiye servis et. Birinden ilk yudumu anlatmasını iste.',{alan:[{q:'Reçeten',uzun:1,ipucu:'20 g kahve, 320 g su, 92 °C, orta öğütüm, 3 dakika.'},{q:'Misafirin ne dedi?',ipucu:'Soğudukça tatlılaştı.'}],dk:30})]},
{id:'demleme-karti',ad:'İlk Gelene Demleme Kartı',tur:'Görev',c:1,sure:'20 dk',damga:1,renk:7,desen:3,ozet:'Hiç demlememiş biri kartına bakıp tek başına kahve yapabilsin.',cikti:'Tezgâha asılacak bir kart',adimlar:[
 T('Yöntemini seç','',[S('Hangi demleyiciyi anlatacaksın?',['V60','French press','Moka pot'])],{dk:2}),
 Y('Üç adımda yaz','Ölçü ver. “Biraz” ve “yeterince” yok.',{alan:[{q:'Birinci adım',ipucu:'15 g tart, filtreye al.'},{q:'İkinci adım',ipucu:'240 g suyu üç döküşte ekle.'},{q:'Üçüncü adım',ipucu:'Üç dakikada kes, karıştır, ver.'}],dk:10}),
 F('Kartın kendisi','Elle yaz, büyük yaz, tepeden çek.',{adet:1,dk:8})]},
{id:'masadan-adima',ad:'Masadan İlk Adıma',tur:'Eğitim',c:0,sure:'55 dk',damga:0,renk:0,desen:7,ozet:'Fikrini tek cümleye indir, üç kişiyle konuş, yedi günlük denemeni kur.',cikti:'Yedi günlük deneme planı',adimlar:[
 Y('Sorunu çözümsüz anlat','Kim, neredeyken, neye takılıyor? Çözümü henüz söyleme.',{alan:[{q:'Kim?',ipucu:'Atölye arayan birinci sınıflar'},{q:'Ne yaparken?',ipucu:'boş saat öğrenmeye çalışırken'},{q:'Neye takılıyor?',ipucu:'üç ayrı kişiye yazmak zorunda kalıyor'}],dk:10}),
 T('Doğru soruyu seç','Görüşmede geleceği değil geçmişi sor.',[S('Hangisi daha çok şey öğretir?',['Böyle bir uygulama olsa kullanır mısın?','En son ne zaman atölye aradın, ne yaptın?'],1,'İlk soruya herkes nazikçe evet der. İkincisi gerçekten olmuş bir şeyi anlatır.'),S('Biri “fikrin çok güzel” dedi. Ne yaparsın?',['Sevinip not ederim','Konuyu son yaşadığı ana geri çekerim'],1,'Övgü bilgi değildir. O gün ne yaptığını sor.')],{dk:5}),
 I('Üç kişiyle konuş','İsim yazma. Her birinde farklı ne duydun?',['Birinci görüşme','İkinci görüşme','Üçüncü görüşme'],{dk:30}),
 Y('Yedi günlük deneme','Kod yazmadan deneyebileceğin en küçük hali.',{alan:[{q:'Yedi günde ne yapacaksınız?',uzun:1,ipucu:'Saatleri elle toplayıp her sabah tek mesajla paylaşacağız.'},{q:'Hangi sayı devam et dedirtir?',ipucu:'Beş kişi ikinci gün de bakarsa'}],dk:10})]},
{id:'uc-kisi',ad:'3 Kişiyle Konuş',tur:'Görev',c:0,sure:'45 dk',damga:0,renk:9,desen:5,ozet:'Üç kişiye son yaşadığı sorunu sor. Ortak olanı ve ayrı duranı bul.',cikti:'Bir örüntü, bir istisna',adimlar:[
 I('Konuş','Aynı soruyu sor: En son ne zaman oldu, ne yaptın?',['1. kişi','2. kişi','3. kişi'],{dk:35}),
 Y('Yan yana koy','',{alan:[{q:'İki kişide ortak olan',ipucu:'İkisi de sıra beklemiş.'},{q:'Birinde farklı olan',ipucu:'Biri erken gelip çözmüş.'}],dk:10})]},
{id:'tek-kural',ad:'Bir Kuralla Oyun Yap',tur:'Eğitim',c:2,sure:'35 dk',damga:1,renk:2,desen:2,ozet:'Kâğıt, kalem ve tek bir kural. İki kişiye oynat, bir şeyini değiştir.',cikti:'Oynanan bir oyun',adimlar:[
 Y('Kuralı kur','Bir hamle, bir kazanma koşulu.',{alan:[{q:'Sırası gelen ne yapar?',ipucu:'Bir ya da iki nokta siler.'},{q:'Kim kazanır?',ipucu:'Son noktayı silen.'}],dk:10}),
 F('İki kişiye oynat','Kuralı okut, sus, izle. Bittiğinde masanın halini çek.',{adet:1,dk:15}),
 Y('Bir şeyi değiştir','Tek şey. İkisini birden değiştirirsen hangisinin işe yaradığını bilemezsin.',{alan:[{q:'Neyi değiştirdin?',ipucu:'Sıra oku ekledim.'},{q:'İkinci turda ne oldu?',ipucu:'Kimse “sıra kimde” diye sormadı.'}],dk:10})]},
{id:'nerede-takildin',ad:'Nerede takıldın?',tur:'Görev',c:2,sure:'15 dk',damga:1,renk:9,desen:1,ozet:'Son Sinyal’i oyna. Elinin durduğu tek anı tasarımcıya anlat.',cikti:'Bir an, bir beklenti',adimlar:[
 O('Son Sinyal’i oyna','Beş-sekiz dakika sürüyor. Takıldığında hemen çıkma, on saniye bekle.<a class="ikinci" href="son-sinyal.html">Son Sinyal’i aç</a>',{dk:8}),
 F('O anın ekranı','Durduğun yerde ekran görüntüsü al.',{adet:1,dk:2}),
 Y('Ne bekliyordun?','',{alan:[{q:'Ne olmasını bekledin?',ipucu:'Kapının açılmasını.'},{q:'Ne oldu?',ipucu:'Işık söndü.'}],dk:3})]},
{id:'oyununu-getir',ad:'Oyununu Test Masasına Getir',tur:'Açık çağrı',c:2,sure:'1 akşam',damga:1,renk:10,desen:4,ozet:'Kampüste oyun yapıyorsan masamız hazır. Beş kişi oynar, sen izlersin.',cikti:'Beş oyuncunun ilk on dakikası',adimlar:[
 Y('Oyununu tanıt','Uzun belge istemiyoruz.',{alan:[{q:'Oyunun adı'},{q:'Oyuncu ilk dakikada ne yapıyor?',uzun:1},{q:'Hangi soruya cevap arıyorsun?',ipucu:'İkinci odayı bulabiliyorlar mı?'}],dk:10}),
 F('Bir görüntü','Ekran görüntüsü, eskiz ya da masa fotoğrafı.',{adet:1,dk:2}),
 B('Oynanabilir hali','Tarayıcı bağlantısı ya da dosya. Kâğıt oyunuysa kuralların fotoğrafının linki yeter.',{dk:3}),
 T('Masa düzeni','',[S('Oyun nasıl oynanıyor?',['Telefonda','Bilgisayarda','Masada, fiziksel','İkisi birden'])],{dk:1})]},
{id:'ilk-arac',ad:'İlk Küçük Araç',tur:'Eğitim',c:3,sure:'45 dk',damga:0,renk:3,desen:8,ozet:'Elle yaptığın bir işi otuz satırlık bir araca devret.',cikti:'Çalışan bir araç ve üç sonuç',adimlar:[
 Y('Bir işi seç','Haftada en az iki kez elle yaptığın bir şey.',{alan:[{q:'Ne giriyor?',ipucu:'A, B, A diye isim listesi'},{q:'Ne çıkması lazım?',ipucu:'Tekrarsız iki isim'}],dk:10}),
 O('Aracı yaz','Claude Code rehberindeki planlama adımını kullan. Gerçek kişi verisi yerine örnek girdi ver. Çıkan kodu oku, sonra çalıştır.<a class="ikinci" href="#/egitim/salGuideCode">Claude Code rehberi</a>',{dk:25}),
 F('Çalıştığı an','Terminalde komut ve sonucu birlikte görünsün.',{adet:1,dk:3}),
 T('Sınırlarını dene','Aynı aracı üç kötü girdiyle çalıştır.',[S('Boş liste verince ne oldu?',['0 döndü','Hata verdi','Dondu']),S('Hata verdiyse önce ne yaparsın?',['Kodu baştan yazdırırım','Hata mesajını okur, tek satırı düzeltirim'],1,'Mesaj çoğu zaman satır numarasını da söyler.')],{dk:7})]},
{id:'kulup-isi',ad:'Bir Kulübün İşini Kolaylaştır',tur:'Görev',c:3,sure:'2 gün',damga:2,renk:8,desen:7,ozet:'Bir kulübün elle yaptığı işi bul, küçük bir çözümle geri ver.',cikti:'Kullanılan bir çözüm',adimlar:[
 Y('İşi bul','Bir kulüp sorumlusuna “geçen hafta en sıkıcı işin neydi” diye sor.',{alan:[{q:'Hangi iş?',ipucu:'Yoklama kâğıtlarını tabloya geçirmek'},{q:'Haftada ne kadar sürüyor?',ipucu:'50 dakika'}],dk:30}),
 B('Çözümün','Tablo, form ya da küçük bir site. Kurulum istemeyen kazanır.',{dk:180}),
 F('Kullanılırken','Kulüpten biri kullanırken ekranı çek. Kişisel veri görünmesin.',{adet:1,dk:10}),
 I('Devret','Sen yokken de çalışmalı.',['Nasıl kullanılacağını üç cümleyle yazdım','Yetkiyi kulübe verdim','Bir hafta sonra bakmak için gün koydum'],{dk:20})]}
]
// Firma işi: küçük parçalara bölünmüş görev serisi, ödül havuzu ve tanışma.
const SERILER=[{id:'akro',firma:'Akro',ad:'Akro için 5 küçük iş',renk:4,desen:9,havuz:12000,son:18,
 ozet:'Bir termos markasının kampüs içeriği. Büyük iş beş parçaya bölündü; istediğin parçadan gir.',
 istek:'Akro, kampüste gerçekten kullanılan bir termosu göstermek istiyor. Stüdyo ışığı değil, sabah 08.30 dersi. Yapay zekâ kullanabilirsin; ürünün biçimini ve logosunu değiştiremezsin.',
 paylar:[['Seçilen beş kare',4000],['Seçilen iki video',5000],['Seçilen sözler',1500],['Birlikte çekim günü',1500]],
 kural:['Eser senin kalır. Akro kullanmak isterse ayrıca izin ister.','Parayı Akro, SAL üzerinden öder. Seçilenler sonuç günü yazılır.','Beğenilen kişiye tanışma daveti gelir. İletişim bilgin ancak sen kabul edersen paylaşılır.'],
 parcalar:['akro-1','akro-2','akro-3','akro-4','akro-5']}]
OZEL.push(
{id:'akro-1',seri:'akro',ad:'Markayı Tanı',tur:'Seri 1/5',c:-1,sure:'6 dk',damga:0,renk:4,desen:8,ozet:'Ne gösterebilirsin, neyi değiştiremezsin? Diğer parçaların kapısı.',cikti:'Kısa test',adimlar:[
 O('Üç şeyi bil','<ul><li>Ürün: 500 ml mat lacivert termos. Kapağı bardak olur.</li><li>Yer: Kampüs. Amfi, atölye, bahçe, durak.</li><li>Dil: Sakin. “Efsane”, “kaçırma” gibi sözler yok.</li></ul>',{dk:3}),
 T('Kısa kontrol','',[S('Termosun rengini yapay zekâyla yeşil yapabilir misin?',['Evet, dikkat çeker','Hayır, ürün olduğu gibi kalır'],1,'Arka planı değiştirebilirsin, ürünü değil.'),S('Arkada tanınan bir yüz var. Ne yaparsın?',['Kırparım ya da izin alırım','Kampüste sorun olmaz'],0,'Yüzü görünen herkes izin vermiş olmalı.'),S('Hangisi Akro’ya yakışır?',['08.30 dersi. Hâlâ sıcak.','Efsane termos indirimde!'],0,'Kısa, sakin, gerçek bir an.')],{dk:3})]},
{id:'akro-2',seri:'akro',ad:'Sabah Karesi',tur:'Seri 2/5',c:-1,sure:'40 dk',damga:1,renk:7,desen:4,foto:'uygulama/mekan/masa.jpg',ozet:'Termosu kampüste gerçek bir ana yerleştir. Tek ana görsel.',cikti:'Dikey tek kare',havuz:4000,adimlar:[
 I('Çekmeden önce','Kendi termosunla da çalışabilirsin; ürünü sonra yerleştirirsin.',['Işık pencereden ya da gökyüzünden geliyor','Masada üçten fazla eşya yok','Dikey kadraj'],{dk:10}),
 F('Ham karen','Üzerinde oynanmamış hali. Sürecini görmek istiyoruz.',{adet:1,dk:10}),
 F('Son karen','Yapay zekâ kullandıysan bir sonraki adımda söyle.',{adet:1,dk:15}),
 Y('Nasıl yaptın?','',{alan:[{q:'Kullandığın araçlar',ipucu:'Telefon ve ücretsiz bir düzenleyici'},{q:'Yapay zekâ neyi değiştirdi?',ipucu:'Yalnız arka plandaki tabelayı sildi.'}],dk:5})]},
{id:'akro-3',seri:'akro',ad:'On Beş Saniye',tur:'Seri 3/5',c:-1,sure:'90 dk',damga:1,renk:0,desen:3,ozet:'Dikey, sessizken de anlaşılan on beş saniye.',cikti:'15 saniyelik video',havuz:5000,adimlar:[
 Y('Üç plan yaz','Beşer saniye. İlk planda ürün yok, merak var.',{alan:[{q:'0–5 sn',ipucu:'Buğulu cam, dışarısı karanlık.'},{q:'5–10 sn',ipucu:'Kapak bardağa dönüyor.'},{q:'10–15 sn',ipucu:'Amfi doluyor, bir tek o içiyor.'}],dk:15}),
 B('Videon','Bağlantıyı koy, izinleri açık olsun.',{dk:70}),
 I('Sesi kapat, izle','',['Ses olmadan anlaşılıyor','Tanınan yüzlerden izin aldım','Müziğin kullanım hakkı var'],{dk:5})]},
{id:'akro-4',seri:'akro',ad:'Üç Cümle',tur:'Seri 4/5',c:-1,sure:'15 dk',damga:0,renk:6,desen:9,ozet:'Karenin altına gelecek söz. En çok altı kelime.',cikti:'Üç kısa söz',havuz:1500,adimlar:[
 Y('Üç dene','Yüksek sesle oku. Utandıranı sil.',{alan:[{q:'Birinci',ipucu:'Ders uzadı. Kahve soğumadı.'},{q:'İkinci'},{q:'Üçüncü'}],dk:12}),
 T('Kendi seçimin','',[S('Hangisini seçerdin?',['Birinci','İkinci','Üçüncü'])],{dk:1})]},
{id:'akro-5',seri:'akro',ad:'Çekim Günü',tur:'Seri 5/5',c:-1,sure:'3 saat',damga:2,renk:3,desen:5,foto:'uygulama/mekan/bahce.jpg',ozet:'MekanSAL bahçesinde birlikte çekim. Işık, kadraj, set düzeni: bir rol seç.',cikti:'Sette bir rol',havuz:1500,adimlar:[
 T('Rolünü seç','Üçünü de aynı anda arıyoruz.',[S('Sette ne yapmak istersin?',['Kamera','Işık','Set düzeni','Set arkası çekim'])],{dk:2}),
 I('Gelmeden önce','',['Üç saat kalabilirim','Telefonum ya da kameram şarjlı','Set arkasında görünmeyi kabul ediyorum ya da söyleyeceğim'],{dk:3}),
 F('Setten bir kare','Senin rolünden bakınca set nasıl görünüyordu?',{adet:1,dk:175})]})

// Etkinlikler: gün farkı, başlangıç, bitiş.
const ETKINLIKLER=[
 {c:0,ad:'Fikir Masası',foto:'uygulama/mekan/fikir.jpg',renk:0,desen:3,gun:1,s:'17:30',e:'18:30',yer:'Atölye',ekip:3,acik:10,dolu:['ipek','ege','sena','bora'],kisi:'deniz',ozet:'Bir fikirle ya da bir beceriyle gel. Masadan en az bir ekip ve bir ilk adım çıkacak.',plan:[[10,'Herkes tek cümleyle ne getirdiğini söyler'],[25,'Fikirler üç masaya bölünür'],[15,'Her masa yedi günlük denemesini yazar'],[10,'Eksik kişi aranır']],getir:'Bir cümle yeter. Sunum istemiyoruz.',is:'masadan-adima'},
 {c:1,ad:'Aynı çekirdek, iki sıcaklık',foto:'coffee.jpg',renk:1,desen:1,gun:2,s:'17:30',e:'18:30',yer:'Atölye',ekip:3,acik:5,dolu:['sena','ada','arda'],kisi:'ece',ozet:'Tek çekirdek, 86 ve 96 derece. Hangisi hangisi, bardağa bakmadan bulmaya çalışacağız.',plan:[[10,'Koklama ve ilk tahmin'],[20,'İki fincan, etiketsiz'],[15,'Ilıyınca ikinci tur'],[15,'Etiketler açılır, kendi reçeteni yazarsın']],getir:'Hiçbir şey. O gün parfüm sıkmasan iyi olur.',is:'yesil-cekirdek'},
 {c:2,ad:'Test Masası',foto:'games.jpg',renk:2,desen:2,gun:3,s:'18:00',e:'19:30',yer:'Atölye',ekip:3,acik:6,dolu:['mert','arda'],kisi:'can',ozet:'Son Sinyal’in yeni bölümünü ilk sen oyna. Can yanında oturur, hiç konuşmaz, durduğun yeri yazar.',plan:[[5,'Kurallar anlatılmaz'],[30,'Oynarsın'],[25,'Kâğıtta oynanan ikinci oyun: Son Nokta'],[30,'Kuralı değiştirip yeniden oynarız']],getir:'Kulaklığın varsa getir.',is:'nerede-takildin'},
 {c:3,ad:'Hata Masası',foto:'code.jpg',renk:3,desen:8,gun:4,s:'17:00',e:'19:00',yer:'Salon',ekip:4,acik:10,dolu:['bora','deniz','mert','ipek','ege'],kisi:'ada',ozet:'Üç gündür çözemediğin hatayı getir. Birlikte yeniden üretip birlikte bakalım.',plan:[[15,'Hatanı bir cümleyle anlat'],[60,'İkişerli çalışma'],[30,'Çözülenler tahtaya'],[15,'Çözülmeyenler gelecek haftaya']],getir:'Bilgisayarın ve çalışmayan kodun. Gerçek kişi verisi getirme.',is:'ilk-arac'},
 {c:-1,ad:'Açık Prova',foto:'uygulama/mekan/gece.jpg',renk:5,desen:0,gun:5,s:'19:30',e:'21:00',yer:'Amfi',ekip:4,acik:30,dolu:['mert','ece','sena','can','deniz','ada'],kisi:'mert',ozet:'Bitmemiş işler gecesi. Şarkı, stand-up, şiir, sunum; yarım getir, alkış garantili değil.',plan:[[10,'Sıra kâğıdı dolar'],[60,'Kişi başı beş dakika'],[20,'Her işe tek bir soru']],getir:'Beş dakikalık, bitmemiş bir şey. Yalnız izlemek de olur.'},
 {c:1,ad:'İlk Gelene Demleme',foto:'uygulama/mekan/bar.jpg',renk:7,desen:3,gun:7,s:'12:30',e:'13:15',yer:'Atölye',ekip:2,acik:6,dolu:['ege'],kisi:'sena',ozet:'Hiç demlememişler için. Kırk beş dakikada bir V60 yapıp içiyorsun.',plan:[[10,'Tart, öğüt'],[15,'Birlikte dök'],[20,'Tek başına dök, yanındakine ver']],getir:'Merakın.',is:'demleme-karti'},
 {c:0,ad:'Yedi Gün Sonra',renk:7,desen:7,gun:8,s:'17:30',e:'18:30',yer:'Atölye',ekip:3,acik:12,dolu:['ipek','can'],kisi:'ipek',ozet:'Geçen haftanın ekipleri denemelerini gösterir. Başaramayanlar da; onlardan daha çok öğreniyoruz.',plan:[[40,'Ekip başı beş dakika: ne denedik, ne oldu'],[20,'Devam, değiştir ya da bırak kararı']],getir:'Bir ekibe katılmak istiyorsan bugün gel.'},
 {c:2,ad:'Kendi Kuralını Forkla',renk:10,desen:4,gun:9,s:'18:00',e:'19:30',yer:'Atölye',ekip:2,acik:8,dolu:['arda','bora','ada'],kisi:'arda',ozet:'Son Nokta’yı al, bir kuralını değiştir, masada oynat. En çok oynanan hali duvara asılır.',plan:[[15,'Orijinali oyna'],[30,'Forkunu kur'],[45,'Masalar arası oyna']],getir:'Kâğıt kalem bizden.',oyun:'son-nokta'},
 {c:3,ad:'Kulüpler için Küçük Araçlar',renk:8,desen:8,gun:11,s:'16:00',e:'18:00',yer:'Salon',ekip:4,acik:12,dolu:['bora'],kisi:'bora',ozet:'Üç kulüp en sıkıcı işini anlatacak. Akşama en az biri artık elle yapılmayacak.',plan:[[20,'Üç kulüp, üç iş'],[80,'Ekipler kurar'],[20,'Kulübe devir']],getir:'Bilgisayar.',is:'kulup-isi'},
 {c:-1,ad:'Akro Çekim Günü',foto:'uygulama/mekan/bahce.jpg',renk:4,desen:9,gun:12,s:'13:00',e:'16:00',yer:'Salon',ekip:4,acik:8,dolu:['ipek','mert'],kisi:'ipek',ozet:'Görev serisinin son parçası. Bahçede birlikte çekiyoruz; kamera, ışık ve set düzeni aranıyor.',plan:[[30,'Roller ve ışık'],[120,'Üç sahne'],[30,'Birlikte seçim']],getir:'Telefonun yeter.',seri:'akro'},
 {c:5,diger:'Radyo ekibi',ad:'Pilot bölüm provası',renk:5,desen:5,gun:2,s:'11:00',e:'12:00',yer:'Atölye',ekip:5,acik:0,dolu:[],kisi:'mert',ozet:'On iki dakikalık pilot kaydı.',plan:[]},
 {c:0,ad:'Fikir Masası',foto:'uygulama/mekan/fikir.jpg',renk:0,desen:3,gun:-6,s:'17:30',e:'18:30',yer:'Atölye',ekip:3,acik:10,dolu:['ipek','ege','sena','can','bora','ada'],geldi:['ipek','ege','sena','can','bora'],kisi:'deniz',ozet:'Üç fikir masaya kondu, iki ekip çıktı.',plan:[],sonuc:'Boş Masa ve Artan Parça bu masadan çıktı.'},
 {c:1,ad:'Kör Tadım',foto:'coffee.jpg',renk:1,desen:1,gun:-4,s:'17:30',e:'18:30',yer:'Atölye',ekip:3,acik:6,dolu:['sena','arda','deniz','mert'],geldi:['sena','arda','deniz','mert'],kisi:'ece',ozet:'Dört kişi, üç kavrum.',plan:[],sonuc:'Dört kişiden üçü koyu kavrumu “daha taze” sandı.'},
 {c:2,ad:'Test Masası',foto:'games.jpg',renk:2,desen:2,gun:-3,s:'18:00',e:'19:00',yer:'Atölye',ekip:3,acik:5,dolu:['mert','arda','bora'],geldi:['mert','arda','bora'],kisi:'can',ozet:'İkinci oda test edildi.',plan:[],sonuc:'Üç oyuncu da telefon kulübesinin arkasına bakmadı. Işık eklendi.'}
]
const YERLER={Atölye:16,Salon:32,Amfi:60}
const YERFOTO={Atölye:'atelier.jpg',Salon:'uygulama/mekan/masa.jpg',Amfi:'uygulama/mekan/agac.jpg'}

const BULTEN=[
 {id:'b1',c:0,tur:'Haber',ad:'Bir masadan iki ekip çıktı',gun:-6,yazan:'deniz',foto:'uygulama/mekan/fikir.jpg',renk:0,desen:3,ozet:'Pazartesi masasına üç fikir geldi. Biri aynı akşam bırakıldı, ikisi yola çıktı.',govde:['Saat 17.30’da masada altı kişi, üç fikir vardı. Kural basit: Önce sorun, sonra çözüm. Çözümü ilk söyleyen kahveleri getirir.','İlk fikir on dakikada elendi. Sahibi iki kişiye sorunca ikisinin de o sorunu yaşamadığını gördü ve rahatladı. “Üç ayımı kurtardınız” dedi, sonra Artan Parça’ya katıldı.',{h:'Kalan iki fikir'},'Boş Masa, kütüphanede yer aramanın yirmi dakikasını hedefliyor. İlk hafta sensör yok: İki kişi katları gezip sayıları elle yazacak.','Artan Parça, maketlerden kalan malzemeyi aynı gün başka birine ulaştırmak istiyor. İlk deneme tek stüdyoda, on malzemeyle.',{alinti:'Fikri öldürmek de masanın işi. İyi ölen fikir yer açıyor.',kim:'deniz'}],git:['/ekip/bosmasa','Boş Masa’ya bak']},
 {id:'b2',c:0,tur:'Rehber',ad:'Yedi günde ne denenir?',gun:-2,yazan:'ipek',renk:7,desen:7,ozet:'Kod yazmadan, para harcamadan kurabileceğin dört deneme.',govde:['İlk haftanın amacı ürün yapmak değil, en çok korktuğun varsayımı sınamak. Dört yol var.',{liste:['<b>Konuş.</b> Üç kişiye son yaşadığı anı sor.','<b>Kâğıttan yap.</b> Ekranları çiz, parmağıyla bastır, sen değiştir.','<b>Elle yap.</b> Uygulamanın yapacağını bir hafta sen yap.','<b>Kapı koy.</b> Tek sayfa hazırla, kaç kişi “ben de” diyor bak.']},'Hangisini seçersen seç, başlamadan bir sayı yaz. “Beğenirlerse” bir sayı değil. “On kişiden dördü ertesi gün de sorarsa” bir sayı.'],git:['/fikir','Kendi denemeni kur']},
 {id:'b3',c:0,tur:'Duyuru',ad:'Araştırmacı ve tasarımcı aranıyor',gun:-1,yazan:'deniz',renk:4,desen:5,ozet:'Dört açık ekipte altı boş rol var. İkisine birden başvurabilirsin.',govde:['Bir ekibe tek beceriyle girmek zorunda değilsin. Hem görüşme yapmayı hem ekran çizmeyi seviyorsan ikisini de işaretle, ilk hafta hangisine daha çok zaman ayıracağını ekiple konuş.'],git:['/ekipler','Açık rolleri gör']},
 {id:'b4',c:1,tur:'Haber',ad:'Dört kişiden üçü yanıldı',gun:-4,yazan:'ece',foto:'coffee.jpg',renk:1,desen:1,ozet:'Kör tadımda koyu kavrulan fincan “en taze” seçildi. Oysa üç hafta önce kavrulmuştu.',govde:['Üç fincan koyduk: dün kavrulan açık, geçen hafta kavrulan orta, üç hafta önce kavrulan koyu. Etiketler masanın altında.','Üç kişi koyu olana “taze” dedi. Sebebi koku: Koyu kavrum daha sert kokuyor, burnumuz sertliği tazelik sanıyor.',{h:'Evde dene'},{liste:['Aynı çekirdekten iki fincan yap, birini on dakika beklet.','Birine ver, hangisi sıcaklığını kaybetmiş diye değil hangisi daha tatlı diye sor.']},'Perşembe tek çekirdek ve iki sıcaklıkla devam ediyoruz.'],git:['/etkinlik/1','Perşembe masasına gel']},
 {id:'b5',c:1,tur:'Test',ad:'Kahven neden ekşi?',gun:-2,yazan:'sena',renk:7,desen:0,ozet:'Tek soruluk test. Yanlış bilenler Ece’den bir fincan isteyebilir.',soru:S('V60 yaptın, fincan ince ve ekşi geldi. İlk neyi değiştirirsin?',['Daha ince öğütürüm','Suyu soğuturum','Kahveyi azaltırım'],0,'Ekşilik çoğu zaman suyun kahveden yeterince alamadığını gösterir. İnce öğütüm teması artırır.'),govde:[],git:['/is/demleme-karti','Demleme kartı yaz']},
 {id:'b6',c:1,tur:'Duyuru',ad:'Yeni gelene demleme gösterecek iki kişi',gun:-1,yazan:'ece',renk:9,desen:3,ozet:'Eğitimi bitirdiysen haftaya cuma tezgâhın arkası senin.',govde:['Beş adımı bitiren herkes davetli. Kırk beş dakika, altı misafir, iki demleyici. Bilmediğin bir şey sorulursa “bilmiyorum, deneyelim” demek serbest.'],git:['/etkinlik/5','Etkinliği gör']},
 {id:'b7',c:2,tur:'Haber',ad:'Kimse kulübenin arkasına bakmadı',gun:-3,yazan:'can',foto:'uygulama/mekan/sinyal.webp',renk:2,desen:2,ozet:'Üç oyuncu, aynı kör nokta. Son Sinyal’in ikinci odasına bir ışık ekledik.',govde:['Test masasında tek kuralımız var: Tasarımcı konuşmaz. Zor kısım bu.','Üç oyuncu da telefon kulübesine geldi, ahizeyi kaldırdı ve bekledi. Kimse arkasına bakmadı. Biz orayı çok belli sanıyorduk.',{alinti:'Oyuncu yanlış yapmaz. Bizim ışığımız yanlış yerde.',kim:'can'},'Kulübenin arkasına titreyen bir ışık koyduk. Bu hafta aynı bölümü üç yeni kişi oynayacak.'],git:['/oyun/son-sinyal','Son Sinyal’i oyna']},
 {id:'b8',c:2,tur:'Haber',ad:'Ters Nokta masada orijinali geçti',gun:-1,yazan:'arda',renk:10,desen:8,ozet:'Arda tek kuralı ters çevirdi: Son noktayı silen kaybediyor. O akşam herkes onu oynadı.',govde:['Son Nokta’da son noktayı silen kazanır. Arda bunu tersine çevirince oyun uzadı, masadakiler birbirine tuzak kurmaya başladı.','Fork bu demek: Oyunun tamamını değil, bir kuralını değiştir. Kim başlattıysa adı altında kalır.'],git:['/oyun/ters-nokta','Ters Nokta’yı oyna']},
 {id:'b9',c:2,tur:'Duyuru',ad:'Oyun yapıyorsan masan hazır',gun:0,yazan:'can',renk:3,desen:4,ozet:'Ders projesi, jam oyunu, kâğıt prototip. Beş oyuncu bizden.',govde:['Oyununu bitirmeni beklemiyoruz. İlk dakikası oynanıyorsa yeter. Masada beş kişi oynar, sen izlersin, akşamına notları alırsın. İyi çalışanı SAL vitrinine birlikte koyarız.'],git:['/is/oyununu-getir','Oyununu getir']},
 {id:'b10',c:3,tur:'Haber',ad:'Elli dakikalık yoklama iki dakikaya indi',gun:-5,yazan:'ada',foto:'code.jpg',renk:3,desen:8,ozet:'Bir kulübün kâğıt listesini telefonla okuyan küçük araç. 34 satır.',govde:['Kulüp her hafta yoklama kâğıtlarını tek tek tabloya geçiriyordu. Elli dakika, haftada bir, bütün dönem.','Çözüm uygulama değil: Kâğıdın fotoğrafını okuyup satırları tabloya koyan tek dosya. El yazısı karışınca soru işareti bırakıyor, tahmin etmiyor.',{h:'Öğrendiğimiz'},'İlk sürüm her şeyi tahmin ediyordu ve üç kişiyi yanlış yazdı. Emin olmadığında susan araç daha işe yarar çıktı.'],git:['/is/kulup-isi','Bir kulübün işini kolaylaştır']},
 {id:'b11',c:3,tur:'Test',ad:'Hata mesajı ne diyor?',gun:-2,yazan:'bora',renk:8,desen:2,ozet:'undefined is not a function. Panik yok, tek soru.',soru:S('“liste.map is not a function” yazıyor. Büyük ihtimalle ne oldu?',['map yanlış yazılmış','liste sandığın şey bir liste değil','Tarayıcı eski'],1,'Önce console.log(liste) ile eline ne geldiğine bak. Çoğu zaman bir nesne ya da boş gelir.'),govde:[],git:['/etkinlik/3','Hata Masası’na getir']},
 {id:'b12',c:3,tur:'Rehber',ad:'Yardım istemeden önce üç satır',gun:0,yazan:'ada',renk:5,desen:9,ozet:'Hata Masası’nda cevap almanı on kat hızlandıran küçük alışkanlık.',govde:[{liste:['Ne yapmaya çalışıyordun?','Ne bekliyordun, ne oldu?','En küçük haliyle tekrar üretebiliyor musun?']},'Üçüncü satırı yazarken hatayı kendin bulma ihtimalin yüksek. Bulamazsan perşembe değil, bu hafta masadayız.'],git:['/etkinlik/3','Yerini ayır']}
]
const EKIPLER=[
 {id:'bosmasa',ad:'Boş Masa',renk:2,desen:2,kurucu:'deniz',uye:[['deniz','Ürün']],kim:'Vize haftasında çalışacak yer arayanlar',ne:'kütüphanede kat kat gezerken',engel:'yirmi dakikasını masa aramaya harcıyor',kanit:'7 görüşme',kanitNot:'Yedi kişiden beşi en az bir kez geri dönüp kantinde çalışmış.',yol:'Elle yap',deneme:'İki kat, günde dört kez elle sayılacak. Sonuç tek sayfada paylaşılacak.',olcu:'Beş öğrenci üç gün üst üste sayfaya bakarsa devam.',gun:3,
  isler:[['Sayım çizelgesini hazırla','deniz',1],['İki katı dört kez say','deniz',1],['Tek sayfalık ekranı çiz',null,0],['Beş öğrenciyle izle',null,0]],
  roller:[{ad:'Tasarım',is:'Tek bakışta okunan doluluk ekranını çiz.',saat:'Haftada 3 saat'},{ad:'Araştırma',is:'Beş öğrencinin yer ararken ne yaptığını izle.',saat:'Haftada 2 saat'}],
  gunluk:[[-3,'deniz','Masa kuruldu. Sensör fikrini rafa kaldırdık, önce elle.'],[-2,'deniz','İlk sayım: 3. kat 11.00’de dolu, 4. katta 14 boş yer vardı. Kimse bilmiyordu.'],[-1,'deniz','Sayfayı üç kişiye gösterdim. Üçü de “şu an mı bu?” diye sordu. Saat yazısını büyütmemiz lazım.']]},
 {id:'artan',ad:'Artan Parça',renk:3,desen:9,kurucu:'ipek',uye:[['ipek','Tasarım'],['ege','Araştırma']],kim:'Maket yapan mimarlık öğrencileri',ne:'teslimden sonra stüdyoyu toplarken',engel:'kullanılabilir malzemeyi çöpe atıyor',kanit:'Gözlem',kanitNot:'Bir teslim gününde stüdyodan iki koli sağlam karton çıktı.',yol:'Elle yap',deneme:'Tek stüdyoda on malzeme listelenecek, isteyenle aynı gün buluşturulacak.',olcu:'On malzemeden altısı el değiştirirse ikinci stüdyo.',gun:5,
  isler:[['On malzemeyi fotoğrafla','ipek',1],['Stüdyoya kutu koy','ege',1],['İstekleri eşleştir','ege',0],['Ekle ve ayır ekranı',null,0]],
  roller:[{ad:'Yazılım',is:'Malzeme ekleme ve ayırma için tek ekran kur.',saat:'Haftada 4 saat'}],
  gunluk:[[-5,'ipek','Kutuyu kapının yanına koyduk. Çöpün yanına koyunca çöp sanıyorlar.'],[-2,'ege','Dört parça gitti. En çok pleksi soruluyor.']]},
 {id:'rota',ad:'Sesli Rota',renk:0,desen:3,kurucu:'mert',uye:[['mert','Ses']],kim:'Kampüse ilk gelenler',ne:'metrodan bölümüne yürürken',engel:'nereye baktığını bilmeden geçip gidiyor',kanit:'Kendim yaşadım',kanitNot:'İlk hafta göleti fark etmedim. Üçüncü ay biri gösterdi.',yol:'Kâğıttan yap',deneme:'Üç duraklı rota, iki yeni gelenle birlikte yürünecek.',olcu:'İkisi de bir durakta kendiliğinden durursa devam.',gun:2,
  isler:[['Üç durağı seç','mert',1],['Gölet kaydı','mert',0],['Durak metinleri',null,0],['Rota kartı',null,0]],
  roller:[{ad:'İçerik',is:'Her durak için otuz saniyelik anlatı yaz.',saat:'Haftada 2 saat'},{ad:'Tasarım',is:'Yürürken okunabilen bir rota kartı çiz.',saat:'Haftada 2 saat'}],
  gunluk:[[-2,'mert','Göletin yanında trafik sesi baskın. Sabah 7’de yeniden kaydedeceğim.']]},
 {id:'sira',ad:'Sıra Kimde?',renk:1,desen:7,kurucu:'bora',uye:[['bora','Donanım']],kim:'Atölyede lazer kesici bekleyenler',ne:'teslim haftasında',engel:'ne kadar bekleyeceğini bilmediği için işini yarım bırakıyor',kanit:'5 görüşme',kanitNot:'Beş kişiden üçü sırasını kaybetmemek için öğle yemeğini atlamış.',yol:'Kapı koy',deneme:'Tek cihaza kâğıt sıra ve tahmini süre. Bir gün boyunca bekleme ölçülecek.',olcu:'Ortalama bekleme yarıya inerse ekranlısını yaparız.',gun:1,
  isler:[['Bekleme süresini ölç','bora',0],['Sıra kâğıdını as',null,0],['Katılma ekranı',null,0]],
  roller:[{ad:'Yazılım',is:'Sıraya katılma ekranını hazırla.',saat:'Haftada 3 saat'},{ad:'Araştırma',is:'Bir gün boyunca bekleyenleri izle, darboğazı bul.',saat:'Tek gün, 4 saat'}],
  gunluk:[[-1,'bora','Bugün kronometreyle başladım. İlk kişi 1 saat 10 dakika bekledi, işi 6 dakika sürdü.']]}
]
const VITRIN=[
 {id:'v-renk',ad:'Kampüsün Renk Kartelası',kim:'sena',is:'an-004',renk:6,desen:4,not:'Griden pembeye beş ton. Sabah betonuyla başlıyor, kapanan kepenkle bitiyor.',c:-1},
 {id:'v-ters',ad:'Ters Nokta',kim:'arda',oyun:'ters-nokta',renk:10,desen:8,not:'Tek kural tersine döndü, oyun uzadı.',c:2},
 {id:'v-kart',ad:'Tezgâhtaki Kart',kim:'ece',is:'demleme-karti',foto:'uygulama/mekan/bar.jpg',renk:7,desen:1,not:'Üç adım, üç ölçü. Makinenin yanında asılı duruyor.',c:1},
 {id:'v-yoklama',ad:'34 Satırda Yoklama',kim:'ada',is:'kulup-isi',renk:3,desen:8,not:'Elli dakikalık iş iki dakikaya indi. Emin olmadığında soru işareti bırakıyor.',c:3},
 {id:'v-bosmasa',ad:'Boş Masa · ilk sayım',kim:'deniz',ekip:'bosmasa',renk:2,desen:2,not:'Dördüncü katta 14 boş yer vardı, kimse bilmiyordu.',c:0},
 {id:'v-ses',ad:'Yağmurdan Sonra Merdiven Altı',kim:'mert',is:'an-005',renk:8,desen:3,not:'Otuz saniye. Dinleyen kapı sesinden buldu.',c:-1},
 {id:'v-parca',ad:'Kutunun Yeri',kim:'ipek',ekip:'artan',renk:9,desen:9,not:'Çöpün yanından kapının yanına taşınınca kutu çalışmaya başladı.',c:0},
 {id:'v-nokta',ad:'Kaybolunan Beş Nokta',kim:'ege',is:'an-024',foto:'uygulama/mekan/agac.jpg',renk:0,desen:5,not:'Beş yer, beş ok. İkisi zaten vardı ama ters duruyordu.',c:-1},
 {id:'v-kavurma',ad:'08.35, ilk çıtırtı',kim:'bora',is:'yesil-cekirdek',renk:1,desen:6,not:'Kavurma defterinden bir sayfa.',c:1},
 {id:'v-sinyal',ad:'Kulübenin Arkasındaki Işık',kim:'can',oyun:'son-sinyal',foto:'uygulama/mekan/sinyal.webp',renk:5,desen:0,not:'Üç kişi görmeyince eklenen tek ışık.',c:2},
 {id:'v-afis',ad:'Üçüncü Taslak',kim:'ipek',is:'an-018',renk:4,desen:7,not:'İlk ikisi güzeldi. Üçüncüsü okunuyordu.',c:-1},
 {id:'v-rota',ad:'Tek Dosyalık Rota',kim:'ada',is:'ilk-arac',renk:11,desen:1,not:'Mert’in üç durağı, telefonda sırayla çalıyor.',c:3}
]
// Oyunlar: kurallar veri olduğu için forklanabilir.
const OYUNLAR=[
 {id:'son-sinyal',ad:'Son Sinyal',tur:'dis',kim:'can',foto:'uygulama/mekan/sinyal.webp',renk:5,desen:0,kisi:'1 kişi',sure:'5–8 dk',ozet:'Ormanda çalan bir telefon kulübesi. Açarsan bir daha susmuyor.',masada:['Bir kişi operatör olur, sırtını döner.','Diğeri sesini duyurmadan üç kez vurur; aralıkları kendisi seçer.','Operatör aralıkları tekrar ederse sinyal kurtulur. Her turda bir vuruş eklenir.'],oynanma:41},
 {id:'son-nokta',ad:'Son Nokta',tur:'nokta',kim:'can',renk:2,desen:8,kisi:'2 kişi',sure:'3 dk',ozet:'Sırayla bir ya da iki nokta sil. Son noktayı silen kazanır.',kural:{n:15,en:2,kazan:'silen'},masada:['Kâğıda 15 nokta koy.','Sırayla bir ya da iki noktanın üstünü çiz.','Son noktayı çizen kazanır.'],oynanma:28},
 {id:'ters-nokta',ad:'Ters Nokta',tur:'nokta',kim:'arda',kok:'son-nokta',renk:10,desen:8,kisi:'2 kişi',sure:'4 dk',ozet:'Aynı noktalar, tersi: Son noktayı silen kaybeder.',kural:{n:16,en:3,kazan:'kalan'},masada:['Kâğıda 16 nokta koy.','Sırayla en çok üç noktanın üstünü çiz.','Son noktayı çizmek zorunda kalan kaybeder.'],oynanma:36},
 {id:'mekan-bingo',ad:'Mekân Bingosu',tur:'bingo',kim:'mert',renk:7,desen:2,kisi:'2–8 kişi',sure:'1 kahve',ozet:'Kahven bitmeden bir sırayı tamamla. Telefona değil etrafa bakıyorsun.',kural:{kare:['Biri kahkaha attı','Kırmızı bir çorap','İki kişi aynı anda kalktı','Masada unutulmuş kalem','Gölete bakan biri','Kitap okuyan biri','Birine adını sor','Bardağını geri götüren','Pencereye konan kuş']},masada:['Dokuz kareyi kâğıda çiz.','Gördüğünü işaretle; fotoğraf çekmek yok.','Bir sırayı bitiren “mekân” der.'],oynanma:19}
]
// Mektuplar açılır. 47, Kerem'in MekanSAL 47 davetinin kendi metnidir.
const MEKTUPLAR=[
 {id:'hosgeldin',muhur:'iz-01',ad:'Hoş geldin',kosul:()=>true,yazi:['Merhaba,','Buraya büyük ihtimalle kahve için geldin. İyi bir sebep.','Biz de öyle başladık. Sonra yandaki masada biri çözemediği bir şeyi anlattı, öteki “dur, ben onu biliyorum” dedi. SAL o cümlenin yeri.','Burada puan yarışı yok. Yaptığın şeyler iz bırakır, izler ağacında birikir. Ağacın kimseninkine benzemeyecek.','İlk izini bırakmak için büyük bir şey yapman gerekmiyor. Bir kare, bir cümle, bir masa.'],imza:'SAL',git:['/is/one-frame','İlk karene başla']},
 {id:'tohum',muhur:'iz-01',ad:'İlk izin',kosul:o=>o.iz.tohum,yazi:['İlk işini bitirdin.','Çoğu insan bir şeye başlamadan önce hazır olmayı bekler. Sen beklemedin.','Ağacında artık tek bir düğüm var. Etrafındaki küçük noktalar henüz seçmediğin yolların yeri. Acele yok; hepsi orada duruyor.'],imza:'SAL',git:['/profil','Ağacına bak']},
 {id:'sapak',muhur:'iz-02',ad:'Yol çatallandı',kosul:o=>o.iz.sapak,yazi:['Üç ayrı masada oturdun.','Kahvecilerin titizliğini, oyuncuların inadını, ötekilerin sorularını gördün. Bunları bir arada gören az kişi var.','Bir gün iki masa birbirini anlamadığında aklına gelen kişi sen olacaksın.'],imza:'SAL',git:['/ekipler','Seni arayan ekipler']},
 {id:'47',muhur:'iz-09',ad:'47',kosul:()=>damgaSayisi()>=9,sart:'Müdavim olunca açılır',altin:true,yazi:['Merhaba,','Bu bir etkinlik daveti değil. Bir tanıtım ya da sunum hiç değil.','MekanSAL’da, sınırlı sayıda kişiyle yapılacak bir pilot çalışma için sana yazıyorum. Bu buluşma; konuşmak, öğrenmek, izlemek amacıyla yapılmıyor.','Her katılımcı tek bir soruyla geliyor ve 47 dakikalık bir süreçten geçiyor. Bu sürecin sonunda bir şey eklenmesi değil, bir şeyin bırakılması hedefleniyor.','Eğer şu an hayatında “ilerlemeyen ama dönüştürmek istediğim bir şey var” diyorsan, bu davet seninle ilgili olabilir.'],imza:'Kerem Çalışkan',rituel:[['0–10','İlerlemeyen tek konuyu yaz. Hedef ya da şikâyet değil.'],['10–30','Aklına gelen her şeyi yaz. Düzeltme yok.'],['30–40','Oku. Tekrar eden ya da yük olan cümlelerin altını çiz.'],['40–45','Birini seç. Kopar ya da üzerini çiz.'],['45–47','Bu cümleyi bugün savunmayacaksın.']]},
 {id:'ocak',muhur:'iz-17',ad:'Masanın sahibi',kosul:o=>o.iz.ocak,yazi:['Bir masa açtın ve tanımadığın insanlar geldi.','Ev sahibi en çok konuşan değildir. Boş sandalyeyi ilk gören kişidir.','Bir dahakine kapıda biraz daha dur. İçeri girmeden önce tereddüt eden birini göreceksin.'],imza:'SAL',git:['/takvim','Yeni bir masa aç']},
 {id:'yanki',muhur:'iz-16',ad:'Kuralı değiştirdin',kosul:o=>o.iz.yanki,yazi:['Bir oyunu aldın ve tek bir yerini değiştirdin.','Sıfırdan başlamamak kopya değildir. Kimden aldığını sakladığında kopya olur. Senin oyununun altında onun adı duruyor; bir gün bir başkasınınkinin altında da seninki duracak.'],imza:'Spatial Games',git:['/spatial','Oyunlara dön']},
 {id:'kopru',muhur:'iz-15',ad:'Biri seninle tanışmak istiyor',kosul:o=>o.davet,sart:'Bir firma işini beğenince gelir',yazi:['Merhaba,','Kampüs karelerine baktık ve seninkinde durduk. Işık yüzünden değil; bardağın yanında unutulmuş kalemi sen kadrajda bırakmışsın, başkası silerdi.','Önümüzdeki işlerde birlikte çalışıp çalışamayacağımızı konuşmak isteriz. Yarım saat, MekanSAL’da, kahveler bizden.'],imza:'Akro (örnek firma)',git:['/seri/akro','Daveti yanıtla']}
]
const IZLER={
 tohum:['iz-01','Tohum','İlk işini bitirdiğinde.','Her şeyin başladığı tek düğüm. Etrafındaki noktalar, henüz seçmediğin yolların yeridir.',o=>[o.toplam,1]],
 sapak:['iz-02','Sapak','Üç ayrı toplulukta birer iş bitirdiğinde.','Yükselen bir yol, sonra çatal. Keşif; seçmeden önce gerçekten görmektir.',o=>[o.alan,3]],
 tezgah:['iz-03','Tezgâh','Beş iş ürettiğinde.','İki ipin birbirine geri dokunması. Zanaat, tekrarın incelmesidir.',o=>[o.uret,5]],
 damla:['iz-04','Damla','Başka birinin fikrine katıldığında.','Ağır bir damla ve ondan beslenen küçük bir düğüm. Bahçıvan büyümez; büyütür.',o=>[o.ekip,1]],
 dil:['iz-06','Dil','Yazarak anlattığın üç iş bittiğinde.','Bir dalga ve ondan sarkan tek düğüm: söylenen söz ve ardında bıraktığı iz.',o=>[o.yazi,3]],
 sarkac:['iz-07','Sarkaç','Yedi ayrı gün geldiğinde.','Tek bir yönden sarkan ağırlık. Henüz dönüş değil; ilk salınım.',o=>[o.gun,7]],
 halka:['iz-09','Halka','Dokuz damgayı tamamladığında.','Aidiyet, tamamlanmaktan değil; geri dönmekten doğar.',o=>[o.damga,9]],
 terazi:['iz-12','Terazi','Öğrenip, üretip, birlikte oturduğunda.','Denge, hiçbir şeyi ihmal etmemektir.',o=>[(o.ogren>0)+(o.uret>0)+(o.birlikte>0),3]],
 fener:['iz-13','Fener','Bir eğitimi baştan sona bitirdiğinde.','Fener gitmez; gidene yön verir.',o=>[o.ogren,1]],
 kopru:['iz-15','Köprü','Bir firmayla ya da ekiple bağ kurduğunda.','Köprü kendisi için değil, üstünden geçilsin diye vardır.',o=>[o.bagKurdu,1]],
 yanki:['iz-16','Yankı','Bir oyunu kendi kuralınla forkladığında.','Aynı form, küçülerek tekrar eder. Yankı, kaynağın kendisi olmadan da yol alır.',o=>[o.fork,1]],
 ocak:['iz-17','Ocak','Açtığın masaya biri geldiğinde.','Ev sahibi ateşi tutar, sahiplenmez.',o=>[o.evsahibi,1]],
 emanet:['iz-18','Emanet','Bir görev serisinin beş parçasını da bitirdiğinde.','Elinde tuttuğun şey sana değmez. Çünkü senin değildir.',o=>[o.seri,5]],
 kor:['iz-22','Kor','Geri dönen bir işi düzeltip bitirdiğinde.','Söndüğü sanılan şey, örtülüydü.',o=>[o.duzeltme,1]]
}
const DALLAR=[['Tohum','Ürettiklerin','iz-01'],['Sapak','Öğrendiklerin','iz-02'],['Sarkaç','Geri gelişlerin','iz-07'],['Kese','Emanet aldıkların','kese'],['Hilal','Birlikte oldukların','iz-08']]
