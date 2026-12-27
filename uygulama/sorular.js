// Günün soruları. İlk 11 soru ilk sürümdekiler. Yeni soru eklemek için uygun gruba bir satır yaz: Soru|A|B|C
const HAVUZ=[
['Bugünün açık masalarını planlamak için.',
'Bugün kampüste neye vaktin var?|Öğrenmek|Tanışmak|Üretmek|Sadece kahve',
'Birine 20 dakikada ne öğretebilirsin?|Kod|Demleme|Tasarım|Sunum',
'Bir etkinliğe tek başına gitmeni ne kolaylaştırır?|Karşılama|Küçük grup|Açık program',
'Hangi işte ekip arkadaşı arıyorsun?|Yazılım|Tasarım|Araştırma|İçerik|Aramıyorum',
'Atölye sana en çok ne zaman uyar?|Sabah|Öğlen|Akşam',
'Bu ay hangi topluluğun masasına oturmak isterdin?|Hamle|Kahve Kulübü|Spatial Games|ACM',
'İlk kez neyi denemek istersin?|Oyun|Kavurma|Prototip|Sahne',
'Nasıl öğrenmeyi seversin?|İzleyerek|Deneyerek|Birlikte',
'Bir masada hangi rol sana yakın?|Anlatırım|Dinlerim|Denerim',
'Yeni bir işe nasıl başlarsın?|Planlarım|Denerim|Sorarak',
'En iyi nerede odaklanırsın?|Sessiz yerde|Kafede|Açık havada'],
['Masaları kaç kişilik kuracağımızı seçmek için.',
'Tanımadığın bir masaya oturdun. İlk cümlen?|Selam, boş mu?|Ne yapıyorsunuz?|Sessizce otururum',
'İdeal masa kaç kişilik?|İki|Dört|Sekiz|Bana ayrı masa',
'Biri fikrini anlatıyor ve sıkıldın. Ne yaparsın?|Soru sorarım|Konuyu değiştiririm|Kahve alırım',
'Grup işinde ilk mesajı kim atar?|Ben|Biri atar|Kimse atmaz',
'Yeni tanıştığın birine ne sorarsın?|Ne üzerine çalışıyorsun?|Nerelisin?|Bu kahve nasıl?',
'Toplantı uzadı. Sen?|Toparlarım|Not alırım|Kapıya bakarım',
'Anlaşamadığın biriyle iş yapar mısın?|İşi iyiyse|Denerim|Zor',
'Birinin adını unuttun. Ne yaparsın?|Tekrar sorarım|Kaçınırım|Başkasından öğrenirim',
'Ekipte en çok neye kızarsın?|Geç kalmaya|Susmaya|Söz tutmamaya',
'Yalnız mı, birlikte mi daha hızlısın?|Yalnız|Birlikte|İşe göre',
'Biri yardım istedi, işin var. Yanıtın?|Şimdi gel|Yarın bakalım|Kim bilir, onu bulurum',
'Hangisi daha zor?|Yardım istemek|Yardım etmek|Hayır demek',
'Bir ekibi ne bir arada tutar?|Hedef|Kahkaha|Son tarih',
'Kalabalık bir etkinlikte nerede durursun?|Ortada|Kenarda|Kapıya yakın'],
['Yeni görevleri sana uygun uzunlukta hazırlamak için.',
'Boş bir saatin var. Ne yaparsın?|Bir şey bitiririm|Bir şey başlatırım|Hiçbir şey',
'Bir işi ne zaman bitmiş sayarsın?|Çalışınca|Güzel olunca|Süre dolunca',
'Yarım kalan işin var mı?|Bir tane|Say say bitmez|Hepsi bitti',
'Elle bir şey yapacaksın. Hangisi?|Karton|Ahşap|Kil|Kumaş',
'Hangisini bir günde öğrenmek isterdin?|Lehim|Dikiş|Çizim|Kurgu',
'İlk taslağın genelde nasıldır?|Dağınık|Düzgün|Hiç taslak yapmam',
'Bir işi kime gösterirsin?|Arkadaşıma|Uzmanına|Bitene kadar kimseye',
'Hangisi seni işe başlatır?|Son tarih|Merak|Biriyle söz',
'Bir fotoğraf mı, bir cümle mi?|Fotoğraf|Cümle|İkisi',
'Küçük bir ödül seç.|Kahve|Alkış|Boş bir gün',
'Hata yaptın, kimse görmedi.|Düzeltirim|Söylerim|Beklerim',
'Hangi araç cebinde hep olsun?|Kalem|Çakı|Metre|Kulaklık',
'Bozuk bir şeyi ne yaparsın?|Sökerim|Birine veririm|Çekmeceye koyarım',
'Hangi işi başkasına bırakırsın?|Hesap|Yazı|Sunum',
'Aynı işi iki kez yapmak?|Sıkıcı|Rahatlatıcı|İkincisi daha iyi'],
['Tadım masalarını hazırlamak için.',
'Kahveni nasıl içersin?|Sade|Sütlü|Ne bulursam',
'Günün hangi kahvesi en iyisi?|İlki|Öğleden sonraki|Birinin ısmarladığı',
'Kahve yoksa ne içersin?|Çay|Su|Ayran',
'Kahvenin yanında ne olsun?|Sessizlik|Sohbet|Kurabiye',
'Ekşi mi, acı mı?|Ekşi|Acı|Dengeli',
'Kendin demler misin?|Her gün|Bazen|Hiç denemedim',
'MekanSAL’da en iyi yer neresi?|Pencere kenarı|Bahçe|Tezgâhın önü',
'Kahve soğudu. Ne yaparsın?|İçerim|Yenisini alırım|Isıtırım',
'Bir fincan neyi anlatsın?|Çekirdeği|Yapanı|Hiçbir şeyi',
'Yağmurlu gün, hangi masa?|Göleti gören|Köşedeki|Kalabalık olan'],
['Oyun masasını kurmak için.',
'Kural kitabını okur musun?|Baştan sona|Takılınca|Asla',
'Oyunda en sevdiğin an?|İlk hamle|Son tur|Tuzak kurmak',
'Kaybettin. İlk tepkin?|Bir daha|Tebrik ederim|Kural yanlıştı',
'Hangisini oynarsın?|Kart|Kâğıt kalem|Telefon|Koşmalı',
'Oyunda takım mısın, tek mi?|Takım|Tek|Herkese karşı herkes',
'Bir oyunun en iyi süresi?|5 dakika|30 dakika|Bütün gece',
'Bilmecede ipucu ister misin?|Hemen|On dakika sonra|Asla',
'Bir oyuna kural ekle.|Konuşmak yasak|Sıra ters döner|Herkes bir kez hile yapar',
'Zar mı, kart mı?|Zar|Kart|İkisi de şans',
'Hikâye mi, mekanik mi?|Hikâye|Mekanik|Müzik',
'Çocukken en çok ne oynadın?|Saklambaç|Futbol|Bilgisayar|Uydurma oyunlar',
'Oyunda kötü karakter olur musun?|Zevkle|Mecbursam|Hayır',
'Hangi son daha iyi?|Mutlu|Belirsiz|Beklenmedik'],
['Kampüs rotalarını ve görevlerini yazmak için.',
'Kampüste kaybolduğun yer?|Bir bina içi|Kampüsün arkası|Kaybolmadım',
'Kampüsün en iyi sesi?|Kuşlar|Kalabalık|Gece sessizliği',
'Derse giderken?|Aynı yol|Kestirme|Her gün farklı',
'Göletin başında ne yaparsın?|Otururum|Fotoğraf çekerim|Geçip giderim',
'Kampüste gizli bir yerin var mı?|Var, söylemem|Arıyorum|Yok',
'Hangi saatte kampüs en güzel?|07.00|13.00|Gün batımı|Gece',
'Bir banka ne yazardın?|Otur|Dinlen|Yanına biri gelecek',
'Kampüse bir şey eklesen?|Hamak|Atölye|Piyano|Gölge',
'Merdiven mi, asansör mü?|Merdiven|Asansör|Hangisi yakınsa',
'Yeni gelen birine ilk nereyi gösterirsin?|Göleti|Kütüphaneyi|MekanSAL’ı',
'Kampüste en çok ne arıyorsun?|Priz|Boş masa|Sessizlik|Arkadaşlarımı',
'Kaybolan bir şey buldun.|Yerinde bırakırım|Güvenliğe veririm|Sahibini ararım'],
['Eğitimleri doğru yerden başlatmak için.',
'Bir şeyi öğrendiğini nereden anlarsın?|Anlatabilince|Yapabilince|Unutmayınca',
'Not alır mısın?|Elle|Telefona|Aklımda tutarım',
'Video mu, metin mi?|Video|Metin|Biri anlatsın',
'Takıldın. İlk ne yaparsın?|Ararım|Sorarım|Ara veririm',
'Yapay zekâya en çok ne yaptırırsın?|Yazı|Kod|Fikir|Hiçbir şey',
'Hangi konuyu bir öğle arasında dinlersin?|Hukuk|Ses|Harita|Hayvanlar',
'Bir kitabı yarım bırakır mısın?|Rahatça|Suçlulukla|Asla',
'En iyi öğretmenin ne yapardı?|Hikâye anlatırdı|Soru sorardı|Beklerdi',
'Bir dil seç.|İspanyolca|Japonca|İşaret dili|Bir programlama dili',
'Ezber mi, mantık mı?|Ezber|Mantık|Biraz biraz',
'Kaç dakika odaklanırsın?|15|45|Saatlerce',
'Bildiğini kime anlatırsın?|Sorana|Herkese|Kendime',
'Bir uzmanla on dakikan var.|Tek soru sorarım|Dinlerim|İşimi gösteririm',
'Sınavdan önceki gece?|Çalışırım|Uyurum|Kahve içerim'],
['Ekipleri ve açık rolleri eşleştirmek için.',
'Bir fikrin var. İlk kime anlatırsın?|Arkadaşıma|Yabancıya|Not defterime',
'Fikrine “olmaz” dediler.|Neden diye sorarım|Yine denerim|Bırakırım',
'Hangi sorunu çözmek isterdin?|Ulaşım|Yemek|Zaman|Yalnızlık',
'Bir projede en keyifli kısım?|Başlamak|Yapmak|Göstermek',
'Hangisi daha değerli?|İyi fikir|İyi ekip|İyi zamanlama',
'İlk müşterin kim olurdu?|Sınıf arkadaşım|Bir kulüp|Tanımadığım biri',
'Yedi günün var.|Konuşurum|Prototip yaparım|Araştırırım',
'Bir işten vazgeçmek?|Bazen doğru|Zor|Hep geç kalırım',
'Hangi rol sana göre?|Kuran|Çizen|Anlatan|Düzenleyen',
'Para mı, öğrenme mi?|Para|Öğrenme|Önce öğrenme, sonra para',
'Bir firmadan nasıl iş isterdin?|Kısa ve net|Serbest|Birlikte belirleyelim',
'Portfolyon var mı?|Var|Yapıyorum|O ne?',
'İşini kim görsün?|Herkes|İlgilenenler|Seçtiklerim',
'Bir ekipte kaç rolün olsun?|Bir, net|İki|Gerekirse hepsi'],
['Akşam programını seçmek için.',
'Cuma akşamı?|Sahne|Oyun|Ev|Yürüyüş',
'Sahneye çıkar mısın?|Çıkarım|Bir kez denerim|Alkışlarım',
'Hangi müzik çalışırken?|Sözsüz|Eski|Hiçbiri',
'Bir film gecesi seç.|Kısa filmler|Belgesel|Herkesin bildiği',
'Fotoğrafta nerede durursun?|Önde|Arkada|Çeken benim',
'Bir sergide kaç dakika kalırsın?|10|30|Çıkarılana kadar',
'Hangi koku bir anı?|Yağmur|Kitap|Kahve|Deniz',
'Bir şarkıyı üst üste kaç kez dinlersin?|Bir|Beş|Bıkana kadar',
'Hangi mevsim SAL?|Sonbahar|Kış|İlkbahar',
'Eski bir eşyanı ne yaparsın?|Saklarım|Veririm|Dönüştürürüm',
'Bugünü tek kelimeyle?|Hızlı|Sakin|Dağınık|İyi',
'Defterinde en çok ne var?|Liste|Çizim|Boş sayfa',
'Geceyi mi seversin, sabahı mı?|Geceyi|Sabahı|Öğleni',
'Yarın için tek bir şey seç.|Erken kalkmak|Birini aramak|Bir işi bitirmek',
'Bir mektup alsan kimden olsun?|Eski bir arkadaş|Gelecekteki ben|Hiç tanımadığım biri',
'Bugün kimi mutlu ettin?|Bir arkadaşı|Kendimi|Henüz kimseyi']
]
const SORULAR=HAVUZ.flatMap(([neden,...s])=>s.map(x=>{const [q,...o]=x.split('|');return {q,o,neden}}))
// Her gün üç soru; isteyen havuzdan devam eder. Havuz bitince başa döner ama yanıtlananı en sona atar.
const gunNo=()=>Math.floor(Date.parse(bugun())/864e5)
function siradakiSoru(){
 const y=db.sorular??={gun:{},sayac:{}},en=Math.min(...SORULAR.map((_,i)=>y.sayac[i]||0))
 const bas=(gunNo()*3)%SORULAR.length
 for(let j=0;j<SORULAR.length;j++){const i=(bas+j)%SORULAR.length;if((y.sayac[i]||0)===en)return i}
}
const bugunSoru=()=>(db.sorular?.gun?.[bugun()]||[])
function soruKarti(){
 const n=bugunSoru().length,atla=db.sorular?.gec===bugun(),devam=db.sorular?.devam===bugun()
 if((n>=3||atla)&&!devam)return `<div class="daily doneToday"><span>Bugünlük bu kadar.</span>${dug('Bir soru daha',"db.sorular.devam=bugun();soruDegis()",'duz')}</div>`
 const i=siradakiSoru(),s=SORULAR[i]
 return `<div class="daily" aria-live="polite"><div class="row"><a href="#/soru">Günün sorusu · ${n<3?n+1+'/3':n+1}</a><button onclick="soruGec()">Geç</button></div><strong>${kacis(s.q)}</strong><div class="answers${s.o.some(v=>v.length>13)?' long':''}">${s.o.map((v,k)=>`<button type="button" class="tab" onclick="soruYanit(${i},${k})">${kacis(v)}</button>`).join('')}</div></div>`
}
function soruYanit(i,k){
 const y=db.sorular??={gun:{},sayac:{}}
 ;(y.gun[bugun()]??=[]).push({i,k});y.sayac[i]=(y.sayac[i]||0)+1
 gunIsle();persist();soruDegis()
}
function soruGec(){
 const y=db.sorular??={gun:{},sayac:{}}
 y.gec=bugun();delete y.devam;persist();soruDegis()
}
function soruDegis(){
 const eski=document.querySelector('.daily')
 persist();if(!eski)return
 const h=eski.offsetHeight,yeni=document.createElement('div');yeni.innerHTML=soruKarti()
 const el=yeni.firstElementChild
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return eski.replaceWith(el)
 eski.animate([{opacity:1},{opacity:.2}],{duration:110}).finished.then(()=>{
  eski.replaceWith(el)
  el.animate([{height:h+'px',opacity:.2},{height:el.offsetHeight+'px',opacity:1}],{duration:260,easing:'ease-out'})
  el.querySelectorAll('strong,.answers').forEach(n=>n.animate([{transform:'translateX(12px)'},{transform:'none'}],{duration:220,easing:'ease-out'}))
 })
}
sayfa('/soru',()=>{
 const g=Object.entries(db.sorular?.gun||{}).sort((a,b)=>b[0].localeCompare(a[0]))
 return ust('Yanıtların')+`<div class="metin"><h1>Günün soruları</h1><p>${SORULAR.length} soruluk bir havuz. Her gün üçü sana gelir, istersen devam edersin. Yanıtlarını yalnız sen görürsün; saat, yer ve konu seçerken toplam sonuca bakarız.</p></div>
 ${g.length?liste(g,([d,a])=>bolum(gunAdi(d),`<ul class="sade">${liste(a,({i,k},j)=>`<li><span><small>${kacis(SORULAR[i]?.q)}</small><b>${kacis(SORULAR[i]?.o[k])}</b></span>${dug(im('carpi'),`soruSil('${d}',${j})`,'simge','aria-label="Yanıtı sil"')}</li>`)}</ul>`)):bos('Henüz yanıtın yok.','/','İlk soruya git')}`
})
function soruSil(d,j){db.sorular.gun[d].splice(j,1);if(!db.sorular.gun[d].length)delete db.sorular.gun[d];persist();tazele()}
// Gelinen günler Sarkaç izini besler.
function gunIsle(){db.gunler??={};db.gunler[bugun()]=1}
