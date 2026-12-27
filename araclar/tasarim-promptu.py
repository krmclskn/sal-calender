#!/usr/bin/env python3
"""Tasarım üretim promptunu ve beklenen dosya adlarını yazar.
Kullanım: python3 araclar/tasarim-promptu.py <içerik dökümü.json> <fikirler.txt> <icerik-iz.json> <çıktı.md>"""
import json, os, sys
kok = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(sys.argv[1], encoding='utf-8'))
F = dict(l.rstrip('\n').split('|', 1) for l in open(sys.argv[2], encoding='utf-8') if '|' in l)
zi = json.load(open(sys.argv[3], encoding='utf-8'))
T = {k: v['tasarim'] for k, v in zi['mevcut'].items()} | {z['id']: z['tasarim'] for z in zi['izler'] + zi['kisilik']}
RAD = ['turuncu', 'krem', 'mor', 'yeşil', 'mavi', 'siyah', 'pembe', 'sarı', 'gök mavisi', 'nane', 'lavanta', 'limon', 'kil']
renk = lambda i: f"{RAD[i]} {d['renk'][i][0]} / {d['renk'][i][1]}"
AR = dict(yazilim=4, devre=3, veri=8, tasarim=6, marka=11, oyun=2, zanaat=7, urun=0, isletme=12, anlati=10, saha=9, topluluk=1)
yol, out, eksik = [], [], []
def ekle(p): yol.append(p)
def fikir(p):
    if p not in F: eksik.append(p)
    return F.get(p, '')
w = out.append
temiz = lambda s: s.replace('|', '/').strip()

w('''# SAL · Tasarım Üretim Promptu

Bu belgenin tamamını tasarımı üretecek alana yapıştır ve yanına dört iz örneğini ekle (göz rozeti, bilet, siyah bulut, kraft leke). Belge kendi başına yeter: ne üretileceği, nasıl görüneceği ve hangi adla kaydedileceği burada.

---

## 1. Görevin

Sen SAL'ın baskı atölyesisin. SAL, İTÜ kampüsündeki MekanSAL kafesinden büyüyen bir öğrenme topluluğu. İnsanlar gerçek işler yapıyor; her iş bir iz bırakıyor, gelişim ağacında bir modül açıyor, modüller birleşince mesleğe ve ekibe dönüşüyor.

Aşağıdaki listede **@TOPLAM@ dosya** var. Her satır bir görsel. Dosya adını, klasörünü ve yazısını **harfi harfine** kullan. Liste dışında bir şey üretme, iki görseli tek dosyada birleştirme.

## 2. Bütün işler için kurallar

- Her görsel tek bir fikri anlatır. Bakan kişi iki saniyede nesneyi tanır, ikinci bakışta küçük bir sürpriz bulur.
- Nesneler somut ve biraz tuhaf olsun. Ampul, roket, beyin, hedef tahtası, el sıkışma gibi hazır simgeler yok. Listede açıkça yazıyorsa o nesne serbesttir.
- Gerçek marka, gerçek kişi, üniversite logosu ve tanınır yüz kullanma.
- SAL Roastery için **logo uydurma**. Onun kimliğini topluluk tasarlayacak; paketler ve tabelalar boş kalsın.
- Listede yazılı olandan başka yazı koyma. Türkçe harfler doğru olsun: Ç Ğ İ I Ö Ş Ü. "İ" noktalı, "I" noktasız.
- Yazı çıkaramıyorsan ya da harf bozuluyorsa görseli yazısız üret ve satırın yanına "yazısız" notu düş. Bozuk yazılı dosya teslim etme.
- Emoji, parlak 3B simge, neon ışıma, mor geçiş, yapay zekâ pürüzsüzlüğü, süs için konmuş yıldız ve parıltı yok.
- Bir satırın fikrinde ayrıca küçük bir yazı geçiyorsa (fişteki satır, defterdeki not gibi) o serbesttir.
- Fikirde açıkça istenmedikçe el yazısı yok; tırnaklı yazı hiç yok. Yazı her yerde kalın, dar aralıklı, düz sans (Helvetica / Arial Black havasında).

## 3. Dosya biçimi

| Klasör | İçerik | Boyut | Zemin | Biçim |
|---|---|---|---|---|
| `iz/` | Kesilmiş sticker | 1024 × 1024 | **Şeffaf** | PNG |
| `modul/` | Gelişim madalyonu | 1024 × 1024 | **Şeffaf** | PNG |
| `is/` | İş kapağı | 1200 × 1500 | Dolu | PNG ya da JPG |
| `etkinlik/` | Etkinlik kapağı | 1200 × 1500 | Dolu | PNG ya da JPG |
| `kart/` | Kartın ön yüzü | 960 × 1500 | Dolu, köşeler düz | PNG ya da JPG |
| `deste/` | Kartın arka yüzü | 960 × 1500 | Dolu, köşeler düz | PNG ya da JPG |
| `meslek/` | Meslek ve ekip kapağı | 1500 × 1000 | Dolu | PNG ya da JPG |

Şeffaf istenen dosyalarda gölge, zemin rengi ve dama deseni bırakma. Gölgeyi uygulama kendisi veriyor. Nesne kenarlara 24 pikselden fazla yaklaşmasın.

---

## 4. İzler · `iz/`

Ekteki dört örnek bu bölümün tek ölçüsü. Aynı el, aynı matbaa, aynı kâğıt.

**Ortak dil**
- Yıpranmış gerçek kâğıt: lif, kıvrım, aşınmış köşe, hafif leke. Kâğıt krem, kraft ya da siyah.
- Tek renk baskı. Açık kâğıtta siyah mürekkep, siyah kâğıtta kırık beyaz. Mürekkep yer yer kopuk, linol ya da tipo baskı gibi.
- Kesimin çevresinde ince, kırık beyaz sticker payı.
- Büyük harfli söz, altında ya da köşede küçük `SAL` ve iz numarası.
- Resim ile söz birlikte tek kompozisyon kurar. Resim köşeye konmuş simge gibi durmaz.
- 90 piksel genişlikte bile söz okunur.

**İz nereden geldiyse kesimi oradan gelir**

| Giriş | Kesim ve kâğıt | Ne hissettirir |
|---|---|---|
| Quest | Organik leke, bulut ya da nesnenin kendi dış hattı. Krem, kraft ve siyah dönüşümlü | Dışarıda bulunmuş bir parça |
| Yarışma | Tırtıklı kenarlı mühür, flama ya da yarışan nesnenin silueti. Krem kâğıt, kalın siyah | Sıralama değil, "bitirdim" |
| Damga | Yuvarlak kraft pul, yay biçiminde yazı, iki yanda perçin deliği, kaymış kaşe izi | Kafeye tekrar tekrar gelmek |
| Etkinlik | Delikli kenarlı bilet, barkod, yırtık koçan. Krem kâğıt | O akşam oradaydım |
| Kart | Köşeleri yuvarlak dik kart, ince çift çerçeve | Desteden çıkmış küçük bir karar |
| Gelişim | Kraft etiket, metal kuşgözü, işlenmiş kenar. Altıgen ya da alet etiketi | Kazanılmış bir ustalık |
| Kişilik | Siyah çiçek ya da bulut kesim, kırık beyaz baskı | Seni anlatan dürüst bir cümle |
| Meslek ve ekip | Üstünde askı yarığı olan yaka kartı ya da dükkân etiketi | Bu işi yapabilirim |

Satırdaki fikir özel bir kesim söylüyorsa o kesim kazanır; malzeme ve baskı dili değişmez.

**Üretim kalıbı** (köşeli parantezleri satırdan doldur)

> Die-cut paper sticker, transparent background. [KESİM]. Real worn [krem / kraft / siyah] paper with visible fibers, soft creases and scuffed edges, thin off-white sticker border. One-color letterpress / linocut print, slightly broken ink, no gradients. Main image: [FİKİR]. Bold condensed uppercase grotesque lettering integrated with the image, exact Turkish text: "[SÖZ]". Small text: "SAL" and "[NO]". Flat front view, no shadow, no background, no extra text.
''')
ad = {'quest': 'Quest izleri', 'yarisma': 'Yarışma izleri', 'damga': 'Damga izleri', 'etkinlik': 'Etkinlik izleri', 'kart': 'Kart izleri', 'modul': 'Gelişim izleri', 'kisilik': 'Kişilik izleri', 'meslek': 'Meslek ve ekip izleri'}
buyuk = lambda s: s.rstrip('.').replace('i', 'İ').replace('ı', 'I').upper()
for g, a in ad.items():
    L = [(k, z) for k, z in d['izler'].items() if z['giris'] == g]
    w(f'\n### {a} · {len(L)} dosya\n\n| Dosya | Söz | No | Ne zaman verilir | Fikir |\n|---|---|---|---|---|')
    for k, z in L:
        ekle('iz/' + k)
        if k not in T: eksik.append('iz/' + k)
        w(f"| `iz/{k}.png` | {temiz(buyuk(z['soz']))} | {z['no']} | {temiz(z['nasil'])} | {temiz(T.get(k, ''))} |")

w('''
---

## 5. Gelişim modülleri · `modul/`

Gelişim ağacının dallarındaki madalyonlar. İzlerden ayrılırlar: iz kâğıttır, modül **dökümdür**. Emaye rozet ile eski bir atölye madalyası arasında; mat, ağır, elde tutulası.

**Ortak dil**
- Düz emaye yüzey alanın ana renginde, kabartma ve çizgiler koyu renginde. İnce metal bilezik, çok hafif aşınma. Parlak krom ve altın yok.
- Tam ortada tek sembol, kalın çizgi. **Yazı ve rakam yok.** 48 pikselde tanınır.
- Bir alanın yedi madalyonu yan yana konunca aynı aileden görünür: aynı renk, aynı çizgi kalınlığı, aynı bilezik.
- Dış biçim basamağı gösterir: **1 ve 2** düz daire · **3 ve 4** dört yumuşak dilim · **5 ve 6** altı dilim · **7** on iki dilimli çiçek, çift bilezik ve en zengin kabartma.
- Sembol basamak ilerledikçe olgunlaşır. 1'de tek hareket vardır, 7'de aynı alanın dili tamamlanmıştır.
- Kilitli ve sıradaki hâllerini uygulama kendisi karartır; yalnız açılmış hâlini üret.

**Üretim kalıbı**

> Single enamel medallion, perfectly centered, transparent background. Outer shape: [BASAMAK BİÇİMİ]. Matte enamel in [ANA RENK], raised symbol and fine engraved ring in [KOYU RENK], thin worn metal rim, subtle hand-made imperfections. Symbol: [FİKİR]. Thick simple lines, readable at 48 px, front view, no text, no numbers, no shadow.
''')
for a, A in d['alanlar'].items():
    w(f"\n### {A['ad']} · renk {renk(AR[a])}\n\n> {A['soz']}\n\n| Dosya | Modül | Ne kazandırır | Sembol |\n|---|---|---|---|")
    for i, m in enumerate(A['m']):
        p = f'modul/{a}-{i+1}'; ekle(p); w(f"| `{p}.png` | {m[0]} | {temiz(m[1])} | {fikir(p)} |")

w('''
---

## 6. İş kapakları · `is/`

Uygulama işin adını kapağın **sol üstüne**, türünü sol altına kendisi yazar. Bu yüzden görselde yazı yoktur.

**Ortak dil**
- Tek nesne ya da tek küçük sahne. Gerçekten yapılmış bir maket ya da stüdyo fotoğrafı gibi: kâğıt, tahta, seramik, kumaş, metal.
- Zemin satırdaki ilk renkte, düz ve temiz. Nesnede ikinci renk baskın, bir küçük parçada karşıt renk.
- Tek yönlü, sakin pencere ışığı. Yumuşak ama belirgin gölge.
- **Üst üçte bir boş ve sakin** kalsın; sol alt köşede önemli ayrıntı olmasın. Asıl nesne ortanın biraz altında ve büyük.
- Küçük karede de çalışsın: görsel ortadan kare kesildiğinde nesne içeride kalmalı.
- İnsan gerekiyorsa yalnız el, sırt ya da gölge.

**Üretim kalıbı**

> Studio still life of a handmade miniature set, [FİKİR]. Seamless [ZEMİN RENGİ] background, dominant accents in [İKİNCİ RENK], tactile real materials, single soft window light, gentle long shadow, calm empty upper third, main object slightly below center, slightly surreal but physically believable, editorial photography, no text, no logos, no faces. 4:5.
''')
TAD = {-1: 'SAL', 0: 'Hamle', 1: 'Kahve Kulübü', 2: 'Spatial Games', 3: 'ACM', 4: 'SAL Roastery'}
def isler(baslik, L):
    L = [x for x in L if not x['foto']]
    w(f'\n### {baslik} · {len(L)} dosya\n\n| Dosya | İş | Renk | Sahne |\n|---|---|---|---|')
    for x in L:
        p = 'is/' + x['id']; ekle(p); w(f"| `{p}.png` | {temiz(x['ad'])} ({x['tur'].split(' ')[0] if x['tur'].startswith('Seri') else x['tur']}) | {renk(x['renk'])} | {fikir(p)} |")
I = d['isler']
isler('SAL Roastery, markanın kuruluşu', [x for x in I if x['id'].startswith('w-roastery')])
isler('Yarışmalar', [x for x in I if x['tur'] == 'Yarışma'])
diger = [x for x in I if not x['id'].startswith('w-roastery') and x['tur'] != 'Yarışma']
isler('Yeni işler', [x for x in diger if x['id'].startswith('w-')])
isler('Yolculuklar', [x for x in diger if x['id'].startswith('y-')])
isler('Diğer işler', [x for x in diger if not x['id'].startswith(('w-', 'y-'))])

w('''
---

## 7. Desteler ve kartlar · `deste/` ve `kart/`

SAL destesinin on dört kartı ve sırtı hazır. Beş yeni deste için **beş sırt ve otuz ön yüz** gerekiyor. Koleksiyon kartı ciddiyetinde: ağır kâğıt, folyo baskı, gravür çizgi.

**Sırt**
- 180 derece dönünce aynı görünen simetrik gravür. İnce çift çerçeve, ortada satırdaki motif, çevresinde dokuma gibi ince çizgiler. Ana renk + koyu renk + ince folyo parıltısı. Yazı yok.

**Ön yüz**
- İnce çift çerçeve, içinde tek güçlü sahne. Gravür çizgi ile düz renk yüzeyler birlikte. Sahne biraz rüya gibi, anlamı kartın adıyla kilitleniyor.
- Altta büyük harfli kart adı, tek satır. Başka yazı, sayı ve köşe işareti yok.
- Bir destenin altı kartı aynı renk ailesinde; her kartta farklı tek bir vurgu rengi.

**Üretim kalıbı**

> Premium collectible card front, full bleed 16:25, thin double foil frame. Inside: [SAHNE], fine engraving lines combined with flat color shapes, dreamlike but simple, palette [ANA RENK] and [KOYU RENK] with one accent color, heavy cotton paper texture, subtle foil sheen. Card title at the bottom, bold uppercase grotesque, exact Turkish text: "[AD]". No other text.
''')
for s in d['desteler'][1:]:
    w(f"\n### {s['ad']} · renk {renk(s['renk'])}\n\n> {s['soz']}\n\n| Dosya | Yazı | Kartın sözü | Sahne |\n|---|---|---|---|")
    p = 'deste/' + s['id']; ekle(p); w(f"| `{p}.png` | yok (sırt) | | {fikir(p)} |")
    for k in d['kartlar']:
        if k['deste'] == s['id']:
            p = 'kart/' + k['id']; ekle(p); w(f"| `{p}.png` | {buyuk(k['ad'])} | {temiz(k['soz'])} | {fikir(p)} |")

w('''
---

## 8. Meslekler ve ekipler · `meslek/`

Gelişim ağacının uzandığı yer. Kişi "bunu yapabilirim" diye düşünsün. İş kapaklarıyla aynı stüdyo dili, ama daha geniş kadraj ve gerçek bir çalışma masası duygusu: iş yarıda, biri az önce kalkmış. Yazı, yüz ve logo yok. Meslek tek masa, ekip aynı masada birden çok işin izi.

**Üretim kalıbı**

> Wide editorial still life 3:2, a real working table seen slightly from above, [FİKİR], work in progress, one absent person implied, tactile materials, accents in [RENKLER], single window light, deep calm shadows, no text, no logos, no faces.

| Dosya | Ad | Vurgu renkleri | Sahne |
|---|---|---|---|''')
for m in d['meslekler']:
    r = list(dict.fromkeys(x.split('-')[0] for x in m['moduller']))[:3]
    p = 'meslek/' + m['id']; ekle(p); w(f"| `{p}.png` | {m['ad']} | {', '.join(RAD[AR[a]] for a in r)} | {fikir(p)} |")
ma = {m['id']: m['alan'] for m in d['meslekler']}
for e in d['ekipler']:
    p = 'meslek/' + e['id']; ekle(p); w(f"| `{p}.png` | {e['ad']} (ekip) | {', '.join(dict.fromkeys(RAD[AR[ma[r]]] for r in e['roller']))} | {fikir(p)} |")

w('''
---

## 9. Etkinlik kapakları · `etkinlik/`

İş kapaklarının kuralları aynen geçerli. Tek fark: sahnede birazdan insan geleceği hissedilsin. Alt şeritte uygulama saat ve ad yazar; **alt dörtte bir** sakin kalsın.

| Dosya | Etkinlik | Renk | Sahne |
|---|---|---|---|''')
E = {'“Asidik” Ne Demek?': 'uzun masada numarasız fincanlar, her birinin önünde boş kelime kartı', 'Satıştan Önceki Akşam': 'boş salonda kurulmuş tek satış masası, karşısında prova için tek sandalye', 'Oyunu Kırma Gecesi': 'oyun kolunun üstünde duran küçük çekiç, masada dağılmış piksel parçaları', 'On İki İşten Üçü': 'on iki klasör, lambanın altında yalnız üçü açık', 'Kapısız Ofis': 'salonun ortasında çerçevesi olan ama kanadı olmayan kapı, arkasında masa', 'Bir Kişi Eksiğiz': 'dört sandalyeli masa, dördüncüsünün üstünde sıcak ışık', 'Kâğıtlar Masaya': 'yan yana katlanmış A4 oyunlar, birinin üstünde birikmiş küçük taşlar', 'Fişi Çekilmiş Gece': 'masada çekilmiş fiş, pilli eski eşyalar ve el feneri ışığı'}
for e in d['etk']:
    p = 'etkinlik/' + e['dosya']; ekle(p)
    if e['ad'] not in E: eksik.append(p)
    w(f"| `{p}.png` | {temiz(e['ad'])} | {renk(e['renk'])} | {E.get(e['ad'], '')} |")

say = {k: sum(p.startswith(k + '/') for p in yol) for k in ['iz', 'modul', 'is', 'kart', 'deste', 'meslek', 'etkinlik']}
w(f'''
---

## 10. Sıra ve teslim

Hepsini bir kerede üretme. Her partinin sonunda dur, bütün parçaları tek bir görselde yan yana koy, göster ve onay bekle.

1. **Dil denemesi, 8 görsel:** `iz/pecete`, `iz/kocan`, `iz/istampa`, `iz/kisi-soran`, `modul/marka-1`, `modul/marka-7`, `is/w-roastery-logo`, `kart/d-tezgah-1`. Bu sekizi onaylanmadan devam etme.
2. **İzler:** {say['iz']} dosya, bölüm 4'teki gruplarla.
3. **Modüller:** {say['modul']} dosya, her seferinde bir alanın yedisi birlikte.
4. **SAL Roastery ve yarışma kapakları.**
5. **Desteler:** her seferinde bir sırt ve altı kart.
6. **Meslekler, ekipler ve etkinlikler:** {say['meslek'] + say['etkinlik']} dosya.
7. **Kalan iş kapakları:** toplam {say['is']} dosyanın geri kalanı.

**Teslim klasörü** şu düzende olsun:

```
sal-tasarim/
  iz/        {say['iz']} dosya
  modul/     {say['modul']} dosya
  is/        {say['is']} dosya
  kart/      {say['kart']} dosya
  deste/     {say['deste']} dosya
  meslek/    {say['meslek']} dosya
  etkinlik/  {say['etkinlik']} dosya
```

Her parti bitmeden kendini denetle:
- Dosya adı listedekiyle birebir aynı mı? Küçük harf, tire, Türkçe karakter yok.
- Türkçe yazı harfi harfine doğru mu?
- İz ve modülde zemin gerçekten şeffaf mı?
- Kapakta üst üçte bir boş mu, yazı var mı?
- Aynı partide birbirine benzeyen iki görsel var mı? Varsa birini yeniden düşün.
''')
if eksik: sys.exit('Fikri eksik: ' + ', '.join(eksik))
assert len(set(yol)) == len(yol)
fazla = set(F) - set(yol)
if fazla: print('kullanılmayan fikir:', fazla)
open(sys.argv[4], 'w', encoding='utf-8').write('\n'.join(out).replace('@TOPLAM@', str(len(yol))))
open(os.path.join(kok, 'araclar', 'tasarim-adlari.txt'), 'w').write('\n'.join(sorted(yol)) + '\n')
print(len(yol), say)
