// Yolculuklar, kartlar, izlerin sözleri ve davet zarfları. Kaynak: "SAL MVP Prototipi" tasarım dosyası.
// Kulüp, hoca ve ödül adları tasarımda örnekti; burada gerçek topluluklara bağlandı ya da çıkarıldı.
const YOLCULUK=[
{id:'y-barista',ad:'Barista',c:1,sure:'7 adım',renk:7,desen:1,sifat:'Demleyen',grup:'Elinle',rota:'Espresso, latte, pour over, kavurma, tezgâh',ozet:'Bir kahveyi anlamak, onu yapan eli anlamakla başlıyor.',cikti:'Tezgâhta bir gün',adimlar:[
 Y('Espresso temelleri','Yoğun saat dışında tezgâha geç. Baristaya 9 barın ne işe yaradığını sor.',{alan:[{q:'9 bar ne yapıyor?',uzun:1,ipucu:'Suyu kahvenin içinden zorla geçiriyor. Az olunca ekşi, çok olunca acı.'}],dk:30}),
 F('Latte art denemesi','İlk beş fincan benzemeyecek. Beşincisini çek.',{adet:1,dk:40}),
 Y('Pour over demleme','Aynı çekirdek, iki su: 92 ve 82 derece. Aradaki farkı ancak kendi elinle görürsün.',{alan:[{q:'92 derece',ipucu:'Dolgun, biraz acı'},{q:'82 derece',ipucu:'Hafif, çay gibi'}],dk:45}),
 Y('Kavurma günü','Ece kavururken yanında dur, zamanı sen tut.',{alan:[{q:'Koku en çok hangi dakikada değişti?',ipucu:'Yedinci dakikada ekmekten karamele döndü.'}],dk:60}),
 I('Atölyeye asistanlık','Bir Kahve Kulübü masasında ev sahibine yardım et.',['Masayı önceden kurdum','Yeni gelen birine demlemeyi gösterdim','Masayı bulduğum gibi bıraktım'],{dk:75}),
 F('Bir gün tezgâhta','Tezgâhın arkasından salona bak ve o kareyi çek. Tanınan yüz varsa izin al.',{adet:1,dk:180}),
 Y('Kapanış','Yolun başındaki kendine bir cümle.',{alan:[{q:'Artık bir kahveye bakınca ne görüyorsun?',uzun:1}],dk:10})]},
{id:'y-regule',ad:'Sinir Sistemini Regüle Et',c:-1,sure:'21 gün',renk:3,desen:5,sifat:'Sakinleşen',grup:'Beden ve zihin',rota:'Gün ışığı, ekransız saat, nefes, soğuk su',ozet:'Sakinlik bir ruh hâli değil; tekrar edilen bir alışkanlık.',cikti:'Sana iyi gelen tek şey',dikkat:'Bu bir sağlık tavsiyesi değil. Kalp, tansiyon ya da solunumla ilgili bir durumun varsa nefes ve soğuk su adımlarını doktoruna sormadan yapma. Başın dönerse dur.',adimlar:[
 F('1. gün · Sabah ışığı','Kalkınca on dakika dışarıda dur. Gökyüzünü çek, güneşe bakma.',{adet:1,dk:10}),
 I('2. gün · Ekransız ilk saat','Telefonu yatak odasının dışında şarj et.',['İlk bir saat ekrana bakmadım'],{dk:60}),
 Y('3. gün · 4-7-8 nefes','Sırtın dik otur. 4 saniye al, 7 tut, 8 ver. Sekiz tur.',{alan:[{q:'Bitince ne değişti?',ipucu:'Omuzlarım indi, ellerim ısındı.'}],dk:12}),
 I('7. gün · Soğuk su','Duşun son otuz ile altmış saniyesi. Zorlama; ılık da olur.',['Denedim ya da bana göre olmadığına karar verdim'],{dk:5}),
 Y('14. gün · Ne kaldı?','İki hafta geçti. Hangisini kendiliğinden yapıyorsun?',{alan:[{q:'Kalan alışkanlık'},{q:'Bıraktığın',bos:1}],dk:10}),
 Y('21. gün · Kendi reçeten','Tek satır. Kötü bir günde açıp okuyacaksın.',{alan:[{q:'Bana iyi gelen',uzun:1,ipucu:'Sabah on dakika balkon. Telefon sonra.'}],dk:10})]},
{id:'y-devre',ad:'Arduino ile İlk Devre',c:3,sure:'5 adım',renk:8,desen:8,sifat:'Lehimleyen',grup:'Elinle',rota:'Lehim, LED, sensör, kendi cihazın',ozet:'Bir şeyi ilk defa kendi elinle kurmak, okumakla aynı şey değil.',cikti:'Çalışan küçük bir cihaz',malzeme:['Arduino ya da benzeri bir kart','Breadboard, LED, direnç','Bir sensör'],dikkat:'Lehim ucu yakar, dumanı solunmaz. Lehimi yalnız havalandırılan bir yerde ve bilen biriyle yap.',adimlar:[
 F('On nokta lehimle','İlk lehimin çirkin olacak. Önemli olan ikincisi. Kartın arkasını çek.',{adet:1,dk:90}),
 F('LED’i yak','Direnç ve breadboard. Yanmıyorsa önce yönünü çevir.',{adet:1,dk:40}),
 Y('Sensör oku','Sıcaklık ekrana düşsün.',{alan:[{q:'Odan kaç derece çıktı?',ipucu:'23,4'},{q:'Parmağını koyunca?',ipucu:'29,1'}],dk:60}),
 F('Kendi cihazını kur','Bir şeyi ölçsün ya da haber versin. Küçük olsun.',{adet:1,dk:180}),
 Y('Masada göster','Hata Masası’na getir, çalışırken birine göster.',{alan:[{q:'İlk soru ne oldu?',ipucu:'Pili ne kadar gidiyor?'}],dk:30})]},
{id:'y-kosu',ad:'İlk 5K',c:-1,sure:'8 hafta',renk:0,desen:3,sifat:'Koşan',grup:'Beden ve zihin',rota:'Haftada üç çıkış, sekiz haftada ilk 5K',ozet:'Koşmak nefes değil, sabır meselesi.',cikti:'Beş kilometre',dikkat:'Ağrı varsa dur ve dinlen. Uzun süredir spor yapmadıysan ya da bir rahatsızlığın varsa önce doktoruna danış.',adimlar:[
 F('1. hafta · 20 dakika','Stadyum turunda iki dakika koş, bir dakika yürü. Yedi kez. Süreni çek; haritada evin görünmesin.',{adet:1,dk:20}),
 F('2. hafta · 2 km durmadan','Tempo önemsiz. Durma yeter.',{adet:1,dk:20}),
 Y('4. hafta · 3 km','Bir gün yavaş, bir gün biraz hızlı.',{alan:[{q:'Hangi kilometrede bırakmak istedin?',ipucu:'İkincinin sonunda'}],dk:30}),
 I('6. hafta · Biriyle koş','Konuşabildiğin hız doğru hızdır.',['En az bir kişiyle çıktım','Yavaş olanı bekledik'],{dk:40}),
 F('8. hafta · 5K','Bitiş çizgisi istediğin yer. Bittiği andaki gökyüzünü çek.',{adet:1,dk:45})]},
{id:'y-sahne',ad:'Sahnede İlk 5 Dakika',c:-1,sure:'6 adım',renk:4,desen:5,sifat:'Sahneye çıkan',grup:'Sahne ve şehir',rota:'Kayıt al, üç kişiye anlat, provada konuş',ozet:'Sesinin titremesi hazır olmadığın anlamına gelmiyor.',cikti:'Sahnede beş dakika',adimlar:[
 Y('Telefona iki dakika','Seni değiştiren bir anı kesmeden anlat, sonra izle. Kayıt sende kalır, buraya yüklenmez.',{alan:[{q:'Kendinde ne fark ettin?',ipucu:'Her cümleye “şey” ile başlıyorum.'}],dk:15}),
 I('Üç kişiye anlat','Aynı hikâye. Her seferinde biraz kısalt.',['Birinci kişi','İkinci kişi','Üçüncü kişi'],{dk:40}),
 I('Açık Prova’da beş dakika','Bitmemiş olması normal, gece bunun için var.',['Sıra kâğıdına adımı yazdım','Beş dakikamı kullandım'],{dk:90}),
 Y('Soru al','Alkıştan sonra tek bir soru iste.',{alan:[{q:'Ne sordular?'},{q:'Şimdi olsa ne derdin?'}],dk:15}),
 I('İkinci kez çık','İlki cesaret, ikincisi iş.',['Aynı konuyla yeniden çıktım'],{dk:60}),
 Y('İki kaydı karşılaştır','İlk kaydını aç, son halini yanına koy.',{alan:[{q:'En çok ne değişti?',uzun:1}],dk:15})]},
{id:'y-analog',ad:'Analog Film',c:-1,sure:'6 adım',renk:5,desen:4,sifat:'Işık toplayan',grup:'Elinle',rota:'36 poz, karanlık oda, ilk baskı',ozet:'Otuz altı kare, seçmeyi öğretiyor.',cikti:'Kendi baskın',malzeme:['Filmli bir makine','400 ISO film'],adimlar:[
 F('36 pozu bitir','Bir hafta, günde beş kare. Yalnız ışığı gördüğün yerde bas. Biten filmi çek.',{adet:1,dk:120}),
 I('Banyo et','Bir karanlık odada ya da bilen birinin yanında. Bulamazsan bir laboratuvara ver, sonucu bekle.',['Filmim banyodan çıktı'],{dk:90}),
 F('İlk baskı','Negatiften kâğıda. Yanlış pozlanan da sayılır.',{adet:1,dk:60}),
 Y('Beş kare seç','Her biri için tek bir sebep.',{alan:[{q:'Beş kare, beş sebep',uzun:1,ipucu:'1: Işık tam merdivende duruyordu.'}],dk:30}),
 I('Birine göster','Ne gördüğünü söylemeden önce onun ne gördüğünü dinle.',['Baskıyı birine gösterdim'],{dk:15}),
 Y('Bir kareni hediye et','Arkasına tarih at.',{alan:[{q:'Hangi kare, neden ona?',ipucu:'Merdiven. Orada tanışmıştık.'}],dk:10})]},
{id:'y-satis',ad:'İlk Satışın',c:0,sure:'5 adım',renk:9,desen:7,sifat:'Tezgâh açan',grup:'Elinle',rota:'Üret, fiyat koy, sat',ozet:'Fiyat koymak, üretmenin en dürüst kısmı.',cikti:'Sattığın ilk şey',dikkat:'Kampüste tezgâh açmak izne bağlı. Yiyecek satma, önce yerini sor.',adimlar:[
 F('On adet üret','Fikir bedava; on adet üretmek değil. Yan yana diz ve çek.',{adet:1,dk:180}),
 Y('Fiyatını koy','Malzeme, zaman ve biraz cesaret.',{alan:[{q:'Tanesi kaça mal oldu?',ipucu:'32 TL'},{q:'Kaça satacaksın, neden?',ipucu:'70 TL. İki saatimi de saydım.'}],dk:30}),
 I('Tezgâh aç','Küçük bir masa yeter.',['Yer için izin aldım','Fiyat uzaktan okunuyor'],{dk:120}),
 Y('İlk satış','Alan kişiye neden aldığını sor.',{alan:[{q:'Ne dedi?',ipucu:'Rengini değil, kutusunu sevmiş.'}],dk:60}),
 Y('Hesabı kapat','Kazandığın ve öğrendiğin yan yana.',{alan:[{q:'Elinde ne kaldı?'},{q:'Bir daha yapsan neyi değiştirirsin?'}],dk:15})]},
{id:'y-poster',ad:'Poster Tasarımı',c:0,sure:'4 adım',damga:1,renk:6,desen:9,sifat:'Afiş yapan',grup:'Elinle',rota:'Brief, üç eskiz, baskı, beş nokta',ozet:'İyi afiş, uzaktan bağıran değil; yakından anlatan.',cikti:'Asılı bir A2',adimlar:[
 Y('Üç soru sor','Bir topluluk sorumlusuyla otur. Kötü afişin sebebi çoğu zaman kötü brief.',{alan:[{q:'Kime sesleniyor?'},{q:'Ne zaman?'},{q:'Görünce ne yapsın?'}],dk:45}),
 F('Üç eskiz','Üçü birbirinden farklı olsun. Kalemle, beşer dakikada.',{adet:1,dk:30}),
 F('A2 bas','Ekranda güzel duran kâğıtta kaybolabilir. Baskıyı iki metreden çek.',{adet:1,dk:90}),
 I('Beş noktaya as','Yalnız pano olan yerlere.',['Beşi de okunur yükseklikte','Asmak için izin aldım','Etkinlik bitince toplayacağım'],{dk:40})]},
{id:'y-sehir',ad:'Şehri Yürü',c:-1,sure:'5 rota',renk:10,desen:0,sifat:'Yürüyen',grup:'Sahne ve şehir',rota:'Kuzguncuk, Balat, Yeldeğirmeni, Hisar, Adalar',ozet:'Bir şehri ancak yürüyerek hatırlıyorsun.',cikti:'Beş rota, beş kare',adimlar:[
 F('Kuzguncuk','Vapurdan in, sahilden İcadiye Caddesi’ne, oradan Bostan’a. Bir yerde on dakika otur. Dönüşte tek kare.',{adet:1,dk:120}),
 F('Balat','Fırından ekmek al, yokuşu ekmekle çık.',{adet:1,dk:120}),
 Y('Yeldeğirmeni','Duvar resimlerini takip et.',{alan:[{q:'Hangi duvarın önünde durdun?'}],dk:90}),
 F('Rumelihisarı’ndan Emirgân’a','Boğaz solunda ya da sağında; karar senin.',{adet:1,dk:100}),
 Y('Adalar','Bir günde iki ada.',{alan:[{q:'İki ada arasındaki en büyük fark',ipucu:'Birinde herkes acele ediyordu.'}],dk:300})]},
{id:'y-maya',ad:'Ekşi Maya',c:1,sure:'5 adım',renk:1,desen:6,sifat:'Mayalayan',grup:'Elinle',rota:'Mayanı besle, somununu böl, birine ver',ozet:'Beslediğin şey sana beklemeyi öğretiyor.',cikti:'Paylaşılmış bir somun',malzeme:['Tam buğday unu','Kavanoz','Tartı'],adimlar:[
 F('Mayanı kur','50 g un, 50 g su. Beş gün boyunca aynı saatte yarısını at, yenisini ekle. Beşinci gün kavanozu çek.',{adet:1,dk:25}),
 F('İlk somun','Kesmeden önce bir saat bekle. Zor olan bu.',{adet:1,dk:240}),
 Y('Kıtır kabuk','Fırına bir kap sıcak su koy, buharla dene.',{alan:[{q:'Fark ettin mi?',ipucu:'Kabuk çıtırdadı, içi aynı.'}],dk:90}),
 I('Böl, birine ver','Yarısı onun.',['Somunu biriyle paylaştım'],{dk:10}),
 Y('Tarifini yaz','Seni hiç tanımayan biri yapabilsin.',{alan:[{q:'Tarifin',uzun:1}],dk:20})]},
{id:'y-48',ad:'48 Saatte Prototip',c:0,sure:'Hafta sonu',renk:2,desen:4,sifat:'Deneyen',grup:'Elinle',rota:'Fikir, kâğıt, ilk sürüm, demo',ozet:'Anlatamadığın fikri kuramazsın.',cikti:'Çalışan ilk sürüm',adimlar:[
 Y('Cuma 19.00 · Tek cümle','Kime, hangi sorunu çözüyor? On iki kelimeyi geçme, iki kişiye oku.',{alan:[{q:'Fikrin'},{q:'Nereyi anlamadılar?'}],dk:60}),
 F('Cumartesi · Kâğıt','Beş kişiye dokundur. Sen konuşma.',{adet:1,dk:240}),
 B('Pazar · Çalışan hali','Tek bir şeyi yapsın, onu iyi yapsın.',{dk:360}),
 I('Pazar 20.00 · Göster','MekanSAL’da bir masa yeter.',['Demoyu en az üç kişiye gösterdim','Bozulan yeri saklamadım'],{dk:45})]},
{id:'y-sessizlik',ad:'Sessizlik Pratiği',c:-1,sure:'10 gün',renk:11,desen:5,sifat:'Dinleyen',grup:'Beden ve zihin',rota:'Günde yirmi dakika, telefon başka odada',ozet:'Kendi sesini duymak için önce diğerlerini kısman gerekiyor.',cikti:'Bir sayfa not',adimlar:[
 Y('1. gün · 20 dakika otur','Sıkılmak, zihnin boşalmaya başladığı yer.',{alan:[{q:'Aklına gelen ilk üç şey',uzun:1}],dk:20}),
 I('3. gün · Telefon başka odada','İki saat.',['Telefonsuz iki saat geçirdim'],{dk:120}),
 Y('5. gün · Müziksiz yürü','Tek başına, kulaklıksız.',{alan:[{q:'Normalde duymadığın bir ses',ipucu:'Kendi ayakkabılarım'}],dk:40}),
 I('7. gün · Sessiz bir öğün','Ekran yok, sohbet yok.',['Bir öğünü yalnız yemeğe bakarak yedim'],{dk:25}),
 Y('10. gün · Ne değişti?','',{alan:[{q:'On gün önceki kendine ne derdin?',uzun:1}],dk:15})]},
{id:'y-usta',ad:'Bir Ustayı İzle',c:-1,sure:'6 adım',renk:1,desen:7,sifat:'Ustadan öğrenen',grup:'Sahne ve şehir',rota:'Marangoz, saatçi, ciltçi: bir gün yanında dur',ozet:'Zanaat anlatılmaz; yanında durulur.',cikti:'Kendi elinle yaptığın bir parça',adimlar:[
 Y('Ustanı seç','Üç atölye bul, ikisini gez.',{alan:[{q:'Kimi seçtin, neden?',ipucu:'Ciltçi. Konuşurken elini hiç durdurmadı.'}],dk:60}),
 I('Git, tanış','Müşteri gibi değil, meraklı biri gibi.',['Bir gün yanında durmak için izin aldım'],{dk:30}),
 Y('Bir gün yanında dur','Soru sormadan önce bir saat yalnız izle.',{alan:[{q:'Elinde en çok hangi alet durdu?'}],dk:300}),
 F('Bir işi sen yap','Ustanın gözetiminde, küçük bir parça.',{adet:1,dk:60}),
 Y('Tek bir soru sor','Cevabı onun kelimeleriyle yaz.',{alan:[{q:'Sorun'},{q:'Cevabı',uzun:1}],dk:15}),
 I('Birine öğret','Öğrendiğini anlatabiliyorsan senindir.',['Bir kişiye gösterdim'],{dk:30})]},
{id:'y-gece',ad:'Kulüp Gecesi Kur',c:-1,sure:'7 adım',damga:2,renk:0,desen:2,sifat:'Gece kuran',grup:'Sahne ve şehir',rota:'Fikir, mekân, afiş, yirmi kişi',ozet:'İnsanlar arkadaş olmak için değil, birlikte bir şey yapmak için geliyor.',cikti:'Yaşanmış bir gece',adimlar:[
 Y('Fikri ve tarihi belirle','Tek konu seç: film, plak, tartışma, atölye.',{alan:[{q:'Gecenin tek cümlesi'},{q:'İki olası tarih'}],dk:45}),
 I('Mekânı ayır','Takvimden yer iste.<a class="ikinci" href="#/takvim">Takvimi aç</a>',['Yer isteğimi gönderdim'],{dk:10}),
 F('Afişini yap','Poster yolculuğundaki üç soruyla başla.',{adet:1,dk:90}),
 I('Yirmi kişi çağır','On beşini tanıma.',['Kaydı açtım','Tanımadığım insanlara da söyledim'],{dk:60}),
 F('Geceyi yürüt','Bir kare yeter. Yüzler için izin al.',{adet:1,dk:180}),
 I('Topla','Mekânı bulduğun gibi bırak.',['Masalar yerinde','Çöp dışarıda','Son çıkan ben oldum'],{dk:30}),
 Y('Neyi tekrar yaparsın?','',{alan:[{q:'Bir dahakine aynı kalacak şey'},{q:'Değişecek şey'}],dk:10})]},
{id:'y-dil',ad:'Türkçe Duygu Analizi',tur:'Akademik',c:3,sure:'8 adım',renk:8,desen:7,sifat:'Araştıran',grup:'Akademik',rota:'Makale, veri, model, hata analizi',ozet:'Önce literatürü oku; sonra aynı soruyu kendi kodunla sor.',cikti:'Paylaşılan bir çalışma defteri',adimlar:[
 Y('Üç makale oku','BERTurk ve Türkçe duygu veri setleri üzerine.',{alan:[{q:'Üç başlık',uzun:1},{q:'Üçünün de atladığı ne?'}],dk:240}),
 Y('Tek sayfaya indir','Son satırı bir soru olsun.',{alan:[{q:'Sorun'}],dk:60}),
 B('500 cümle etiketle','Açık bir veri setinden. Kişisel mesaj kullanma.',{dk:300}),
 Y('Temel model','TF-IDF ve lojistik regresyon. Süslü değil, dürüst.',{alan:[{q:'F1 skoru',ipucu:'0,71'}],dk:120}),
 Y('BERTurk’ü ince ayarla','',{alan:[{q:'Yeni F1',ipucu:'0,84'},{q:'Fark sence neden?'}],dk:240}),
 Y('30 yanlışa bak','Hata, modelin sana ne anlatamadığıdır.',{alan:[{q:'En sık hata türü',ipucu:'İroni'}],dk:90}),
 B('Kodunu aç','Deponun bağlantısı. Başkası çalıştırabilsin.',{dk:60}),
 Y('Bir hocaya götür','Bölümünde bu konuda çalışan birine göster.',{alan:[{q:'Ne önerdi?'}],dk:45})]},
{id:'y-deprem',ad:'Deprem Verisi Görselleştirme',tur:'Akademik',c:3,sure:'7 adım',renk:0,desen:5,sifat:'Haritalayan',grup:'Akademik',rota:'Veriyi çek, temizle, haritada oynat',ozet:'Veri, bir haritaya oturmadan önce kimseye bir şey anlatmıyor.',cikti:'Zaman animasyonlu harita',dikkat:'Bu bir görselleştirme çalışması. Haritadan tahmin ya da uyarı çıkarma.',adimlar:[
 Y('İki makale ve veri sözlüğü','AFAD’ın açık kataloğundaki alanları öğren.',{alan:[{q:'Büyüklük ile şiddet arasındaki fark',uzun:1}],dk:120}),
 Y('On yıllık kaydı çek','',{alan:[{q:'Kaç kayıt geldi?'}],dk:60}),
 Y('Temizle','Eksik ve tekrar kayıtlar.',{alan:[{q:'Kaçını attın, hangi kuralla?'}],dk:90}),
 F('Dağılımı çiz','Büyüklük ve derinlik.',{adet:1,dk:60}),
 B('Haritayı oynat','Her saniye bir ay. Bağlantısını koy.',{dk:180}),
 I('On dakika sun','Hata Masası bunun için iyi bir yer.',['En az üç kişiye sundum'],{dk:30}),
 Y('Kapanış','',{alan:[{q:'Haritaya bakan ilk kişi ne sordu?'}],dk:10})]},
{id:'y-genom',ad:'Genom Dizisi Ayıklama',tur:'Akademik',c:3,sure:'7 adım',renk:3,desen:8,sifat:'Ayıklayan',grup:'Akademik',rota:'Protokol, FASTQ, filtre, hizalama',ozet:'Laboratuvarın sorusu ile senin kodun aynı masada buluşuyor.',cikti:'Çalışan bir filtre',adimlar:[
 Y('İki derleme makalesi','Dizileme nasıl yapılıyor?',{alan:[{q:'Kendi cümlenle anlat',uzun:1}],dk:180}),
 Y('Beş soru hazırla','Bir laboratuvar protokolü oku, anlamadığın yerleri işaretle.',{alan:[{q:'Beş sorun',uzun:1}],dk:60}),
 F('Kalite raporu çıkar','Herkese açık bir FASTQ örneği kullan. İnsan verisi indirme.',{adet:1,dk:90}),
 B('Filtreni yaz','Python yeter. Kodun bağlantısı.',{dk:180}),
 Y('Referansa hizala','',{alan:[{q:'Kapsam yüzdesi',ipucu:'%96'}],dk:120}),
 Y('Deftere işle','Yarın baktığında aynı sonuca ulaşabilmelisin.',{alan:[{q:'Kullandığın sürümler ve ayarlar',uzun:1}],dk:45}),
 Y('Bir laboratuvara sor','Sorularınla ve kodunla git.',{alan:[{q:'Ne öğrendin?'}],dk:45})]}
].map(y=>({tur:'Yolculuk',damga:0,yol:1,...y}))
OZEL.push(...YOLCULUK)

// Kartlar: gün içinde bir an karar verip yapılan, 5-25 dakikalık işler. Her kart bir söz, bir neden, birkaç hareket ve tek bir iz.
const KARTLAR=[
['Eşik',10,0,'Başlamak için hazır olman gerekmiyor.','Ertelediğin şey çoğu zaman işin kendisi değil, ilk dakikası. Kapıdan bir kez geçince iş kafandaki halinden çıkıp gerçek boyuna iner.',['Kaçtığın işi seç. Bir tane.','On dakika yalnız onu yap. Güzel olması gerekmiyor.','Süre dolunca bırakmakta serbestsin. Kararı o an ver.'],[['İş, kafandaki kadar büyük müydü?','Yarısı kadar. En zoru dosyayı açmakmış.']]],
['Ayna',8,3,'En son ne zaman fikrini değiştirdin?','Karşı tarafın en zayıf cümlesiyle tartışmak kolay. En güçlü halini kurabiliyorsan kendi düşünceni de ilk kez gerçekten görürsün.',['Emin olduğun bir konu seç.','Karşı tarafın en iyi üç gerekçesini yaz. Alay etmeden, onlar okusa “evet, tam bu” diyecek gibi.'],[['Hangisi seni biraz kıpırdattı?','Herkesin aynı imkânla başlamadığı.']]],
['Kök',5,6,'Buraya tek başına gelmedin.','Birinden öğrendiğin şey sende kalır, ama o kişi çoğu zaman bunu hiç bilmez. Beş dakikalık bir mesaj, onun yıllar önce yaptığı bir şeyi tamamlar.',['Sana bir şey öğretmiş birini düşün.','Ona tam olarak ne öğrettiğini yaz. “Her şey için” deme, o tek şeyi söyle.','Gönder. Cevap bekleme.'],[['Ona ne öğrettiğini söyledin?','Soru sormanın ayıp olmadığını.']]],
['Boşluk',10,2,'Boş bir dakikaya en son ne zaman dayandın?','Sırada, asansörde, yolda; her boşluğu bir ekran dolduruyor. Kendi düşüncelerin de en çok orada ortaya çıkıyordu.',['Telefonunu çantana koy.','Bir yere otur. Müzik yok, kitap yok, not yok.','On dakika kal. Sıkılmak bozulduğun anlamına gelmez, başladığın anlamına gelir.'],[['Sıkıntının ardından aklına ne geldi?','Aylardır aramadığım bir arkadaşım.']]],
['Köz',15,5,'Bir zamanlar saatlerce yaptığın bir şey vardı.','Çizmek, çalmak, yazmak, top sektirmek. Bırakmanın sebebi çoğu zaman sevmemek değil, iyi olmak zorunda hissetmekti.',['O şeyi bul. Malzemesi elinde ne kadarsa o kadar.','On beş dakika yap. Kimseye göstermeyeceksin.'],[['Elin neyi hatırladı?','Gölgeyi hep soldan atıyormuşum.']]],
['Yankı',10,6,'Dinlemek, sıranı beklemek değildir.','Çoğumuz karşımızdaki konuşurken cevabımızı hazırlıyoruz. Öğüt verilmeden dinlenmek, insanın bir haftada kaç kez başına gelir?',['Birine “Bu hafta seni en çok ne yordu?” diye sor.','Öğüt verme. Kendinden örnek verme. Yalnız soru sor.','Bitince “Anlattığın için sağ ol” de. O kadar.'],[['Söylemek isteyip tuttuğun cümle neydi? İsim yazma.','“Bende de aynısı oldu.”']]],
['Yük',7,4,'Taşıdıklarının hepsini sen mi seçtin?','Bir kez “olur” dediğin için hâlâ sırtında duran işler var. Bırakmak vefasızlık değil; geç kalmadan haber vermek karşındakine de iyilik.',['Üstündeki bütün sözleri alt alta yaz.','Bugün seçsen seçmeyeceğin birini işaretle.','İlgili kişiye açık ve kibar tek bir mesaj at.'],[['Neyi bıraktın?','Üçüncü kulübün afiş işini.'],['Yerine ne geldi?','Salı akşamım.']]],
['Onarım',20,1,'Bozulan her şey çöpe gitmez.','Yenisini almak bir dakika sürer ve hiçbir şey öğretmez. Onardığın eşya ise bir daha gözüne sıradan görünmez.',['Uzun süredir bozuk duran küçük bir şey bul: düğme, vida, kopan sap, gevşek kapak.','Nasıl yapıldığına bak, sonra onar.','Elektrikli bir şeyse fişe dokunma, bilen birine götür.'],[['Neyi onardın, neresinden bozulmuştu?','Çantanın fermuarı. Tek diş eğilmiş.']]],
['Pusula',15,7,'Her gün aynı yoldan geçtiğini fark ettin mi?','Alıştığın yolda beyin görmeyi bırakır, yalnız varmaya bakar. Yönünü bir sokak değiştirmek, aynı günü başka bir güne çevirebilir.',['Şimdi gideceğin yere hiç kullanmadığın yoldan git.','Yolda bir kez dur. Yukarı bak.'],[['Yıllardır orada olup ilk kez gördüğün şey neydi?','Çatının altındaki güneş saati.']]],
['Tohum',10,3,'Bunu diken sen, gölgesinde oturan başkası olacak.','Bildiğin küçük bir şey, senden sonra gelen biri için bir haftalık derdi bitirebilir. Kimin yaptığını bilmesi gerekmiyor.',['Senden sonra aynı yerden geçecek birini düşün: aynı ders, aynı yurt odası, aynı kulüp.','İlk gün bilmek isteyeceğin tek şeyi yaz.','Bulacağı yere bırak: kitabın arasına, panoya, gruba.'],[['Ne yazdın?','“Üçüncü haftayı kaçırma, gerisi onun üstüne kurulu.”']]],
['Zaman',10,0,'Bir yıl sonra bugünden ne hatırlayacaksın?','Büyük günler kendini hatırlatır. Sıradan bir gün ise yazılmazsa hiç yaşanmamış gibi olur.',['Bugünü dört cümleyle yaz: Ne gördün, kiminle konuştun, neye kızdın, neyi merak ediyorsun?','Takviminde bir yıl sonrasına koy.'],[['Bir yıl sonraki kendine tek soru','Hâlâ o şehirde yaşamak istiyor musun?']]],
['Köprü',6,4,'Tanıdığın iki kişi birbirini tanısa iyi olurdu.','Bir ekip, bir dostluk, bir iş; çoğu üçüncü bir kişinin tek cümlesiyle başlıyor. O cümleyi kurabilecek tek kişi sensin.',['Aynı şeyi merak eden ama tanışmayan iki kişi bul.','İkisine de sor. İzin verirlerse devam et.','Tek mesajla tanıştır: kim oldukları ve neden aklına geldikleri. Sonra aradan çekil.'],[['Neden bu ikisi? İsim yazma.','Biri ses kaydediyor, öteki kuş seslerini ayırt ediyor.']]],
['Sofra',25,8,'Tek başına yiyen biri, belki de yalnız kalmak istemiyordur.','Aynı masada yemek, tanışmanın en eski yolu. En zor kısmı da iki kelimelik soru.',['Öğününde tek başına oturan birine “Oturabilir miyim?” diye sor.','Hayır derse gülümse, başka masaya geç. Kart yine senin.','Evet derse bölümünü değil, bu hafta neye güldüğünü sor.'],[['Masadan ne öğrenip kalktın?','Mantıya sumak konuyormuş.']]],
['Gece',5,5,'Günü kapatmadan yarına geçiyorsun.','Bitmemiş bir gün yatağa seninle gelir. Beş dakikada kapısını kapatırsan yarına daha hafif başlarsın.',['Işığı kıs. Ekranda yalnız bu kart kalsın.','Bugünden bir anı sakla, bir şeyi de bırak.'],[['Sakladığın an','Yağmurda durakta gülüştüğümüz.'],['Bıraktığın şey','Sunumda unuttuğum cümle.']]]
].map(([ad,dk,renk,soz,neden,hareket,iz],i)=>({id:'k-'+(i+1),kart:i+1,ad,dk,renk,desen:0,soz,neden,hareket,ozet:soz,tur:'Kart',c:-1,damga:0,sure:dk+' dk',foto:`uygulama/kart/k${String(i+1).padStart(2,'0')}.webp`,cikti:'Destene bir kart',adimlar:[Y(ad,soz,{alan:iz.map(([q,ipucu])=>({q,ipucu,uzun:iz.length===1})),dk})]}))
const kartBul=n=>KARTLAR.find(k=>k.kart===+n)

// İlk 14 iz icerik.js içinde, yirmisi burada.
const yaptin=(o,...a)=>[a.some(id=>o.bitti.has(id))?1:0,1]
Object.assign(IZLER,{
 mektup:['iz-06','İyi Bir Gün','Bir mektubu açtığında.','Bazı günler bir cümleyle iyi olur.',o=>[o.mektup,1]],
 masa:['iz-08','İlk Masa','Bir etkinliğe katıldığında.','Kapıdan girmek işin yarısı. Öbür yarısı oturmak.',o=>[o.masa,1]],
 sohbet:['iz-08','Sohbet','Üç etkinliğe katıldığında.','İlham dediğin çoğu zaman yan masadan gelir.',o=>[o.masa,3]],
 yabanci:['iz-10','Yabancı','Tanımadığın biriyle bir iş bitirdiğinde.','Kampüste her gün yanından geçtiğin biri artık bir isim.',o=>yaptin(o,'unplanned-table','exchange','uc-kisi','open-investigation')],
 gozlem:['iz-11','Gözlem','Bir araştırmayı bitirdiğinde.','Bakmak kolay. Kaydetmek, gördüğünü ciddiye almaktır.',o=>yaptin(o,'open-investigation','an-007')],
 detay:['iz-14','Detay','Kampüste kimsenin bakmadığı bir şeyi bulduğunda.','Mekân değişmedi. Senin baktığın yer değişti.',o=>yaptin(o,'one-frame','ordinary-things','an-004','an-008')],
 yeni:['iz-05','Yeni Bir Şey','Üç farklı türde iş bitirdiğinde.','Kendini şaşırtmanın yolu, bir önceki halini biraz utandırmaktır.',o=>[o.tur,3]],
 zirve:['iz-20','Zirve','Bir yolculuğu sonuna kadar yürüdüğünde.','Düşmek yolun dışı değil, içi.',o=>[o.yolBitti,1]],
 orman:['iz-01','Orman','Şehri Yürü yolculuğunu bitirdiğinde.','Yavaşlayınca sokak da seni görür.',o=>yaptin(o,'y-sehir')],
 kendin:['iz-19','Kendin İçin','Perfect Week’i bitirdiğinde.','Yedi sabah, kimse istemeden.',o=>yaptin(o,'perfect-week')],
 enerji:['iz-21','Enerji','İlk 5K’nı koştuğunda.','Enerji harcandıkça gelen tek şey.',o=>yaptin(o,'y-kosu')],
 akis:['iz-06','Akış','Sessizlik ya da regülasyon yolculuğu bittiğinde.','Güvenmek, tutmayı bırakmakla başlar.',o=>yaptin(o,'y-sessizlik','y-regule')],
 arastir:['iz-13','Araştır','Akademik bir yolculuğu bitirdiğinde.','Çoğalan bilgi, paylaşılan bilgidir.',o=>yaptin(o,'y-dil','y-deprem','y-genom')],
 iyilik:['iz-04','Küçük İyilik','Yaptığın bir şeyi başkasına verdiğinde.','Küçük olanı hatırlanır.',o=>yaptin(o,'y-maya','kulup-isi','demleme-karti')],
 yuzler:['iz-17','Kalabalık','Bir kulüp gecesini yürüttüğünde.','Beş yüz, beş hikâye, tek gece.',o=>yaptin(o,'y-gece')],
 anlam:['iz-14','Anlam','İz Testi’ni çözdüğünde.','Gözlem, yorum, anlam. Sırayı bozma.',o=>[o.test,1]],
 deneyim:['iz-03','Deneyim','İlk kartını yaptığında.','Görev biter. Deneyim kalır.',o=>[o.kart,1]],
 an:['iz-07','An','Üç kart topladığında.','Günler birbirine benzemesin diye.',o=>[o.kart,3]],
 buyur:['iz-16','Paylaş','Vitrinine üç iş koyduğunda.','Paylaşınca azalmayan tek şey.',o=>[o.vitrin,3]],
 sende:['iz-09','Sen de','Kendi ekibini kurduğunda.','Bir gün biri senin izinden gelecek.',o=>[o.proje,1]]
})
// Her izin söylediği söz ve rengi (murekkep sırası).
const IZSOZ={tohum:['İz bırak, izin kalsın.',1],sapak:['Konfor alanından bir adım dışarı.',7],tezgah:['Üret, paylaş, iz bırak.',0],damla:['İnsanlar, fikirler, imkânlar bir arada.',8],dil:['Dinle, anla, yanıt ver.',2],sarkac:['Küçük adımlar, büyük yolculuklar.',3],halka:['Kahve bir ritüeldir.',7],terazi:['Fark et, bağlan, iz bırak.',9],fener:['Merak et, sor, öğren.',6],kopru:['Kapını aç, dünya değişsin.',4],yanki:['İzin başkasına yol olsun.',10],ocak:['İyi insanlar iyi yerlerde buluşur.',0],emanet:['Harekete geç.',11],kor:['Yorulmak normal, vazgeçmek değil.',5],
 mektup:['İyi bir günün izi.',7],masa:['Bir etkinliğe katıl.',3],sohbet:['Kahve, sohbet, ilham.',1],yabanci:['Bir yabancıyla sohbet et.',4],gozlem:['Gözlem yap, kaydet, anlam üret.',8],detay:['Mekânı keşfet, detayı fark et.',7],yeni:['Yeni bir şey dene, kendini şaşırt.',11],zirve:['Yüksel, düş, kalk, devam et.',0],orman:['Ormanın içine gir, kendini hatırla.',9],kendin:['Bugün kendin için ne yaptın?',6],enerji:['Enerjini yönet.',3],akis:['Akışta kal, güven, bırak.',8],arastir:['Araştır, paylaş, çoğalt.',4],iyilik:['Bugün küçük bir iyilik yap.',6],yuzler:['Beş yüz, tek gece.',5],anlam:['Gözlem, yorum, anlam.',1],deneyim:['Görev değil, deneyim.',3],an:['Anın değerini bil.',10],buyur:['Paylaşınca büyür.',2],sende:['Sen de bir izin kalsın.',7]}
for(const [k,s,iz,kart] of [
 ['deniz','Masa kuran · Soran · Dinleyen',['mektup','masa','sohbet','yabanci','yeni','deneyim'],[1,12]],
 ['ece','Demleyen · Kavuran · Tadan',['mektup','masa','sohbet','iyilik','detay','deneyim','an'],[3,8,13]],
 ['can','Oyun kuran · Kural bozan',['mektup','masa','yeni','buyur'],[5]],
 ['ada','Lehimleyen · Hata çözen · Öğreten',['mektup','masa','sohbet','arastir','iyilik','deneyim'],[8,10]],
 ['ipek','Karton kesen · Afiş yapan',['masa','detay','buyur','zirve'],[5]],
 ['ege','Yürüyen · Haritalayan',['mektup','orman','gozlem','masa'],[9]],
 ['bora','Söken · Lehimleyen',['masa','iyilik'],[]],
 ['sena','Gözleyen · Demleyen',['mektup','gozlem','detay','masa','akis'],[4]],
 ['mert','Dinleyen · Sahneye çıkan',['masa','akis','sohbet','yuzler'],[6]],
 ['arda','Kural yazan · Sayan',['anlam','masa'],[]]])Object.assign(KISILER[k],{sifat:s,iz:[...KISILER[k].iz,...iz],kart})

// Davet zarfları takvimdeki üç geceye bağlı; zarfı açan, etkinliğin sayfasına gider.
ETKINLIKLER.push(
 {c:-1,ad:'Gastrosinema',foto:'uygulama/sahne/sinema.webp',renk:7,desen:4,gun:10,s:'19:00',e:'22:00',yer:'Amfi',ekip:4,acik:24,dolu:['ece','sena','deniz'],kisi:'ece',ozet:'Filmde ne pişiyorsa perdeden önce tabakta. Kısa bir sofra, sonra film.',plan:[[45,'Ortak sofra: filmdeki yemek'],[110,'Film'],[25,'Tek soru: O tabakta ne vardı?']],getir:'Bir kaşık ve bir arkadaş. Alerjin varsa ev sahibine önceden söyle.'},
 {c:-1,ad:'Kuzey Kampüs Gece Koşusu',foto:'uygulama/sahne/kosu.webp',renk:4,desen:3,gun:6,s:'20:30',e:'22:00',yer:'Salon',ekip:3,acik:20,dolu:['ege','mert'],kisi:'ege',ozet:'Beş kilometre, tempo serbest. En yavaş koşan kimse grup onun hızında.',plan:[[15,'Isınma ve ışıkları takma'],[50,'Birlikte 5 km'],[25,'Vadi’de esneme, içeride sıcak bir şey']],getir:'Işığın ve yansıtıcı bir şey. Yürümek de olur.',is:'y-kosu'},
 {c:0,ad:'Serigrafi Atölyesi',foto:'uygulama/sahne/serigrafi.webp',renk:6,desen:9,gun:10,s:'15:00',e:'18:00',yer:'Atölye',ekip:3,acik:9,dolu:['ipek','can','arda'],kisi:'ipek',ozet:'Kendi tişörtünü kendin basıyorsun. Kalıp ve mürekkep masada, tişört senden.',plan:[[30,'Kalıbını seç, dene'],[110,'Bas'],[40,'Kurut, temizle']],getir:'Pamuklu bir tişört. Eski kıyafetle gel.',is:'y-poster'},
 {c:-1,ad:'Sessiz Üretim Saati',foto:'uygulama/sahne/sessiz.webp',renk:2,desen:5,gun:1,s:'20:00',e:'21:45',yer:'Salon',ekip:2,acik:18,dolu:['sena','arda','ipek'],kisi:'sena',ozet:'Doksan dakika kimse konuşmuyor. Başta herkes ne bitireceğini bir kâğıda yazar, sonunda yalnız o kâğıdı okur.',plan:[[5,'Kâğıda tek cümle: Bu akşam neyi bitiriyorum?'],[90,'Sessizlik. Telefonlar kutuda'],[10,'Kâğıtlar okunur, açıklama yok']],getir:'Yarım kalmış tek bir iş.',is:'y-sessizlik'},
 {c:3,ad:'İlk Devre Masası',foto:'uygulama/sahne/lehim.webp',renk:3,desen:8,gun:3,s:'15:00',e:'17:00',yer:'Salon',ekip:3,acik:6,dolu:['bora','ege'],kisi:'ada',ozet:'On nokta lehim, tek bir ışık. İlk lehimin çirkin olacak; masadan yanan bir LED’le kalkacaksın.',plan:[[15,'Havya nasıl tutulur, neresi yakar'],[45,'Boş kartta on nokta'],[45,'Kendi devren'],[15,'Işıkları kapat, hepsini yak']],getir:'Uzun saçını topla. Havyalar ve kartlar masada.',is:'y-devre'},
 {c:1,ad:'9 Bar',foto:'uygulama/sahne/espresso.webp',renk:7,desen:1,gun:4,s:'12:30',e:'13:10',yer:'Atölye',ekip:2,acik:6,dolu:['deniz','can'],kisi:'ece',ozet:'Aynı çekirdek, üç öğütme, üç fincan. Espressonun neden dokuz barla çekildiğini anlatmıyoruz; tadınca anlıyorsun.',plan:[[10,'Üç fincan, etiketsiz'],[15,'Hangisi hızlı aktı, tahmin et'],[15,'Kendi shot’ını çek']],getir:'Öğle arası yeter. Aç karnına gelme.',is:'y-barista'})
const DAVETLER=[
 {id:'d-sinema',e:'Gastrosinema',zarf:'krem',muhur:'iz-17',ad:'Sana bir davet',ust:'seni bekliyoruz',yazi:['SAL’ın sofrasına davetlisin.','Filmde ne pişiyorsa,\nperdeden önce tabakta.'],imza:'sal'},
 {id:'d-kosu',e:'Kuzey Kampüs Gece Koşusu',zarf:'mavi',muhur:'iz-07',ad:'Gece koşusu',ust:'gece koşuyoruz',yazi:['5 km, tempo serbest.','Işığını al gel. En yavaşın\nhızında koşuyoruz.'],imza:'sal'},
 {id:'d-serigrafi',e:'Serigrafi Atölyesi',zarf:'pembe',muhur:'iz-03',ad:'Atölye günü',ust:'elini kirlet',yazi:['Kendi tişörtünü bas.','Kalıp ve mürekkep bizden.\nEski kıyafetle gel.'],imza:'ipek'}]

// İz Testi: beş soru, tek göz. Puan yok; ilk üç yolculuğu önerir.
const IZTEST=[
 ['Yeni bir şeye başlarken kalabalık mı, iki kişi mi?',['Kalabalık','Çoğunlukla kalabalık','Fark etmez','Çoğunlukla iki kişi','İki kişi']],
 ['Elini kirletmek mi, ekranda kurgulamak mı?',['Elimle','Çoğu zaman elimle','İkisi de','Çoğu zaman ekranda','Ekranda']],
 ['Akşamını planlar mısın, akışına mı bırakırsın?',['Planlarım','Genelde planlı','Ortası','Genelde akışına','Akışına']],
 ['Sahnede mi rahatsın, mutfakta mı?',['Sahnede','Genelde sahnede','İkisi de','Genelde mutfakta','Mutfakta']],
 ['Bir işi tek başına mı öğrenirsin, ustayla mı?',['Tek başıma','Çoğunlukla tek','İkisi','Çoğunlukla ustayla','Ustayla']]]
const IZSONUC=[
 ['Sahne alan','Kalabalığın önünde ısınıyorsun. İlk izini orada bırak.',['y-sahne','y-gece','y-satis']],
 ['Demleyen','Küçük gruplarda, elinle üretirken en iyisin.',['y-barista','y-maya','y-poster']],
 ['Sessiz üreten','Tek başına ya da bir ustanın yanında derinleşiyorsun.',['y-devre','y-usta','y-analog']]]
const testSonuc=()=>{const v=db.test?.v;if(!v)return null;const n=v.reduce((a,b)=>a+b,0);return IZSONUC[n<=7?0:n<=13?1:2]}
