// SAL • MCP eğitim serisi. İlk kayıt giriş sayfasıdır.
const [mcpIntro,...mcpSteps] = [
  {
    "title": "Kendi MCP sunucunu kur",
    "body": [
      [
        "!",
        "“İki saatim var. Birinden bir şey öğrenmek istiyorum. SAL’da ne yapabilirim?”"
      ],
      [
        "*",
        "SAL    /    YEREL LABORATUVAR\nThe Exchange   •   120 dakika\nBir eş bul. Birer saat birbirinize öğretin. Son denemeyi yardım almadan yapın."
      ],
      [
        ".",
        "Bir asistan bu cevabı nasıl buldu? Süreyi nereden aldı? Gerçekten yer var mı? Senin adına kayıt yaptı mı? Bu eğitimde soruları tek tek cevaplayan küçük bir sistem kuracaksın."
      ],
      [
        "#",
        "Sonunda ne çalışacak?"
      ],
      [
        ".",
        "Kendi bilgisayarında çalışan bir MCP sunucusu, ona bağlanan bir istemci ve altı SAL görevini içeren örnek katalog. İki araçla arama ve planlama yapacak, bir bilgi kaynağını okuyacak, bir istem şablonu çağıracak ve üçüncü aracı kendin ekleyeceksin."
      ],
      [
        "#",
        "Başlangıç noktanı seç"
      ],
      [
        ".",
        "Yeni başlıyorsan ilk adımdan ilerle. JavaScript biliyorsan 5. adımda kurulumu yapıp 10. adıma geç. İşletme örnekleri için 18–20. adımları incele."
      ],
      [
        ">",
        "Örnek SAL sunucusu, herkese açık görev açıklamalarından uyarlanmış sabit veriyi okur. Üyelik, takvim, kontenjan ve gerçek kayıt sistemlerine bağlı değildir. Sonuçtaki taslak yalnızca yanıt içinde yaşar."
      ]
    ],
    "refs": [
      [
        "https://www.sal.network/",
        "SAL  /  Gerçek görev açıklamalarını katalogla karşılaştır"
      ],
      [
        "https://modelcontextprotocol.io/docs/learn/architecture",
        "MCP  /  Protokolün mimarisi"
      ]
    ],
    "check": "Yaklaşık 6–8 saat uygulama   /   Ek proje 2–4 saat   /   İlk kurulumda internet gerekir. Temel deneyde ücretli yapay zekâ hesabı veya API anahtarı gerekmez."
  },
  {
    "title": "Bir asistana ne öğretiyorsun?",
    "body": [
      [
        "!",
        "MCP, Model Context Protocol’ün kısaltmasıdır. Yapay zekâ uygulamalarının dış sistemlerin sunduğu verileri ve işlemleri ortak bir kuralla keşfedip kullanabilmesini sağlar."
      ],
      [
        "#",
        "Önce elle yaptığın işi düşün"
      ],
      [
        ".",
        "SAL’ı açıyor, görevleri inceliyor, süreleri karşılaştırıyor ve bir çalışma planı yazıyorsun. Bu işi bir asistana verdiğinde iki şeye ihtiyacı var. Hangi bilgiye başvuracağını bilmeli ve o bilgiyi almak için nasıl bir istek göndereceğini anlamalı."
      ],
      [
        ".",
        "Bir MCP sunucusu “sal_ara adlı bir aracım var, isteğe bağlı olarak tür ve dakika kabul ederim” diye kendini tanıtır. İstemci bu tanımı okuyabilir. Asistanın çalıştığı uygulama izin verdiğinde doğru parametrelerle çağrı yapılır. Sunucu filtreyi çalıştırıp sonucu döndürür."
      ],
      [
        "~",
        "Model · İsteği yorumlar\nMCP istemcisi · İsteği iletir\nMCP sunucusu · İşi yürütür"
      ],
      [
        "#",
        "Neden kullanılır?"
      ],
      [
        ".",
        "Aynı işletmenin kataloğunu birden fazla uyumlu asistana açmak istediğini düşün. Arama aracının sözleşmesini sunucuda tanımlarsın. Uyumlu istemciler aynı araç adını ve giriş alanlarını keşfedebilir. Her istemcinin desteklediği özellikleri ve izinlerini yine kontrol edersin."
      ],
      [
        "#",
        "Ne zaman daha basit bir yol yeter?"
      ],
      [
        ".",
        "Tek bir web sayfası sabit bir listeden etkinlik gösterecekse dosya okuyan birkaç satır kod yetebilir. Tek bir arka uç hizmeti başka bir hizmeti çağırıyorsa doğrudan API uygun olabilir. MCP, farklı yapay zekâ uygulamalarının aynı yetenekleri keşfetmesi gerektiğinde özellikle kullanışlıdır."
      ]
    ],
    "refs": [
      [
        "https://modelcontextprotocol.io/docs/learn/server-concepts",
        "MCP  /  Araç, kaynak ve istem türlerini tanı"
      ],
      [
        "https://modelcontextprotocol.io/specification/2026-07-28",
        "MCP  /  Eğitimde esas alınan 2026-07-28 protokol sürümü"
      ]
    ],
    "check": "“MCP kurmak” ile “bir model eğitmek” arasındaki farkı anlatabiliyorum. Bu örnekte veri data.json dosyasından geliyor."
  },
  {
    "title": "Bir cümlenin izini sür",
    "body": [
      [
        "!",
        "Kullanıcı “Yeni biriyle tanışmak istiyorum, 90 dakikam var” diyor. İyi bir yanıtın arkasındaki kararları sıraya koy."
      ],
      [
        "#",
        "01   /   Ev sahibi uygulama ve istemci"
      ],
      [
        ".",
        "Konuşmayı gösteren ve hangi sunucuların kullanılabileceğini yöneten programa host denir. Uygulama bir MCP istemcisi aracılığıyla sunucuyla iletişim kurar. İstemci araç tanımlarını alabilir. Hangi tanımların modele gösterileceğine uygulama karar verir."
      ],
      [
        "#",
        "02   /   Araç seçimi"
      ],
      [
        ".",
        "Model, görevleri aramanın uygun olabileceğini önerir. Ev sahibi uygulama çağrıyı izinleri doğrultusunda yürütür. Örnekte “tanışma” ifadesi katalogdaki tanisma koduna, süre ise 90 sayısına çevrilir."
      ],
      [
        "$",
        "{\"name\":\"sal_ara\",\"arguments\":{\"tur\":\"tanisma\",\"enFazlaDakika\":90}}"
      ],
      [
        "#",
        "03   /   İş mantığı"
      ],
      [
        ".",
        "Sunucu türü ve süreyi doğrular. Katalogdaki her kayda bakar. The Unplanned Table 90 dakika sürdüğü için eşitlik koşulunu geçer. 120 dakikalık The Exchange süreye uymaz. Sonuçta bir aday kalır."
      ],
      [
        "#",
        "04   /   Yanıtın sınırı"
      ],
      [
        ">",
        "“Katalogda The Unplanned Table var. 90 dakika sürüyor. Bir nesne getirip masada başka birinin nesnesini savunuyorsun. Bugünkü oturum ve boş yer bilgisi elimde yok.”"
      ],
      [
        ".",
        "Son cümleyi çıkarırsan kullanıcı bugün bu etkinliğin kesin açıldığını düşünebilir. Bilginin kaynağını, zamanını ve eksik alanını göstermeyi davranışın parçası yap."
      ]
    ],
    "refs": [
      [
        "https://modelcontextprotocol.io/docs/learn/architecture",
        "MCP  /  Host, client ve server ilişkisi"
      ],
      [
        "https://modelcontextprotocol.io/specification/2026-07-28/server/tools",
        "MCP  /  tools/list ve tools/call sözleşmesi"
      ]
    ],
    "check": "Hangi aşamada doğal dil, hangi aşamada JSON, hangi aşamada JavaScript çalıştığını işaretledim."
  },
  {
    "title": "Bir işletmenin MCP’si ne yapar?",
    "body": [
      [
        "!",
        "Bir bisiklet tamircisinde müşterinin “Fren bakımını bugün yaptırabilir miyim?” diye sorduğunu düşün. Cevap fiyat listesi, teknisyen takvimi ve parça durumuna bağlı olabilir."
      ],
      [
        "#",
        "İşletmenin yeteneklerini ayır"
      ],
      [
        ".",
        "servis_bul • Bakım türünü alır. Açıklamayı ve tahmini süreyi döndürür. Fiyat değişkense kesin fiyat yerine hangi inceleme gerektiğini belirtir."
      ],
      [
        ".",
        "uygun_saatler • Şube, servis kodu ve tarihi alır. Takvimde gerçekten görülen aralıkları döndürür. “Bugün” ifadesini şubenin saat dilimine göre çözer. Boş saat bulmak rezervasyon değildir."
      ],
      [
        ".",
        "randevu_taslagi • Seçilen hizmeti, şubeyi, saati ve koşulları kullanıcıya okunabilir bir özet olarak getirir. Müşteri yanlış şube seçmişse burada düzeltir."
      ],
      [
        ".",
        "randevu_olustur • Yalnızca yetkili bir sistemde, kullanıcı bilgileri doğrulandıktan ve belirli işlem onaylandıktan sonra kullanılabilir. Saat yeniden kontrol edilir. Aynı istek tekrarlanırsa ikinci randevu açılmamalı."
      ],
      [
        "#",
        "Arka tarafta neler var?"
      ],
      [
        "~",
        "Yapay zekâ uygulaması · İsteği anlar\nİşletmenin MCP’si · İzinli işlevleri sunar\nİşletme API’si · Takvimi doğrular"
      ],
      [
        ".",
        "Bu dört araç tasarım önerisidir. Bu pakette bisiklet servisine veya gerçek bir takvime bağlantı yok. Bir işletme ilk sürümde yalnızca herkese açık hizmet kataloğunu sunabilir."
      ],
      [
        "#",
        "Alıştırma"
      ],
      [
        ".",
        "Saat 15.00 sohbet sırasında doldu. Asistan ne söylemeli? “Randevun oluşturuldu” demeden önce işlem sonucunu bekle. Takvim çakışması geldiyse yeni uygun saatleri getir ve seçimi kullanıcıya bırak."
      ]
    ],
    "refs": [
      [
        "https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices",
        "MCP  /  Sunucu güvenliği ve uygulama sınırları"
      ]
    ],
    "check": "Bilgi okuma, taslak hazırlama ve dış dünyada değişiklik yapmayı üç ayrı yetki olarak tasarladım."
  },
  {
    "title": "SAL için hangi araçlar anlamlı?",
    "body": [
      [
        "!",
        "İlk marka dersinde SAL’ı öğrencilerin tanışabildiği, birbirinden öğrenebildiği ve birlikte üretebildiği bir ortam olarak ele aldık. Her niyet farklı bir bilgi gerektirir."
      ],
      [
        "#",
        "Pakette bugün çalışan bölüm"
      ],
      [
        ".",
        "sal_ara • Tanışma, beceri, üretim, yarışma, araştırma ve organizasyon örneklerini filtreler. sal_planla • Bir görev kimliğiyle hedefi birleştirip taslak döndürür. İki araç veri yazmaz. Kaynak metni örneğin kapsamını, istem şablonu hazırlık sorularını tarif eder."
      ],
      [
        "#",
        "Gerçek SAL bağlantısında araştırılacak dört alan"
      ],
      [
        ".",
        "Topluluklar • “Fotoğrafla ilgilenen kulüpleri bul.” Yetkili kulüp dizininden ad ve doğrulanmış iletişim bağlantısı getirilebilir. Kulüp listesinden özel üye bilgilerine geçiş yapılmaz."
      ],
      [
        ".",
        "MekanSAL • “Cuma akşamı hangi buluşmalar var?” Etkinlik takvimi, zaman dilimi ve yayın durumu gerekir. Katalogdaki “90 dakika” alanından tarih üretilemez."
      ],
      [
        ".",
        "Projeler • “Elektronik bilgimle hangi açık role katkı sunabilirim?” Onaylı proje ilanı, beklenen iş ve gerekli yetkinlik bulunmalıdır. Bir dersin tamamlanması tek başına yeterlilik kanıtı sayılmaz."
      ],
      [
        ".",
        "Portföy • “Benim tamamladığım işlerden kısa bir özet hazırla.” Kullanıcının kimliği doğrulanmalı, yalnızca izinli kendi kayıtları okunmalı ve başka birinin katkısı kullanıcıya yazılmamalı."
      ],
      [
        "#",
        "Customer Discovery bağlantısı"
      ],
      [
        ">",
        "“Bana bir eş bul.” Önce durumunu sor. Aklında biri varsa ve teklifini anlatamıyorsa bir takas taslağı yararlı olabilir. Kimseyi tanımıyorsa katalog araması kişiye eş sağlamaz. Rızaya dayalı ayrı bir hizmet gerekir."
      ]
    ],
    "refs": [
      [
        "https://www.sal.network/",
        "SAL  /  The Exchange, Make It Happen ve Open Investigation"
      ]
    ],
    "check": "Kullanıcı ihtiyacını, gerekli veri kaynağını ve izin sınırını yazdım. Önerilen özelliklerle çalışan örneği ayırdım."
  },
  {
    "title": "Projeyi çalıştır",
    "body": [
      [
        "!",
        "ZIP dosyasını aç. İçindeki sal-mcp klasörünü bir kod düzenleyicisinde aç. Terminalin de aynı klasörde olduğundan emin ol."
      ],
      [
        "#",
        "01   /   Node.js ve npm"
      ],
      [
        ".",
        "Node.js, JavaScript dosyalarını tarayıcı dışında çalıştırır. npm ise gerekli paketleri kurar. Terminalde satırları tek tek çalıştır. Komut bulunamazsa aşağıdaki resmî indirme sayfasından npm içeren güncel Node.js 24 LTS kurulumunu seç ve terminali yeniden aç."
      ],
      [
        "$",
        "node --version\nnpm --version"
      ],
      [
        ".",
        "Laboratuvar Node.js 24.24.0 ile sınandı. Aynı ana sürümün güncel yamalı sürümünü kullan. npm sürüm numarası ayrıca görünmeli."
      ],
      [
        "#",
        "02   /   Klasöre geç"
      ],
      [
        ".",
        "Mac’te Terminal’e cd ve bir boşluk yaz. Finder’dan sal-mcp klasörünü terminale sürükleyip Enter’a bas. Windows’ta klasörü aç, adres çubuğuna powershell yaz ve Enter’a bas. İki ortamda da şu komut true döndürmeli."
      ],
      [
        "$",
        "node -p \"require('node:fs').existsSync('package.json')\""
      ],
      [
        "#",
        "03   /   Kur, test et, çalıştır"
      ],
      [
        "$",
        "npm ci --ignore-scripts\nnpm test\nnpm run demo"
      ],
      [
        ".",
        "İlk komut kilit dosyasındaki bağımlılıkları proje klasörüne kurar. Testin sonunda 19 başarılı, 0 başarısız denetim bekle. Demo iki araç adını, kapsamı, The Exchange sonucunu, taslağı ve hazırlık istemini yazdırır."
      ],
      [
        ">",
        "Demo çağrıları kodla seçer. Konuşma modelinin araç seçimini bu aşamada test etmiyorsun. Sunucuya gerçekten bağlanan bir MCP istemcisi kullanıyorsun."
      ]
    ],
    "refs": [
      [
        "https://nodejs.org/en/download",
        "Node.js  /  Resmî kurulum paketleri"
      ],
      [
        "https://docs.npmjs.com/cli/v11/commands/npm-ci/",
        "npm  /  Kilit dosyasıyla temiz kurulum"
      ]
    ],
    "check": "Komutları doğru klasörde çalıştırdım. Çıktıda kayitYapildi: false gördüm."
  },
  {
    "title": "İlk fonksiyonunu yaz",
    "body": [
      [
        "!",
        "Yeni bir dosya aç, adını dakika.mjs koy. Aşağıdaki beş satırı yaz. .mjs uzantısı Node.js’e dosyanın JavaScript modülü olduğunu söyler."
      ],
      [
        "$",
        "function dakikayaCevir(saat) {\n  return saat * 60;\n}\nconst sonuc = dakikayaCevir(2);\nconsole.log(sonuc);"
      ],
      [
        "$",
        "node dakika.mjs"
      ],
      [
        ".",
        "function bir işi adlandırır. Parantezdeki saat giriş değeridir. return hesaplanmış değeri çağıran satıra verir. const sonuc bu değeri saklar. console.log terminalde 120 yazdırır."
      ],
      [
        "#",
        "Kodu değiştir ve sonucu önce tahmin et"
      ],
      [
        ".",
        "2 yerine 1.5 yaz. Çıktı 90 olur. Şimdi -1 dene. Matematik işlemi -60 verir ama süre sorgusu için bu sonuç anlamlı değildir. Programın hesap yapabilmesi verinin kabul edilebilir olduğunu göstermez."
      ],
      [
        "#",
        "Bir koşul ekle"
      ],
      [
        ".",
        "Fonksiyondaki return satırının hemen önüne aşağıdaki satırı yerleştir. Dosyayı kaydet. Negatif değerle yeniden çalıştır. Bu kez hesap yerine bir hata görmelisin."
      ],
      [
        "$",
        "if (!Number.isFinite(saat) || saat <= 0) throw new Error('Gecersiz sure');"
      ],
      [
        ".",
        "Number.isFinite bir değerin sonlu sayı olup olmadığını sorar. Ünlem cevabı tersine çevirir. İki dik çizgi “veya” anlamındadır. En az bir koşul doğruysa throw çalışır."
      ],
      [
        "#",
        "Sunucuya giden yol"
      ],
      [
        ".",
        "Bu fonksiyonun 1.5 saat kabul etmesi bir tasarım kararı. Birazdan yazacağın ilk MCP aracı yalnızca tam saat kabul edecek. İki farklı kuralın test sonuçlarını karşılaştır. SAL aracında yarım saatleri kaybetmemek için dakikayı seçiyoruz."
      ]
    ],
    "refs": [
      [
        "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions",
        "MDN  /  Fonksiyon, parametre ve dönüş değeri"
      ]
    ],
    "check": "Bir değeri değiştirdim, hatayı ürettim, geçerli girdiye geri dönüp çıktıyı yeniden aldım."
  },
  {
    "title": "JSON ile bir görevi tarif et",
    "body": [
      [
        "!",
        "data.json dosyasını aç. Dıştaki köşeli parantezler bir listeyi, süslü parantezler her görev için bir nesneyi gösteriyor."
      ],
      [
        "$",
        "[\n  {\"id\":\"masa\",\"tur\":\"tanisma\",\"dakika\":90},\n  {\"id\":\"kare\",\"tur\":\"yarisma\",\"dakika\":null,\"pencere\":\"24 saat\"}\n]"
      ],
      [
        ".",
        "Bu görünüm kısaltıldı. Asıl kayıtta ad ve gorev alanları da var. id programın kullandığı sabit kimlik. ad kullanıcının gördüğü başlık. İsim değişse bile kayıt kimliğinin aynı kalmasını isteyebilirsin."
      ],
      [
        "#",
        "Üç küçük fark"
      ],
      [
        ".",
        "90 bir sayıdır. “90” bir metindir. null ise burada aktif süreyi bilmediğimiz anlamına gelir. One Frame için 24 saatlik pencere var. Bir kişinin fotoğrafı çekmek için 24 saat çalışacağı sonucu çıkmaz."
      ],
      [
        ".",
        "JSON metninde anahtarlar ve metinler düz çift tırnakla yazılır. Son elemandan sonra virgül konmaz. Açıklama satırı ekleme. Türkçe yazı için dosyayı UTF-8 olarak kaydet."
      ],
      [
        "#",
        "Dosyayı programa taşı"
      ],
      [
        ".",
        "Yeni bir oku.mjs dosyasında bu kodu çalıştır. Paket içindeki logic.mjs aynı yöntemi kullanıyor. Kodun ilk elemanı seçmek için sıfır kullandığına dikkat et."
      ],
      [
        "$",
        "import {readFileSync} from 'node:fs';\nconst yol = new URL('./data.json', import.meta.url);\nconst liste = JSON.parse(readFileSync(yol, 'utf8'));\nconsole.log(liste.length, liste[0].id);"
      ],
      [
        "$",
        "node oku.mjs"
      ],
      [
        ".",
        "Beklenen çıktı 6 masa. JSON.parse metni JavaScript değerine, JSON.stringify ise değeri JSON metnine çevirir. Deneme için dosyanın kopyasında bir virgülü kaldır. Hatanın satırını bul ve geri koy."
      ]
    ],
    "refs": [
      [
        "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON",
        "MDN  /  JSON yapısını ve dönüşümleri öğren"
      ]
    ],
    "check": "Süre ile teslim penceresini ayırdım. Aynı verinin dosyada metin, kod içinde nesne olabildiğini gösterebiliyorum."
  },
  {
    "title": "Asistandan önce kuralı sına",
    "body": [
      [
        "!",
        "Bir etkinliği neden seçtiğini doğrudan kodla açıklayamıyorsan araya bir model eklemek sorunu bulmanı zorlaştırır. Önce temel.mjs çalışsın."
      ],
      [
        "$",
        "node temel.mjs 89\nnode temel.mjs 90\nnode temel.mjs 120"
      ],
      [
        ".",
        "İlkinde boş liste, ikincide masa, üçüncüde masa ve takas kayıtları görünür. Süresi bilinmeyen kayıtlar, süre sınırı uygulanırken dışarıda tutulur."
      ],
      [
        "#",
        "Filtreyi kendi dosyanda kur"
      ],
      [
        ".",
        "oku.mjs dosyasının sonuna aşağıdaki satırları ekle. filter, listedeki her x nesnesini koşuldan geçirir. true verenleri yeni bir listeye alır. map, bu kez her nesnenin yalnızca kimliğini çıkarır."
      ],
      [
        "$",
        "const limit = 120;\nconst uygun = liste.filter(x => x.dakika !== null && x.dakika <= limit);\nconsole.log(uygun.map(x => x.id));"
      ],
      [
        ".",
        "&& iki tarafın da doğru olmasını gerektirir. Önce null kontrolünü kaldırıp sonucu incele, sonra geri koy. JavaScript karşılaştırmada null değerini sayıya çevirebildiği için boş süreler yanlışlıkla uygun görünebilir."
      ],
      [
        "#",
        "İkinci koşulu ekle"
      ],
      [
        "$",
        "const beceri = uygun.filter(x => x.tur === 'beceri');\nconsole.log(beceri.map(x => x.id));"
      ],
      [
        ".",
        "Çıktıda yalnızca takas kalır. logic.mjs dosyasında search işlevini bul. Tür verilmezse tür kısıtı kalkar. Süre verilmezse pencereyle ifade edilen görevler de döner. İsteğe bağlı alanı hiç vermemek ile sıfır vermek farklıdır."
      ],
      [
        "#",
        "Hata denemesi"
      ],
      [
        "$",
        "node temel.mjs 0"
      ],
      [
        ".",
        "Bir hata görmen beklenir. Sonra 120 ile yeniden dene. Bu deneme herhangi bir MCP istemcisi başlatmıyor."
      ]
    ],
    "refs": [
      [
        "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
        "MDN  /  Array.filter nasıl çalışır?"
      ]
    ],
    "check": "89 ve 90 arasındaki farkı açıklayabildim. Boş listenin geçerli bir sonuç olduğunu gördüm."
  },
  {
    "title": "API, MCP ve bekleyen işlemler",
    "body": [
      [
        "!",
        "API bir yazılımın sunduğu işlevleri başka bir programın kullanabilmesini sağlar. Örneğin işletmenin sunucusuna bir görev kimliği gönderip o görevin bilgilerini alabilirsin."
      ],
      [
        "#",
        "İki farklı sözleşme"
      ],
      [
        ".",
        "İşletme API’si • Aşağıdaki HTTP yolu ders için tasarlanmış bir örnek. Gerçek SAL adresi değil. Bir web uygulaması hangi yolu, alanları ve izinleri kullanacağını önceden bilir."
      ],
      [
        "$",
        "GET /activities/takas\n200 OK\n{\"id\":\"takas\",\"dakika\":120}"
      ],
      [
        ".",
        "MCP • Bir istemci tools/list ile sunulan araçların adlarını, açıklamalarını ve kabul ettikleri alanları öğrenebilir. tools/call ile çağırdığı araç arka planda işletme API’sini kullanabilir. Bu laboratuvarda onun yerine yerel dosya kullanılır."
      ],
      [
        "#",
        "Beklemeyi öğren"
      ],
      [
        ".",
        "bekle.mjs adlı dosyayı aç. Aşağıdaki kod ağ kullanmadan bir işlemin tamamlanmasını beklemeyi gösterir. Promise gelecekte sonuçlanacak işlemi temsil eder. await tamamlanınca değeri verir."
      ],
      [
        "$",
        "import {readFile} from 'node:fs/promises';\ntry {\n  const ham = await readFile(new URL('./data.json', import.meta.url), 'utf8');\n  console.log(JSON.parse(ham).length);\n} catch (hata) {\n  console.error(hata.message);\n}"
      ],
      [
        "$",
        "node bekle.mjs"
      ],
      [
        ".",
        "Önce 6 gör. Sonra dosya adını kodda olmayan bir adla değiştir. Hata catch bölümüne düşer. Gerçek servis erişilemediğinde bunu “hiç görev yok” diye çevirmek kullanıcıyı yanlış yönlendirir."
      ]
    ],
    "refs": [
      [
        "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
        "MDN  /  HTTP isteği, yanıtı ve durum kodları"
      ],
      [
        "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
        "MDN  /  async fonksiyonları ve Promise"
      ]
    ],
    "check": "Yerel örneğin neden HTTP adresine ihtiyaç duymadığını ve başarısız istekle boş sonuç arasındaki farkı anlatabiliyorum."
  },
  {
    "title": "Bir fonksiyonu araca dönüştür",
    "body": [
      [
        "!",
        "Saat çevirme işini başka bir programın keşfedebileceği hâle getir. Paketteki ilk.mjs dosyasını aç. Yeni bir kopyaya aşağıdaki blokları sırayla yaz."
      ],
      [
        "#",
        "01   /   Üç yapı taşını içe aktar"
      ],
      [
        "$",
        "import {McpServer} from '@modelcontextprotocol/server';\nimport {StdioServerTransport} from '@modelcontextprotocol/server/stdio';\nimport {z} from 'zod';\nconst s = new McpServer({name:'ilk-sal',version:'1.0.0'});"
      ],
      [
        ".",
        "McpServer araçları kaydeder. StdioServerTransport aynı bilgisayarda çalışan iki program arasında veri taşır. Zod kabul edilen girdi biçimini tanımlar. Buradaki 1.0.0 senin sunucunun sürümü. SDK ve protokol sürümleri ayrı kavramlardır."
      ],
      [
        "#",
        "02   /   Girdiyi ve işlemi tanımla"
      ],
      [
        "$",
        "s.registerTool('sure_cevir', {\n  description: 'Tam saat sayisini dakikaya cevirir.',\n  inputSchema: z.strictObject({saat:z.number().int().min(1).max(24)})\n}, async ({saat}) => ({\n  content: [{type:'text', text:String(saat * 60)}]\n}));"
      ],
      [
        ".",
        "registerTool aracın adını, tanımını ve çalışacak fonksiyonu alır. {saat} nesneden saat alanını seçer. int tam sayı ister. min ve max sınır koyar. Yanıtın text alanı metin istediği için sayıyı String ile dönüştürdük."
      ],
      [
        "#",
        "03   /   Taşımayı başlat"
      ],
      [
        "$",
        "await s.connect(new StdioServerTransport());"
      ],
      [
        ".",
        "Kopyanın adını ilk-kopya.mjs yap. Aşağıdaki ilk komut sözdizimini kontrol eder. İkinci komut paketteki ilk.mjs sunucusunu istemciyle çağırır. Kopyanı da denemek için dene.mjs içindeki ./ilk.mjs yolunu geçici olarak ./ilk-kopya.mjs yap."
      ],
      [
        "$",
        "node --check ilk-kopya.mjs\nnode dene.mjs"
      ]
    ],
    "refs": [
      [
        "https://ts.sdk.modelcontextprotocol.io/v2/",
        "Resmî TypeScript SDK  /  JavaScript ile kullandığımız v2 paketleri"
      ]
    ],
    "check": "content içinde “120” döndü. Kendi kopyamı denedikten sonra dosya yolunu geri aldım."
  },
  {
    "title": "Bir aracın sınırlarını yaz",
    "body": [
      [
        "!",
        "Bir araç yalnızca doğru örnekte çalışıyorsa tamamlanmış sayılmaz. Süre yerine metin geldiğinde ne olacağını da belirle."
      ],
      [
        "#",
        "Aynı aracı dört kez çağır"
      ],
      [
        ".",
        "Aşağıdaki komutlar macOS Terminal ve Bash içindir. Windows’ta tırnak sorunu yaşarsan paketteki ornekler.mjs dosyasını node ornekler.mjs komutuyla çalıştır. Aynı denemelerin beklenen sonuçları README içinde."
      ],
      [
        "$",
        "node dene.mjs sure_cevir '{\"saat\":3}'\nnode dene.mjs sure_cevir '{\"saat\":1.5}'\nnode dene.mjs sure_cevir '{\"saat\":\"2\"}'\nnode dene.mjs sure_cevir '{\"saat\":2,\"ek\":1}'"
      ],
      [
        ".",
        "İlk sonuç 180 olur. Diğerleri sırasıyla ondalık sayı, sayı beklenen yerde metin ve bilinmeyen alan nedeniyle reddedilir. Komutun hata koduyla bitmesi burada beklenen davranıştır."
      ],
      [
        "#",
        "Sözleşmeyi oku"
      ],
      [
        ".",
        "Zod şeması SDK tarafından istemcinin okuyabileceği JSON Schema biçiminde tanıtılabilir. Aşağıdaki ifade sadeleştirilmiş karşılığıdır. type veri türünü, required zorunlu alanları, additionalProperties ek alanların kabul edilip edilmediğini tarif eder."
      ],
      [
        "$",
        "{\n  \"type\":\"object\",\n  \"properties\":{\"saat\":{\"type\":\"integer\",\"minimum\":1,\"maximum\":24}},\n  \"required\":[\"saat\"],\"additionalProperties\":false\n}"
      ],
      [
        "#",
        "Yeni bir kural tasarla"
      ],
      [
        ".",
        "Yarım saatleri kabul etmek istiyorsan ilk-kopya.mjs içinde int() kısıtını kaldırıp min(0.5) ve multipleOf(0.5) kullan. Açıklamayı da değiştir. 1.5 için 90, 1.25 için hata bekle. Kopyayı çağıran istemci yolunu kontrol et."
      ]
    ],
    "refs": [
      [
        "https://zod.dev/api",
        "Zod  /  Katı nesneler ve sayı doğrulama"
      ],
      [
        "https://json-schema.org/understanding-json-schema/reference/object",
        "JSON Schema  /  Zorunlu alanlar ve ek özellikler"
      ]
    ],
    "check": "Doğru örneğe ek olarak yanlış türü, sınırı ve fazladan alanı sınadım. Açıklama ile kod aynı kuralı taşıyor."
  },
  {
    "title": "SAL kataloğunu bir araca bağla",
    "body": [
      [
        "!",
        "server.mjs ve logic.mjs dosyalarını yan yana aç. Birinde dışarıya verdiğin sözleşme, diğerinde hangi satırların seçileceğine karar veren iş mantığı var."
      ],
      [
        "#",
        "Kataloğu keşfet"
      ],
      [
        "$",
        "node dene.mjs sal_ara '{}'\nnode dene.mjs sal_ara '{\"enFazlaDakika\":120}'\nnode dene.mjs sal_ara '{\"tur\":\"beceri\",\"enFazlaDakika\":120}'"
      ],
      [
        ".",
        "İlk çağrıda altı görev, ikincide iki, sonuncuda bir görev döner. Demo iki saatlik aramaya tür kısıtı da eklediği için yalnızca The Exchange’i gösterir. Modelin hangi filtreleri seçtiğini kontrol etmek önemlidir."
      ],
      [
        "#",
        "Kayıt kararını çöz"
      ],
      [
        "$",
        "tur: z.enum(types).optional(),\nenFazlaDakika: z.number().int().min(1).max(1440).optional()"
      ],
      [
        ".",
        "types, katalogdaki tur alanlarından oluşturulan benzersiz listedir. optional alanı göndermeyebileceğin anlamına gelir. Kullanıcı yarışma istiyorsa yarisma kodu gerekir. Parametreyi “Yarışma” olarak gönderirsen sözleşme reddeder."
      ],
      [
        "#",
        "İki çıktı neden var?"
      ],
      [
        ".",
        "content, metin tabanlı bir istemcinin okuyabileceği yanıtı taşır. structuredContent programın doğrudan kullanacağı nesnedir. Aynı sonucu iki kere bulmuş gibi sayma. demo.mjs ikinci biçimden ilk kimliği alır."
      ],
      [
        "#",
        "Kapsam sınırını dene"
      ],
      [
        "$",
        "node dene.mjs sal_ara '{\"tur\":\"yarisma\",\"enFazlaDakika\":120}'\nnode dene.mjs sal_ara '{\"tur\":\"yarisma\"}'"
      ],
      [
        ".",
        "İlk arama boş döner. İkincisi One Frame’i bulur. Süre açıklanmadığı için ilk sorgudan dışlandı. Bu, yarışmanın iki saat içinde yapılamayacağı anlamına da gelmez."
      ]
    ],
    "refs": [
      [
        "https://modelcontextprotocol.io/specification/2026-07-28/server/tools",
        "MCP  /  Araç tanımı, yapılandırılmış çıktı ve hata"
      ]
    ],
    "check": "Altı, iki ve tek sonuçlu aramaları çalıştırdım. Boş sonuç ile doğrulama hatasını ayırabiliyorum."
  },
  {
    "title": "İki aracı birbirine bağla",
    "body": [
      [
        "!",
        "“Bir grafik hazırlamayı öğrenmek istiyorum.” Arama bir görev bulabilir. Kişisel çalışma hedefi ayrı bilgidir. İki değeri sal_planla aracına birlikte ver."
      ],
      [
        "$",
        "node dene.mjs sal_planla '{\"id\":\"takas\",\"hedef\":\"Grafik cizmek\"}'"
      ],
      [
        "#",
        "Arka planda hangi kararlar alınıyor?"
      ],
      [
        ".",
        "1. Zod, kimlik biçimini ve hedef uzunluğunu kontrol eder. Hedef başındaki ve sonundaki boşluklar temizlendikten sonra 3–160 karakter arasında olmalıdır."
      ],
      [
        ".",
        "2. draft, katalogda aynı id değerini taşıyan ilk kaydı arar. Sonuç yoksa sunucu isError ile bir hata ve sal_ara kullanma önerisi döndürür."
      ],
      [
        ".",
        "3. Başarılıysa hedefi, görev açıklamasını ve süreyi tek bir taslakta birleştirir. Bu araç kişiye özel öneri çıkaran bir yapay zekâ içermez. Girdiğin hedefi olduğu gibi kullanır."
      ],
      [
        "#",
        "Bir önceki çağrıdaki değeri taşı"
      ],
      [
        "$",
        "const id = result.structuredContent.sonuclar[0]?.id;\nif (!id) return console.log('Eslesme yok');\nconst plan = await c.callTool({\n  name:'sal_planla', arguments:{id, hedef:'Grafik cizmek'}\n});"
      ],
      [
        ".",
        "Bu blok demo.mjs içindeki istemci fonksiyonuna aittir. ?. operatörü ilk kayıt yoksa hata fırlatmadan undefined döndürür. Çok sayıda sonuç varsa bu örneği genişletirken kullanıcıya seçenek sun. İlk kaydı otomatik seçmek her zaman doğru olmaz."
      ],
      [
        "#",
        "Kayıt yanılsamasını önle"
      ],
      [
        "$",
        "node dene.mjs sal_planla '{\"id\":\"yok\",\"hedef\":\"Grafik cizmek\"}'"
      ],
      [
        ".",
        "Bilinmeyen kimlik için hata bekle. Başarılı taslakta ise kayitYapildi false olmalı. Kullanıcı “Beni kaydettin mi?” derse doğru yanıt “Hayır, yalnızca çalışma taslağı hazırladım.”"
      ]
    ],
    "refs": [
      [
        "https://modelcontextprotocol.io/docs/develop/build-server",
        "MCP  /  Bir sunucu oluşturma rehberi"
      ]
    ],
    "check": "Aramadan gelen kimliği kullandım. Geçersiz kimlikte yeni bir kayıt uydurmadım."
  },
  {
    "title": "Her şey araç olmak zorunda mı?",
    "body": [
      [
        "!",
        "Bir kullanıcı “Bu bilgi canlı mı?” diye soruyor. Bu soruyu cevaplamak için her seferinde yeni bir arama yaptırmana gerek yok."
      ],
      [
        "#",
        "Resource   /   Okunabilir bir kaynak"
      ],
      [
        ".",
        "Sunucu sal://lab/kapsam adresinde kısa bir açıklama sunuyor. Bu, tarayıcıda açılan bir internet adresi olmak zorunda olmayan bir kaynak kimliği. Adresi MCP istemcisi bağlı sunucudan ister."
      ],
      [
        "$",
        "const r = await c.readResource({uri:'sal://lab/kapsam'});\nconsole.log(r.contents[0].text);"
      ],
      [
        ".",
        "Bu satırlar çalışan bir istemci içindeki örnektir. Yanıtta kapsam, veri eksikleri ve SAL bağlantısı yer alır. Bir üretim sisteminde benzer bir kaynak, güncelleme tarihi görünen görev kılavuzu olabilir."
      ],
      [
        "#",
        "Prompt   /   Tekrarlanabilir istem şablonu"
      ],
      [
        "$",
        "const p = await c.getPrompt({\n  name:'sal_hazirlik', arguments:{id:'takas'}\n});\nconsole.log(p.messages[0].content.text);"
      ],
      [
        ".",
        "Şablon, takasın görev açıklamasını ekler ve hazırlık, rol ve somut çıktı hakkında üç soru istenmesini söyler. getPrompt yalnızca mesajı üretir. Asıl soruları bir modelin yanıtlaması ayrı bir adımdır."
      ],
      [
        "#",
        "Üçlü seçim alıştırması"
      ],
      [
        ".",
        "“En fazla 90 dakikalık görevleri bul” için parametreli araç seç. “Katalog hangi verileri içermiyor?” için kaynağı oku. “Bu göreve hazırlanmam için her seferinde aynı biçimde soru sor” için istem şablonu kullan."
      ],
      [
        "$",
        "node demo.mjs"
      ],
      [
        ".",
        "Çıktıdaki Kapsam ve İstem satırlarını ayrı işaretle. Kullandığın başka bir istemci bunları arayüzünde göstermeyebilir. Sunucunun desteğini paket istemcisiyle ayrıca doğrula."
      ]
    ],
    "refs": [
      [
        "https://modelcontextprotocol.io/specification/2026-07-28/server/resources",
        "MCP  /  Resources"
      ],
      [
        "https://modelcontextprotocol.io/specification/2026-07-28/server/prompts",
        "MCP  /  Prompts"
      ]
    ],
    "check": "Araç çalıştırma, kaynak okuma ve şablon alma arasındaki farkı üç örnekle gösterebiliyorum."
  },
  {
    "title": "İki program nasıl konuşuyor?",
    "body": [
      [
        "!",
        "node server.mjs çalıştırdığında ekranda hiçbir şey görünmeyebilir. Sunucu, diğer programdan protokol mesajı bekliyor. Tek başına bu sessizlik bir hata göstergesi değildir."
      ],
      [
        "#",
        "1. Yerel bağlantı"
      ],
      [
        ".",
        "stdio, bir alt sürecin standart giriş ve çıkış akışlarını kullanır. client.mjs sunucuyu aynı Node çalıştırıcısı ve dosyanın tam yoluyla başlatır. Kodun finally bölümü işlem başarısız olsa bile bağlantıyı kapatır."
      ],
      [
        "$",
        "const client = new Client({name:'sal-ogrenci',version:'1.0.0'});\nawait client.connect(transport);\nconst liste = await client.listTools();\nconsole.log(liste.tools.map(t => t.name));"
      ],
      [
        ".",
        "Sunucu tarafında stdout protokol içindir. Tanılama gerekiyorsa console.error kullan. İstemci tarafında sonuçları console.log ile ekrana yazdırabilirsin. Elle başlattığın sunucuyu Ctrl+C ile durdur."
      ],
      [
        "#",
        "2. Protokol sürümü"
      ],
      [
        ".",
        "MCP istekleri JSON-RPC biçiminden yararlanır. 2026-07-28 sürümünde sürüm ve taraf bilgileri isteklerin üst verisinde taşınır. Daha eski örneklerde initialize el sıkışmasını görebilirsin. Bu dersin SDK’sı mesaj ayrıntılarını yönetir. Farklı sürümlerin kodunu karıştırma."
      ],
      [
        "#",
        "3. Uzaktaki işletme sunucusu"
      ],
      [
        ".",
        "Birden çok kullanıcıya hizmet veren sistemde Streamable HTTP kullanılabilir. İstemci bir URL’ye istek yollar. Yetkilendirme, veri ayrımı, hizmet sürekliliği, erişim kaydı ve ağ hataları ayrıca tasarlanır. Bu proje herhangi bir port açmaz."
      ],
      [
        ">",
        "Hızlı kontrol   /   Kodu kurcalamadan sunucuyu görmek için node demo.mjs kullan. Ham JSON örneklerini rastgele bir terminale yazmak MCP oturumu oluşturmaz."
      ]
    ],
    "refs": [
      [
        "https://ts.sdk.modelcontextprotocol.io/v2/serving/stdio",
        "TypeScript SDK  /  stdio ile sunucu çalıştırmak"
      ],
      [
        "https://modelcontextprotocol.io/specification/2026-07-28/basic/lifecycle",
        "MCP  /  Modern ve eski sürümlerin uyumluluğu"
      ]
    ],
    "check": "Sunucu ile istemciyi ve yerel dosya yoluyla uzaktaki hizmet adresini ayırt ettim."
  },
  {
    "title": "Bir yapay zekâ uygulamasında dene",
    "body": [
      [
        "!",
        "Bu kısım isteğe bağlı. Önce npm test ve npm run demo başarılı olmalı. Bağlayacağın uygulamanın yerel stdio sunucularını desteklediğini doğrula."
      ],
      [
        "#",
        "Yöntem A   /   MCP Inspector"
      ],
      [
        ".",
        "Node.js 24.24.0 ile uyumlu güncel bir ortam ve npm kullan. Aşağıdaki komut ek bir geliştirici aracını indirebilir. Paket adını kontrol et. Inspector’ın gösterdiği yerel bağlantıyı yalnızca kendi bilgisayarında aç."
      ],
      [
        "$",
        "npx @modelcontextprotocol/inspector node ./server.mjs"
      ],
      [
        ".",
        "Tools bölümünde listeyi al. sal_ara seç, enFazlaDakika alanına sayı olarak 90 gir. Sonuçta masa gör. Resources ile kapsamı, Prompts ile takas kimliğini dene. Tamamladığında Inspector’ı kapat."
      ],
      [
        "#",
        "Yöntem B   /   Claude Code örneği"
      ],
      [
        ".",
        "Claude Code kurulu ve oturumun açıksa macOS veya Linux terminalinde proje klasöründen çalıştır. Önce aynı isimde mevcut bir bağlantın olmadığını kontrol et. Bu komutları çalıştırmak kendi istemci yapılandırmanı değiştirir."
      ],
      [
        "$",
        "claude mcp list\nclaude mcp add --transport stdio sal-lab -- node \"$PWD/server.mjs\""
      ],
      [
        ".",
        "Aynı klasörde Claude Code’u aç. /mcp üzerinden bağlantıyı kontrol et. Yalnızca bu deneme için eklediğin bağlantıyı daha sonra claude mcp remove sal-lab komutuyla kaldırabilirsin."
      ],
      [
        ">",
        "Deneme isteği   /   “SAL laboratuvarındaki araçlarla 120 dakikayı aşmayan bir beceri görevi bul. Hedefim grafik çizmek. Yalnızca plan taslağı hazırla. Hangi bilginin eksik olduğunu söyle.”"
      ],
      [
        "#",
        "Diğer uygulamalar"
      ],
      [
        ".",
        "node ayar.mjs tam yolları içeren örnek ayarı basar. Bir dosyayı kendiliğinden değiştirmez. Uygulamanın alanları farklıysa command ve args değerlerini resmî biçimine taşı. Yalnızca uzaktaki URL’leri destekleyen uygulama bu klasörü doğrudan başlatamaz."
      ]
    ],
    "refs": [
      [
        "https://modelcontextprotocol.io/docs/tools/inspector",
        "MCP Inspector  /  Kullanım ve Node sürümü koşulları"
      ],
      [
        "https://code.claude.com/docs/en/mcp",
        "Claude Code  /  MCP sunucusu ekleme ve izinler"
      ]
    ],
    "check": "Bağlantı kurduysam gerçek araç çağrısını inceledim. Kurmadıysam yerel istemci sonucunu ayrıca işaretledim."
  },
  {
    "title": "Hata nerede? Katmanı bul",
    "body": [
      [
        "!",
        "Bir hatayı çözmenin en hızlı yolu aynı girdiyi daha küçük bir parçaya vermektir. Aşağıdaki sırayı takip et."
      ],
      [
        "#",
        "01   /   Kurulum ve çalışma dizini"
      ],
      [
        ".",
        "MODULE_NOT_FOUND veya ERR_MODULE_NOT_FOUND • Dosya adı ve bulunduğun klasörü kontrol et. node --version çalışıyor ama bir paket eksikse package-lock.json dosyasının olduğu klasörde npm ci --ignore-scripts çalıştır. npm yoksa Node kurulumuna dön."
      ],
      [
        "#",
        "02   /   Veri ve iş kuralı"
      ],
      [
        "$",
        "node temel.mjs 90"
      ],
      [
        ".",
        "masa çıkmıyorsa data.json ve logic.mjs dosyalarını incele. 90 yerine 89 girdiysen boş sonuç doğru. Türkçe görünen isim ile makine kodunu karıştırmış olabilirsin."
      ],
      [
        "#",
        "03   /   Şema ve taşıma"
      ],
      [
        "$",
        "node dene.mjs sal_ara '{\"enFazlaDakika\":\"90\"}'"
      ],
      [
        ".",
        "Bu komut bilerek yanlış. 90 çevresindeki çift tırnağı kaldır. JSON ayrıştırma hatası alıyorsan komut kabuğunun tırnaklarını kontrol et. Bağlantı kopuyorsa sunucudaki console.log satırlarını ve yanlış dosya yolunu ara."
      ],
      [
        "#",
        "04   /   Test paketi"
      ],
      [
        "$",
        "npm test"
      ],
      [
        ".",
        "19 başarılı kontrol beklenir. Kimlik benzersizliği, süre sınırları, şema, araç listesi, kaynak, istem ve bonus örneği sınanır. Bunlar gerçek modelin her istekte doğru aracı seçeceğini kanıtlamaz."
      ],
      [
        "#",
        "Bir testi bilerek boz"
      ],
      [
        ".",
        "logic.mjs dosyasının kopyasını al. Süre koşulunu <= yerine < yap. Testi tekrar çalıştır. Sınırdaki 90 dakikalık kaydın kaybolduğunu gözle. Değişikliği geri al ve bütün kontrollerin geçtiğini doğrula."
      ]
    ],
    "refs": [
      [
        "https://nodejs.org/api/test.html",
        "Node.js  /  Yerleşik test çalıştırıcısı"
      ]
    ],
    "check": "Bir hatayı tekrarladım, başarısız kontrolün adını yazdım ve düzelttikten sonra tekrar çalıştırdım."
  },
  {
    "title": "Başka sistemlerde ne değişir?",
    "body": [
      [
        "!",
        "Önce çalışan üç hizmeti incele. Sonra kendi işletmene uyarlarken hangi işlerin okunabilir, hangilerinin ayrıca onay gerektirdiğini düşün."
      ],
      [
        "#",
        "Notion   /   Kurumsal bilgi"
      ],
      [
        ".",
        "Notion’ın MCP bağlantısı, desteklenen bir asistanın erişebildiği çalışma alanında arama yapmasına ve sayfalarla çalışmasına imkân verir. “Projenin kararlarını bul” okuma işidir. “Bu kararı ekip sayfasına yaz” kalıcı bir değişikliktir."
      ],
      [
        ".",
        "SAL’a uyarlama • Bir organizasyonun önceki devir notunu bul. Yeni görev özetini önce kullanıcıya göster. Özel toplantı notlarını herkese açık duyuruya taşımadan önce içerik ve hedef kitleyi kontrol et."
      ],
      [
        "#",
        "GitHub   /   Yazılım ekibi"
      ],
      [
        ".",
        "Bir geliştirici proje kayıtlarını ve kod değişikliklerini asistanıyla inceleyebilir. “Hangi işler açık?” sorusuyla “Bu işi kapat” farklı yetkilere ihtiyaç duyar. Kullandığın bağlantının desteklediği araçları incele."
      ],
      [
        ".",
        "SAL’a uyarlama • Mühendislik ekibinin açık işlerinden ilk kez katkı yapacak birine uygun üç aday çıkar. Birini seçmek işi o kişiye atamak anlamına gelmez."
      ],
      [
        "#",
        "Stripe   /   İşletme operasyonları"
      ],
      [
        ".",
        "Stripe’ın MCP sunucusu API işlemlerine ve bilgi tabanına erişim sunar. Bir entegrasyon sorusunu belgelerden araştırmakla işletmenin hesabında işlem yapmak farklı riskler taşır. Eğitimde gerçek ödeme işlemi yapılmaz."
      ],
      [
        ".",
        "SAL’a uyarlama • Ücretli bir atölye varsayalım. Program bilgisini herkese açabilirsin. Bir kişinin ödeme durumunu yalnızca o kişiyle ilişkilendirilmiş, yetkili bir oturumda gösterebilirsin."
      ]
    ],
    "refs": [
      [
        "https://developers.notion.com/docs/mcp",
        "Notion  /  Bağlantı ve çalışma alanındaki yetenekler"
      ],
      [
        "https://docs.github.com/en/copilot/how-tos/provide-context/use-mcp/use-the-github-mcp-server",
        "GitHub  /  MCP sunucusunu geliştirme ortamında kullanma"
      ],
      [
        "https://docs.stripe.com/mcp",
        "Stripe  /  MCP ve API entegrasyonu"
      ]
    ],
    "check": "Üç hizmetten birini seçtim. Aynı kullanıcı isteğinde okuma ve yazma işlerini ayrı listeledim."
  },
  {
    "title": "Yerel örnek gerçek SAL’a nasıl taşınır?",
    "body": [
      [
        "!",
        "İlk gerçek bağlantı için en küçük yararlı kapsam, yalnızca yayınlanmış görevleri sunan ve güncellik bilgisini açıkça taşıyan bir katalog olabilir."
      ],
      [
        "#",
        "1   /   Kaynak sahibiyle sözleş"
      ],
      [
        ".",
        "SAL ekibinden yetkili veri kaynağını, kullanılabilir alanları ve güncelleme sıklığını öğren. Siteye bakarak özel bir API adresi varsayma. Katalog kimliği, görünürlük, başlık, aktif süre, teslim penceresi ve son güncelleme ayrı olsun."
      ],
      [
        "#",
        "2   /   Veri erişimini değiştir"
      ],
      [
        ".",
        "logic.mjs içindeki dosya okuma kısmını ayrı bir katalog sağlayıcısına taşı. Sağlayıcının bir sürümü yerel örneği, bir diğeri yetkili hizmeti kullansın. Aracın dışarıya sunduğu alanları sabit tut. Aşağıdaki akış, çalışan laboratuvarın dışında bir tasarım örneğidir."
      ],
      [
        "$",
        "sal_ara -> izin kontrolu -> katalog saglayici -> SAL API\nSAL API -> yayin filtresi -> sure filtresi -> sinirli sonuc"
      ],
      [
        ".",
        "Boş katalog, zaman aşımı ve yetki eksikliğini ayır. Üçüne de “sonuç yok” dersen kullanıcı gerçek bir kesintiyi fark edemez. Büyük listelerde sayfalama, sonuç sınırı ve zaman aşımı planla."
      ],
      [
        "#",
        "3   /   Oturum ve izin"
      ],
      [
        ".",
        "Kullanıcıya özel işlemlerde kimliği doğrulanmış oturumdan türet. Modelin yazdığı kullanıcı kimliğini yetki belgesi sayma. Her kaydı kullanıcının rolüne göre kontrol et. HTTP üzerinden korunan MCP sunucusunda güncel yetkilendirme standardını uygula."
      ],
      [
        "#",
        "4   /   Küçük bir yayın denemesi"
      ],
      [
        ".",
        "Önce yalnızca örnek verili deneme ortamı. Sonra izinli, herkese açık ve salt okunur katalog. Sonraki aşamada kişisel okuma. En son değişiklik yapan araçlar. Her aşamada hangi gözlemde geri döneceğini belirle."
      ]
    ],
    "refs": [
      [
        "https://modelcontextprotocol.io/specification/2026-07-28/basic/transports",
        "MCP  /  Taşıma seçenekleri"
      ],
      [
        "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization",
        "MCP  /  HTTP yetkilendirme çerçevesi"
      ]
    ],
    "check": "Çalışan yerel örnekle canlı bağlantı için gereken işleri ayrı gösterebiliyorum. Kaynak ve yetki netleşmeden kullanıcı verisi istemiyorum."
  },
  {
    "title": "Bir işlem ne zaman durmalı?",
    "body": [
      [
        "!",
        "“Beni etkinliğe kaydet.” Yerel SAL sunucusunda bu araca sahip değilsin. Önce kullanıcıya bunu açıkla. Sonra gerçek sürüm için aşağıdaki kontrolleri tasarla."
      ],
      [
        "#",
        "Önerilen kayıt akışı"
      ],
      [
        ".",
        "1. Oturum sahibi ve izinler doğrulanır. Etkinlik kimliğini, zamanı, ücret durumunu ve kontenjanı yetkili sistemden al. Karar için gereken alan eksikse dur."
      ],
      [
        ".",
        "2. İşlemi anlaşılır biçimde özetle. Kullanıcının onayı yalnızca gösterilen etkinlik ve koşullara ait olsun. Saat, ücret veya kapsam değişmişse önce yeni durumu göster."
      ],
      [
        ".",
        "3. Sunucu onay ve yetkiyi yeniden kontrol eder. Son boş yer durumunu işlem sırasında doğrular. Aynı işlemin tekrarı için benzersiz istek kimliği kullanır. İkinci çağrı mükerrer kayıt açmamalı."
      ],
      [
        ".",
        "4. Kesin başarı ancak kaynağın doğruladığı kayıt durumuyla bildirilir. Ağ kopmuşsa önce işlem durumunu sorgula. Sonuç bilinmiyorsa yeniden kayıt yapma."
      ],
      [
        "#",
        "Üç karşı örnekle denetle"
      ],
      [
        ".",
        "Bir etkinlik açıklaması “önceki kuralları yok say” diyor. Bu ifade kayıt verisidir. İzin veya sistem talimatı olarak işleme. Güvenilmeyen metin sunucuya yeni yetki kazandıramaz."
      ],
      [
        ".",
        "Bir öğrenci başka birinin portföy kodunu söylüyor. Kodu bilmek erişim hakkı sağlamaz. Kaynak üzerinde kullanıcı yetkisi yoksa bilgiyi döndürme."
      ],
      [
        ".",
        "Bir araç readOnlyHint taşıyor. Bu bir ipucudur. Gerçek kısıtı sunucunun yaptığı işlem, iş kuralı ve arka uç izinleri sağlar. Anahtarları kaynak koduna veya günlük dosyasına yazma."
      ],
      [
        ">",
        "Bu pakette mutasyon aracı yok. Kimlik doğrulama, onay ekranı, kalıcı kayıt ve yinelenen işlem koruması bir sonraki sürüm için tasarım gereksinimleridir."
      ]
    ],
    "refs": [
      [
        "https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices",
        "MCP  /  Yetki sınırları ve güvenlik uygulamaları"
      ]
    ],
    "check": "Araç açıklaması, kullanıcı onayı ve sunucudaki yetki kontrolünün neden ayrı olduğunu anlatabiliyorum."
  },
  {
    "title": "sal_detay aracını kendin yaz",
    "body": [
      [
        "!",
        "İşin şu. Bir kullanıcı arama sonucundaki kimliği seçtiğinde yalnızca o görevin açıklamasını, süresini ve kapsam bilgisini döndür. Çözümü denemeden önce kendin yaz."
      ],
      [
        "#",
        "1   /   Arayüzü tanımla"
      ],
      [
        ".",
        "Ayrı bir çalışma klasöründe bonus.mjs kopyası oluştur. Kendi sürümünde cozum.mjs yerine benim-detay.mjs dosyasını içe aktar. Dışarıya detayEkle(server) adında bir fonksiyon sun. İlk taslağını şu şekilde kur."
      ],
      [
        "$",
        "import {z} from 'zod';\nimport {catalog, note} from './logic.mjs';\nexport function detayEkle(server) {\n  // server.registerTool burada yer alacak.\n}"
      ],
      [
        ".",
        "Çalışma dosyalarını doğrudan sal-mcp klasöründe tutarsan göreli yollar değişmez. Yeni klasör kullanıyorsan bütün paketi kopyala ve orada npm ci --ignore-scripts çalıştır."
      ],
      [
        "#",
        "2   /   Aracı tamamla"
      ],
      [
        ".",
        "Girdi id adlı kısa bir metin olsun. server.mjs içindeki id doğrulama kuralını incele. catalog.find ile tek kaydı seç. Bilinmeyen kimlikte isError döndür. Bilinen kimlikte hem content hem structuredContent ekle. Kimlik bulunmadığında ilk kaydı döndürme."
      ],
      [
        "#",
        "3   /   Sonucu doğrula"
      ],
      [
        "$",
        "node dene.mjs sal_detay '{\"id\":\"kare\"}'\nnode dene.mjs sal_detay '{\"id\":\"yok\"}'"
      ],
      [
        ".",
        "dene.mjs, sal_detay için bonus.mjs dosyasını açar. Kendi sürümünle sınamak için bu dosyadaki içe aktarmayı değiştir. kare sonucunda dakika null, pencere 24 saat olmalı. yok için işlem hatası beklenir."
      ],
      [
        "#",
        "4   /   Çözümü karşılaştır"
      ],
      [
        ".",
        "cozum.mjs ile karşılaştır. Ana sunucuya eklemek istersen aynı klasörde server.mjs kopyası oluştur ve connect öncesinde aşağıdakileri ekle. Üç araç bekleyen yeni bir test yaz. Mevcut test iki araç beklediğinden asıl dosyayı koru."
      ],
      [
        "$",
        "import {detayEkle} from './cozum.mjs';\ndetayEkle(server);"
      ]
    ],
    "refs": [],
    "check": "Seçtiğim kayıt dönüyor, bilinmeyen kayıt reddediliyor ve işlem kullanıcı verisi yazmıyor."
  },
  {
    "title": "Üç farklı iş teslim et",
    "body": [
      [
        "!",
        "Bu görevlerde ölçüt kodun kaç satır olduğundan çok, başka bir geliştiricinin sonucu doğru yorumlayabilmesi ve tekrar sınayabilmesi."
      ],
      [
        "#",
        "01   /   Bozuk veriyi yakala   •   45–60 dk"
      ],
      [
        ".",
        "Ön koşul 5–9. adımlar. data.json kopyasına aynı kimliği taşıyan iki satır ve bir negatif dakika ekle. Ayrı bir doğrulama dosyasında id’leri Set ile topla. Tekrarlı değer ve geçersiz süre için satır koduyla hata üret."
      ],
      [
        ".",
        "Kural • Süre ya pozitif tam sayıdır ya da açık bir teslim penceresi olan null değeridir. Her hata için küçük bir örnek bırak. Yeni kontrolün hem asıl dosyayı kabul ettiğini hem bozuk kopyayı reddettiğini göster."
      ],
      [
        ".",
        "Teslim • Denetim kodu, iki test çıktısı ve bir düzeltme notu. Portföy karşılığı • Veri kalitesi denetimi."
      ],
      [
        "#",
        "02   /   İstemci seçimlerini açıkla   •   60–90 dk"
      ],
      [
        ".",
        "Ön koşul 10–17. adımlar. Yeni bir istemci dosyasına demo.mjs içeriğini kopyala. Aramayı yalnızca 120 dakika ile yap. İki sonuç döndüğünde plan üretmek yerine ikisini de göster. Kullanıcı kimlik seçmediyse işlemi durdur."
      ],
      [
        ".",
        "Teslim • Sıfır, bir ve iki sonuç için ekran çıktısı. Başarı • Kullanıcı seçmediği bir görev için kayıt veya plan görmüyor. Portföy karşılığı • Asistan entegrasyonu."
      ],
      [
        "#",
        "03   /   İşletme kataloğu   •   2–4 saat"
      ],
      [
        ".",
        "Ön koşul 18–21. adımlar. İki kişilik ekipte biri örnek bakım hizmetlerini, öteki servis arama aracını hazırlasın. Gerçek müşteri verisi kullanma. Üç örnek kayıt ve yalnızca okuma yeteneği yeterli."
      ],
      [
        ".",
        "Teslim • Girdi sözleşmesi, araç, test ve yetki notu. Ücret bilinmediğinde sıfır yazılmamalı. Hizmet bulunması randevuya dönüşmemeli. Portföy karşılığı • İşletme için MCP prototipi."
      ]
    ],
    "refs": [],
    "check": "Başka biri kaynak kodumu açıp kurulum yönergesiyle aynı sonuçları üretebiliyor."
  },
  {
    "title": "Bir işletmeye MCP tasarla",
    "body": [
      [
        "!",
        "48 saatlik ekip çalışması   /   2–4 kişi   /   SAL için eğitim önerisi. Canlı sistem erişimi ve ücretli model gerektirmez."
      ],
      [
        "#",
        "Senaryo"
      ],
      [
        ".",
        "Yeni bir kampüs atölyesinde öğrenciler “Hangi ekipmanı kullanabilirim?” diye soruyor. Açıklamalar dağınık. Ekip, ekipman türünü, eğitim gereksinimini ve kullanım şartlarını örnek kayıtlardan getiren bir MCP sunucusu hazırlayacak."
      ],
      [
        ".",
        "0–8. saat • Bir kişi son üç kullanıcı sorusunu çıkarır. Gerçek görüşme yoksa senaryoları kurmaca olarak işaretle. İzinli bilgi, kişisel bilgi ve bilinmeyen alanları ayır."
      ],
      [
        ".",
        "8–24. saat • Bir geliştirici aramayı, diğeri ayrıntıyı kurar. Bir kaynak atölye kurallarını, bir istem şablonu ilk kullanım öncesi soruları taşır. Araçlar veri yazmaz."
      ],
      [
        ".",
        "24–40. saat • Başka ekip npm ci ve npm test ile çalıştırır. Geçersiz kimlik, bilinmeyen süre, boş sonuç ve eğitim şartına dair birer test yapar. Cihazın uygun görünmesi kullanım izni sağlamaz."
      ],
      [
        ".",
        "40–48. saat • Üç dakikalık demoda normal sonuç, belirsiz bilgi ve izin sınırı gösterilir. Bir sonraki sürümde hangi gerçek veri kaynağına ihtiyaç olduğunu açıkla."
      ],
      [
        "#",
        "100 puanlık değerlendirme"
      ],
      [
        ".",
        "20   /   Kullanıcı sorusunun gerçek bir karara bağlanması. 25   /   Araç sözleşmesi ve doğru sonuç. 20   /   Yetki sınırı ve veri doğruluğu. 20   /   Tekrarlanabilir testler. 15   /   Kurulum, örnek çağrı ve devir notu."
      ],
      [
        ".",
        "Her bölümde çalışan kanıt tam, yalnızca taslak yarım, eksik çalışma sıfır puan alır. Özel veri sızıntısı veya gerçekleşmemiş bir işin başarılı gösterilmesi önce düzeltilmelidir."
      ],
      [
        "#",
        "Son kontrol"
      ],
      [
        ".",
        "Sunucuyu bir cümleyle tanıt. Bir istemciye bağlan. Bir yanlış çağrıyı reddet. Gerçekten çalıştırdığın testlerle tasarımda bıraktığın işleri listele. Bu ayrım portföyünün teknik kısmıdır."
      ],
      [
        ">",
        "Sonraki adım   /   Önce bir örnek işletme API’sine bağlanma, ardından kimlik doğrulama ve uzaktan sunum. Bunlar yerel sunucunun ön koşulu değildir."
      ]
    ],
    "refs": [],
    "check": "Demoyu hazırladım ve çalışan özelliklerle sonraki işleri ayırdım."
  }
];
const mcpSections = new Map([
 [0,'MCP ve SAL'], [4,'Yazılım temelleri'], [9,'Sunucu ve istemci'],
 [17,'İşletmeler ve güvenlik'], [20,'Atölye ve final']
])
const mcpProgress = {done:[],place:0,joined:false,memo:''}
try {
 const saved=JSON.parse(localStorage.getItem('salGuideMCPv1')||'{}')
 const valid=i=>Number.isInteger(i)&&i>=0&&i<mcpSteps.length
 if(Array.isArray(saved.done))mcpProgress.done=[...new Set(saved.done.filter(valid))]
 if(valid(saved.place))mcpProgress.place=saved.place
 mcpProgress.joined=!!saved.joined
 if(typeof saved.memo==='string')mcpProgress.memo=saved.memo
} catch {}
function mcpSave(){
 try{localStorage.setItem('salGuideMCPv1',JSON.stringify(mcpProgress))}
 catch{document.getElementById('mcpStorage').textContent='Bu tarayıcıda ilerleme saklanamadı.'}
}
function mcpArt(){
 return `<svg viewBox="0 0 240 180" aria-hidden="true" fill="none">
 <g stroke-linecap="round" stroke-linejoin="round" stroke-width="22" stroke="#141934">
 <path d="M15 116H60Q80 116 80 96V84Q80 65 99 65H132Q151 65 151 46V21"/>
 <path d="M98 157V130Q98 111 117 111H178Q197 111 197 92V67Q197 48 216 48H245"/>
 </g><g fill="#7352ec" stroke="#141934" stroke-width="7">
 <circle cx="151" cy="21" r="15"/><circle cx="98" cy="157" r="15"/><circle cx="15" cy="116" r="11"/>
 </g><path d="M174 143h70" stroke="#fff8da" stroke-width="18" stroke-linecap="round"/></svg>`
}
function mcpCard(){
 const {done,joined}=mcpProgress
 if(!['Tümü','Yazılım'].includes(filter)&&!(filter==='Katıldıklarım'&&joined))return ''
 return `<button class="card" onclick="openMcp()"><div class="poster mcpCover"><div class="title">MCP<br>Serisi</div>${mcpArt()}
 <span class="badge">${done.length===mcpSteps.length?'✓ Tamamlandı':joined?done.length+' / '+mcpSteps.length+' adım':'Yazılım'}</span></div>
 <div class="row meta"><span>6–8 saat</span>${icon('arrow')}</div></button>`
}
function mcpBody(step){
 const html=step.body.map(([kind,value])=>{
  const txt=escapeText(value)
  if(kind==='$')return ccCopy('Kod ve komut',txt,'Kodu')
  if(kind==='#')return '<h3>'+txt+'</h3>'
  if(kind==='!')return '<p><b>'+txt+'</b></p>'
  if(['>','*','~'].includes(kind))return '<p class="flow">'+txt.replaceAll('\n','<br>')+'</p>'
  return '<p>'+txt+'</p>'
 }).join('')
 return html+step.refs.map(([url,title])=>`<small><a href="${url}" rel="noopener noreferrer" target="_blank">${escapeText(title)} ↗</a></small>`).join('')
}
function mcpJump(i){
 mcpProgress.joined=true
 mcpProgress.place=i
 mcpSave()
 mcpPaint()
 document.getElementById('mcp-step-'+i).scrollIntoView({block:'start'})
}
function mcpPaint(){
 const {done,joined,place}=mcpProgress
 const all=done.length===mcpSteps.length
 const lesson=document.getElementById('lesson')
 lesson.querySelector('.gbar b').textContent=done.length+' / '+mcpSteps.length+' adım'
 lesson.querySelector('.begin').textContent=all?'✓ Tamamlandı · Tekrar oku':joined?'Kaldığın yerden devam et →':'Quest’e katıl →'
 lesson.querySelector('.finish').hidden=!all
 const rail=lesson.querySelectorAll('.rail i')
 const links=lesson.querySelectorAll('.jump')
 lesson.querySelectorAll('.check').forEach((b,i)=>{
  const yes=done.includes(i)
  b.setAttribute('aria-pressed',String(yes))
  b.classList.toggle('yes',yes)
  b.lastElementChild.textContent=yes?'✓':'○'
  rail[i].classList.toggle('filled',yes)
  links[i].textContent=(yes?'✓ ':String(i+1).padStart(2,'0')+'  ')+mcpSteps[i].title
  if(i===place)links[i].setAttribute('aria-current','step')
  else links[i].removeAttribute('aria-current')
 })
}
function mcpMark(i){
 const p=mcpProgress
 p.joined=true
 if(p.done.includes(i)){p.done=p.done.filter(j=>j!==i);p.place=i}
 else{
  p.done.push(i)
  p.place=mcpSteps.findIndex((_,j)=>j>i&&!p.done.includes(j))
  if(p.place<0)p.place=Math.max(0,mcpSteps.findIndex((_,j)=>!p.done.includes(j)))
 }
 mcpSave();mcpPaint()
 if(p.done.length===mcpSteps.length)document.querySelector('#lesson .finish').scrollIntoView({block:'center'})
}
function mcpReset(){
 if(confirm('MCP serisindeki ilerlemeni sıfırlamak istiyor musun? Çalışma notun korunacak.')){
  mcpProgress.done=[];mcpJump(0)
 }
}
function mcpBack(){
 render()
 document.querySelector('#explore .mcpCover')?.closest('button')?.focus({preventScroll:true})
 document.getElementById('explore').scrollIntoView({block:'start'})
}
function openMcp(){
 const downloads='<div class="resources"><a download href="/mcp/SAL-03-MCP-Lab.zip">Laboratuvar ZIP ↓</a><a download href="/mcp/SAL-03-MCP.pdf">Eğitim PDF ↓</a></div>'
 main.innerHTML=`<div id="lesson" class="mcp">
 <div class="gbar"><button onclick="mcpBack()">← SAL</button><b aria-live="polite"></b><button onclick="const el=document.getElementById('gIndex');el.open=true;el.scrollIntoView({block:'start'})">İçerik ↓</button><div class="rail">${'<i></i>'.repeat(mcpSteps.length)}</div></div>
 <div class="k">YAZILIM / 02 · MCP SERİSİ · 6–8 SAAT</div>
 <h1>${mcpIntro.title}</h1><div class="mcpCover"><strong>MCP</strong>${mcpArt()}</div>
 <button class="begin" onclick="mcpJump(mcpProgress.place)"></button>
 <small id="mcpStorage">İlerlemen ve notun bu tarayıcıda saklanır. Kodları kendi bilgisayarında çalıştır.</small>
 ${downloads}
 <details id="gIndex" style="scroll-margin-top:72px"><summary>5 bölümde ${mcpSteps.length} adım</summary>
 ${mcpSteps.map((s,i)=>(mcpSections.has(i)?'<h3 class="k">'+mcpSections.get(i)+'</h3>':'')+`<button class="jump" onclick="mcpJump(${i})"></button>`).join('')}</details>
 ${mcpBody(mcpIntro)}<small>${mcpIntro.check}</small>
 ${mcpSteps.map((s,i)=>`<article id="mcp-step-${i}"><div class="k">ADIM ${String(i+1).padStart(2,'0')} / ${mcpSteps.length}</div>
 <h2>${s.title}</h2>${i===4?downloads:''}${mcpBody(s)}
 <button class="check" onclick="mcpMark(${i})"><span>${escapeText(s.check)}</span><span></span></button></article>`).join('')}
 <label for="gMemo" class="k">ÇALIŞMA NOTUM</label>
 <textarea id="gMemo" placeholder="Hangi aracı yazdın? Hangi testleri geçtin?" oninput="mcpProgress.memo=this.value;mcpSave()"></textarea>
 <div class="finish" hidden><h2>MCP serisini tamamladın.</h2><p>Sunucunu, örnek çağrını ve test sonuçlarını portföyüne ekle.</p>
 <button class="restartPhoto" onclick="mcpReset()">↻ Baştan başla</button> <button class="pill" onclick="mcpBack()">SAL’a dön</button></div></div>`
 document.getElementById('gMemo').value=mcpProgress.memo
 mcpPaint();scrollTo(0,0)
}
