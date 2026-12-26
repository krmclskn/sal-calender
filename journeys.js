// Each step: title, minutes, materials, action, evidence, sample.
const programs=[
 [0,'Masadan İlk Adıma',[
 ['Fikrini tek cümleye indir',10,'Kâğıt ve kalem','Kimin nerede takıldığını yaz. Çözümü söylemeden sorunu tarif et.','Kullanıcı ve engel','Atölye arayan öğrenciler boş saatleri öğrenmek için üç kişiye yazıyor.'],
 ['Üç kişiyle konuş',30,'Üç kısa görüşme','En son ne zaman oldu, ne yaptın, ne kadar sürdü diye sor. İsim kaydetme.','Üç farklı davranış','Biri mesaj attı, biri kapıya gitti, biri vazgeçti.'],
 ['Yedi günlük deneme',15,'Takvim','Bir ekip arkadaşıyla tek varsayım seç. Sonucu hangi sayıyla ölçeceksin?','İş bölümü, süre ve ölçüt','Ben saatleri toplayacağım, ekip arkadaşım tabloyu paylaşacak. Bir haftada beş kişi tekrar bakarsa sürdüreceğiz.']]],
 [1,'Yeşil Çekirdekten Son Deme',[
 ['Yeşil çekirdek',20,'100 g yeşil çekirdek, açık renk tepsi, tartı','Çekirdekleri tek kat yay. Renk ve biçime göre ayır. Kusur örneklerini sorumluyla karşılaştır.','Bulduğun üç kusur ve tek cümlelik gözlem','Kırık, delik, kararmış. Kırık parçaları tek kat yayıp ayırmak kolaylaştı.'],
 ['Kavurma',25,'Kronometre, gözlem kâğıdı','Makineyi yalnızca yetkili kişi kullanır. Gösterilen alandan izle. Sararma, kahverengileşme ve ilk çatlamayı ayrı ayrı zamanla.','Süre, renk ve ses notun','04.20 sarı, 07.10 kahverengi, 08.35 ilk çıtırtı. Bu süreler bu partiye ait.'],
 ['Kör tadım',20,'A ve B kodlu iki fincan, su','Aynı çekirdeğin iki kavrumunu etiketleri görmeden tat. İkisini de ılıyınca tekrar karşılaştır. Etiketleri not aldıktan sonra aç.','Hangi fincanı neden seçtin?','B’yi seçtim. Ilıyınca belirginleşen meyve tadı A’da yoktu.'],
 ['Öğütme',25,'Değirmen, filtre, tartı, aynı kahve','İki demlemede suyu, kahve miktarını ve döküşü sabit tut. Yalnızca öğütümü değiştir. Akış süresini ölç.','İnce ve kalın öğütüm arasındaki fark','İnce 3.20, kalın 2.30 sürdü. İnce olanın bitişi daha kuruydu.'],
 ['Son dem',30,'Demleyici, filtre, iki fincan, tartı','Kahve ve su miktarını, sıcaklığı, öğütümü ve süreyi yaz. İki kişiye servis et. Birinden ilk yudumunu anlatmasını iste.','Reçete ve bir misafirin yorumu','20 g kahve, 320 g su, 92 °C, orta öğütüm, 3 dakika. Misafir fincan soğudukça tatlılığın arttığını söyledi.']]],
 [2,'Bir Kuralla Oyun Yap',[
 ['Kuralı kur',10,'Kâğıt, kalem','Bir kazanma koşulu ve tek hamle tanımla.','Tek cümlelik kural','Sırayla bir ya da iki nokta sil, son noktayı silen kazanır.'],
 ['İki oyuncuya ver',15,'İki oyuncu','Kuralı okut. Açıklama yapmadan ilk duraksamayı izle.','Gözlenen iki hamle','İlk oyuncu iki nokta sildi, ikincisi sıra kendisinde mi diye sordu.'],
 ['Bir şeyi değiştir',10,'İkinci taslak','Tek bir kural veya işaret değiştirip tekrar denet.','Önce ve sonra','Sıra oku ekledim. İkinci turda soru gelmedi.']]],
 [3,'İlk Küçük Araç',[
 ['Bir işi seç',10,'Claude Code rehberi','Rehberdeki planlama adımını oku. Örnek kayıtlarla elle yapılan bir işi tanımla.','Girdi ve beklenen çıktı','A, B, A listesinden iki benzersiz kayıt.'],
 ['Aracı yaz',25,'Yerel deneme klasörü','Claude Code ile yalnızca örnek girdiyi işleyen küçük bir betik oluştur. Değişiklikleri oku ve çalıştır.','Komut ve sonuç','node say.mjs çalışınca 2 yazdı.'],
 ['Sınırları dene',10,'Üç test girdisi','Boş, tekrarlı ve tek kayıtlı listeyle çalıştır.','Çalışan kod ve üç sonuç','const say = a => new Set(a).size. Sonuçlar 0, 2 ve 1.']]]
]
for(const [c,title,task,proof,sample] of [
 [0,'Eksik Kişi','İhtiyaç duyduğun beceriyi yaz. Başka bölümden biriyle eşleş ve bir işi paylaş.','Beceri, bölüm ve ilk ortak iş','Endüstriyel tasarımdan biriyle karton prototipi hazırlayacağız.'],
 [0,'3 Kişiyle Konuş','Üç kişiye son yaşadığı sorunu sor. Yanıtları isimsiz karşılaştır.','Ortak sorun ve bir istisna','İki kişi sıra bekledi. Diğeri erken gelerek çözdü.'],
 [0,'İlk Kullanıcını Bul','Ekip dışından birine denemeyi ver. Yardım etmeden gözlemle.','İlk takıldığı yer','Filtreyi bulamadı, aramayı kullandı.'],
 [0,'Fikrini 60 Saniyede Anlat','Sorun, deneme ve beklediğin katkıyı bir dakikada anlat.','Dinleyicinin sorusu ve yeni cümlen','Kimin için diye sordu. İlk sınıfları hedeflediğimizi ekledim.'],
 [1,'İlk kez gelen biri için demleme kartı yaz','Bir yöntem seç. İlk kez deneyen biri için üç kısa adım yaz.','Üç adım ve ölçüler','15 g tart. Filtreye al. Toplam 240 g suyu üç döküşte ekle.'],
 [2,'Nerede takıldın?','Son Sinyal’i oyna. Tek bir anı seç.','Beklediğin ve gerçekleşen','İkinci odada kapının açılmasını bekledim, ışık söndü.'],
 [3,'Bir Kulübün İşini Kolaylaştır','Tekrarlanan bir işi bul. Örnek verilerle küçük bir çözüm yap.','Önce, sonra ve çalışan örnek','İsimleri elle sayıyorduk. Tekrarsız kayıt sayan formül 12 sonuç verdi.']
])programs.push([c,title,[[title,15,'Not defteri',task,proof,sample]]])
const specFor=([c,title,steps])=>[title,steps.length>1?'Eğitim':'Görev',steps.reduce((a,b)=>a+b[1],0)+' dk',0,0,steps[0][3],steps.map(x=>x[0]).join('|'),steps[0][4],c]
function courseList(c){
 const block=type=>programs.map(([owner,t,s],j)=>owner===c&&(s.length>1)===type?btn(`<strong>${t} ↗</strong><br>${db.entries[j+12]?.history?.length||0}/${s.length} adım · ${specFor(programs[j])[2]}`,'detail('+(j+12)+')'):'').join('')
 return '<h2>Eğitimler</h2>'+block(true)+'<h2>Görevler</h2>'+block(false)
}
function journey(q){
 const [c,title,steps]=programs[q-12],x=db.entries[q],history=x?.history||[],n=history.length,done=n===steps.length
 const [label,min,gear,action,proof,sample]=steps[Math.min(n,steps.length-1)]
 show(title,`<small class="orange">${teamNames[c]} · Örnek · ${n}/${steps.length}</small>
 ${steps.map(([name],i)=>`<p>${i<n?'✓':i===n?'→':freeLab?'○':'🔒'} ${name}${i<n?'<br>'+safe(history[i].note):''}</p>`).join('')}
 ${freeLab&&steps.length>1?'<details><summary>Tüm adımları incele</summary>'+steps.map(([name,time,materials,task,proof,sample])=>'<h3>'+name+'</h3><p>'+time+' dk · '+materials+'</p><p>'+task+'</p><p>Teslim · '+proof+'</p><p>Örnek · '+sample+'</p>').join('')+'</details>':''}
 ${done?'<h2>✓ Tamamlandı</h2>'+(q===13?btn('Yeni gelenlere demleme göster · Açık tadıma katıl','sessionView(1)'):'')+(freeLab?btn('Yeniden başlat','again('+q+')'):''):`<h2>${label}</h2><p>${min} dk · ${gear}</p><p>${action}</p>
 ${c===3?btn('Claude Code rehberi ↗','modal.close();openCode()'):c===2&&steps.length===1?btn('Son Sinyal ↗',"location.href='/son-sinyal.html'"):''}
 <p><b>Teslim</b> · ${proof}</p><div class="box">Örnek teslim<br>${sample}</div><p>Onaylayan · ${clubsLive[c][5]} (örnek sorumlu)</p>
 ${!x?btn('Quest’e katıl','join('+q+')','action'):x.status==='pending'?'<p>Onay bekliyor · '+safe(x.note)+'</p>'+btn('Test paneli','labPanel()'):`<form onsubmit="submitQuest(event,${q})">${x.feedback?'<p>Düzeltme · '+safe(x.feedback)+'</p>':''}<textarea name="note" required maxlength="1500" placeholder="Teslimini yaz">${safe(x.draft||'')}</textarea><p id="error"></p><button class="action">Onaya gönder</button></form>`}`}
 ${btn(teamNames[c]+' ↗','hub('+c+')')}`)
 if(modal.querySelector('textarea'))modal.querySelector('textarea').oninput=e=>{x.draft=e.target.value;persist()}
}
function approveStep(x){
 const [c,title,steps]=programs[x.quest-12],course=steps.length>1
 ;(x.history??=[]).push({note:x.note,date:new Date().toISOString(),user:db.id,club:c,approvedBy:clubsLive[c][5]})
 x.feedback=x.draft=''
 if(x.history.length<steps.length){x.status='active';x.note='';return}
 x.status='done';x.approved=new Date().toISOString()
 record('q'+x.quest,title,db.rates[course?'course':'task'],0,c,db.rates[course?'clubCourse':'clubTask'])
}
function ongoing(){
 const item=Object.values(db.entries).find(x=>x.status!=='done')
 const guide=Object.entries(guides).find(([k,[,n]])=>{const s=JSON.parse(db.kv[k]||'{}');return s.joined&&s.done.length<n})
 return (item?btn('Devam et · '+safe(catalog[item.quest][0]),'detail('+item.quest+')'):'')+(guide?btn('Kaldığın yer · '+guide[1][0],guide[1][2]):'')+(typeof contestList==='function'?contestList(-1):'')
}
