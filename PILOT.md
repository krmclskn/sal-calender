# SAL uygulaması: önizleme ve platform gereklilikleri

## Aç
- **Telefonda:** `Telefonda Aç.command` dosyasına çift tıkla, çıkan kareyi telefonun kamerasıyla okut. Telefon ve bilgisayar aynı Wi-Fi'da olmalı.
- **Bilgisayarda:** `python3 -m http.server 4173 --bind 127.0.0.1`, sonra http://127.0.0.1:4173/
- **Rol değiştir:** Profil → Deneme ayarları. Üye, kasa, topluluk sorumlusu, firma ve yönetici gözünden bakılır.
- **Tek başına kopya:** `python3 araclar/paket.py <klasör>`. Sunucu ve Supabase bağlantısı içermez.
- **Test:** `node pilot.test.cjs`

Önizleme yalnız bu bilgisayarda ve özel ağ adreslerinde açılır (`environment.js`). Yayındaki alan adında eski akış aynen çalışır.

## Gereklilikler
Durum: **Var** önizlemede çalışıyor · **Örnek** ekranı ve kuralı var, verisi örnek · **Yok** yapılmadı

| # | Gereklilik | Durum | Yayın için gereken |
|---|---|---|---|
| 1 | Kart en üstte, 9 damgada hediye kahve | Var | Üye hesabı ve sunucuda damga kaydı |
| 2 | Kahve QR'ı ve kasada işleme | Örnek | Kasa ile üye şu an aynı cihazın verisini kullanıyor. Kod sunucuda üretilip bir kez kullanılmalı |
| 3 | Kasa programına (POS) bağlantı | Yok | Hangi kasa programının kullanıldığı ve bağlantı izni |
| 4 | Kanıtlı görevle damga | Var | Onayın ve damganın sunucuda verilmesi |
| 5 | Tipli adımlar: görsel, yazı, işaretle, test, bağlantı, oku | Var | Görseller için dosya deposu |
| 6 | Şablondan görev, etkinlik ve bülten hazırlama, kapak görseli | Var | Taslağın hesaba kaydı |
| 7 | Topluluk sayfası ve bülten | Var | Toplulukların kendi içeriğini girmesi |
| 8 | Takvim, açık davet, yer çakışması | Örnek | Ortak veri. İki kişi aynı saati aynı anda alamamalı |
| 9 | Yer hakkı: başlangıç testi, görevle artış | Var | Hakkın sunucuda tutulması |
| 10 | Katılım kodu (5 dakikada yenilenir) | Var | Kodun sunucuda üretilmesi |
| 11 | Fikirden ekibe: sorun, kanıt, deneme, roller | Var | Üyeler arası başvuru ve bildirim |
| 12 | Firma işi: küçük parçalar, ödül havuzu, tanışma | Örnek | Firma sözleşmesi, ödeme yolu, kullanım hakkı metni |
| 13 | Spatial Games: oyna, forkla, vitrine koy | Var | Forkların herkese açılması |
| 14 | Profil: öğrenme tipi, 12 alan ve 84 modüllü gelişim ağacı (kanıtlı), 90 iz stickerı, 6 destede 44 kart, mektuplar | Var | Görünürlük ayarının sunucuda uygulanması |
| 15 | Yetkiyi yöneticinin vermesi ve alması | Var | Yetkinin sunucuda denetlenmesi |
| 16 | Günün soruları, 119 soruluk havuz | Var | Yanıtların saklanması için açık izin |
| 17 | Bildirim, şikâyet ve hesap silme | Yok | Uygulama mağazası ve KVKK için gerekli |

## Önerilen sıra
1. Hesap, kart, kasa kodu ve yetkiler (1, 2, 15). Uygulama müdavim kartı olarak çıkar.
2. Görev teslimi, onay ve görsel deposu (4, 5, 6).
3. Takvim ve topluluk sayfaları (7, 8, 9, 10).
4. Ekipler, bildirim ve oyun forkları (11, 13, 17).
5. İlk gerçek firma işi (12).

## Örnek olanlar
Üyeler, ekipler, bülten yazıları, etkinlikler ve Akro serisi örnektir. Akro ile anlaşma, 12.000 TL'lik havuz ve ödüller gerçek değildir. Yayından önce gerçek içerikle değişmeli.

## Dosyalar
`uygulama/icerik.js` içerik · `sorular.js` soru havuzu · `isler.js` görevler · `olustur.js` şablonlar · `topluluk.js` · `hamle.js` · `takvim.js` · `oyun.js` · `profil.js` · `yonetim.js` · `ana.js` · `temel.js` sayfa sistemi

## Örgü: iş, iz, modül, meslek
- Her iş en az bir modülü besler; bazı işler iz de bırakır. Modüller 14 mesleğe ve 6 ekip yoluna uzanır. Profil → Örgün, hangi işin neyi açtığını gösterir.
- Üye öğrenci, mezun, akademisyen ya da personel olduğunu seçer; kendisine açık olmayan işi başlatamaz.
- SAL Roastery beşinci topluluk. On dört kuruluş işi var; bazıları Kahve Kulübü, Hamle ve ACM ile ortak. Ortak işi iki topluluğun sorumlusu da onaylar.
- İçerik `SAL-An-Iz-Bag/veri/v4` klasöründe durur. Değişince: `python3 araclar/orgu-derle.py`
- Hazır tasarımları almak için: `python3 araclar/tasarim-al.py <klasör>`. Beklenen 370 ad `araclar/tasarim-adlari.txt` içinde. Görseli olmayan parça kendi çizimiyle görünür.
- Nil, Okan ve öteki üyeler örnektir. Mesleklerdeki fiyat ve sözleşme notları hukuki ya da mali görüş değildir.
