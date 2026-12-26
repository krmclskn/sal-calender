# SAL yerel pilotu

Depo kökünde `python3 -m http.server 4173 --bind 127.0.0.1` çalıştır. http://127.0.0.1:4173/ adresini aç. Test kullanıcısı olarak gir. Ayrı bir tarayıcı profili ayrı bir örnek hesap açar. Veri bu tarayıcıda saklanır. Aynı denemeyi tek sekmede sürdür.

Test modu environment.js içinde yalnızca yerel sunucu adları için açılır. Test kullanıcıları yerel bağdaştırıcıyı kullanır. Yayın alan adında test girişi ve test ekranları yüklenmez. Pilot verileri kurmacadır. Girişte İTÜ e-postası aranmaz. Kişisel bilgi, gerçek eser veya özel bağlantı girme.

## Deneme rotaları

- /?view=panel üzerinden kilitleri Gerçek kurallar yap. Yeni üye seçeneği test kaydını sıfırlar. Hazır durumlar önceki test verisinin yerini alır.
- /?view=hamle üzerinden Masadan İlk Adıma eğitimine katıl. Teslim gönder. Test panelinden yönetici rolüne geçip Profil ve teslimler bölümünde incele. Topluluğa döndüğünde bir sonraki adım açılır. Aynı kayıt Keşfet → Üret → Hamle altında da bulunur.
- /?view=coffee üzerinden beş adımı sırayla teslim et. Örnek sorumluları SAL yöneticisi temsil eder.
- /?view=calendar üzerinden bir etkinlik aç. İlk atölye için başlangıç görevlerini ve günün sorusunu tamamla. Yönetici rolüyle takvimde başvuruyu onayla. Amfi ve Salon için görüşme kutusu gerekir.
- Kodu denemek için önceden eklenmiş Fikir Masası'nı kullan. Etkinliği açan kişi rolüyle etkinlik saatini seç. Kodu al. Üye rolüne geçip aynı etkinlikte gir. Kendi açtığın etkinliğe dışarıdan katılamazsın. Örnek kişilerle son yeri doldurabilirsin.
- /?view=competitions üzerinden Kampüste 15 Saniye şartlarını incele. Yarışmaya hazır üye durumunda başvur. İsim içermeyen örnek çalışma bağlantılarını yaz. Test paneli → Yarışmalar ve jüri bölümünden yönetici uygunluğu kontrol eder, jüri puan ve dereceyi girer, üye sonucu okur.
- Kartta QR oluşturduktan sonra kasa rolüne geç. Test panelinde son QR ile damga veya hediye işlemine bas. QR iki dakika geçerli ve tek kullanımlı.

## Kapsam

Yalnızca ana uygulamadaki Takvim düğmesi pilot takvimini açar. Eski /takvim sayfası ayrı kalır. Puanlar, takvim, yanıtlar, takipler ve teslimler sunucuya gönderilmez. Eser bağlantıları metin olarak saklanır. Jüride profil bilgileri gösterilmez. Metin veya bağlantı içindeki isimler otomatik temizlenmez. Kullanıcılar arası eşzamanlılık, QR ile ikinci cihazdan katılım, kalıcı hesap eşitlemesi ve sunucu tarafı yetkileri bu pilotun dışında kalır.

Yerel testleri `node pilot.test.cjs` ile çalıştır. Hamle işareti hamlehub.com/hamle-logo.png adresinden alındı. Son Sinyal mevcut Three.js 0.160.0 sürümünü yerel dosyadan kullanır.
