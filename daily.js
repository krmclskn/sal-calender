const weekQuestions=[
 ['Bugün kampüste neye vaktin var?','Öğrenmek|Tanışmak|Üretmek|Sadece kahve','Bugünün açık masalarını planlamak için.'],
 ['Birine 20 dakikada ne öğretebilirsin?','Kod|Demleme|Tasarım|Sunum','Kısa atölyelerin konusunu seçmek için.'],
 ['Bir etkinliğe tek başına gitmeni ne kolaylaştırır?','Karşılama|Küçük grup|Açık program','İlk kez gelenleri daha rahat karşılamak için.'],
 ['Hangi işte ekip arkadaşı arıyorsun?','Yazılım|Tasarım|Araştırma|İçerik|Aramıyorum','Ekip buluşmalarını planlamak için.'],
 ['Atölye sana en çok ne zaman uyar?','Sabah|Öğlen|Akşam','Atölye saatlerini seçmek için.'],
 ['Bu ay hangi topluluğun masasına oturmak isterdin?',teamNames.slice(0,4).join('|'),'Açık masalara yer ayırmak için.'],
 ['Hiç yapmadığın ama denemek istediğin şey ne?','Oyun tasarımı|Kavurma|Prototip|Sahne','Başlangıç eğitimlerini seçmek için.']
]
function dailyData(){
 const key=today()
 db.answers??={}
 return db.planned?.[key]||weekQuestions[new Date(key).getUTCDay()]
}
function answerDay(i){
 const [q,s]=dailyData(),day=today()
 if(db.answers[day]!=null||!s.split('|')[i])return
 db.answers[day]={q,value:s.split('|')[i]}
 record('day'+day,'Günün sorusu',Object.keys(db.ledger).some(k=>k.startsWith('day'))?db.rates.daily:db.rates.first)
 saveView()
}
function removeDay(day,retry=false){
 delete db.answers[day]
 if(retry&&!db.strict)delete db.ledger['day'+day]
 saveView();modal.close()
}
function totals(){
 const [,s]=dailyData(),options=s.split('|'),a=db.answers[today()]
 if(!a)return ''
 const counts=options.map((v,i)=>(db.planned?.[today()]?0:[6,4,3,2,1][i]||0)+Number(a.value===v))
 const n=counts.reduce((a,b)=>a+b)
 return n<10?'<p>Henüz az kişi yanıtladı.</p>':'<p>Örnek sonuçlar · '+n+' yanıt</p>'+options.map((x,i)=>`<p>${safe(x)} · % ${Math.round(counts[i]*100/n)}</p><progress max="${n}" value="${counts[i]}"></progress>`).join('')
}
function answerHistory(){
 show('Yanıtlarım',`<p>Yalnızca sen görebilirsin. Yanıtı silince aynı gün ikinci bir puan verilmez.</p>
 <label><input type="checkbox" ${db.opt?'checked':''} onchange="db.opt=this.checked;persist()"> Yanıtlarımı bana öneri sunmak için kullan</label>
 ${Object.entries(db.answers||{}).map(([k,x])=>`<p>${k} · ${safe(x.q)}<br>${safe(x.value)}</p>${btn('Yanıtı sil',"removeDay('"+k+"')")}`).join('')||'<p>Henüz yanıtın yok.</p>'}`)
}
function questionCard(){
 const [q,s,why]=dailyData(),key=today(),a=db.answers[key],first=!Object.keys(db.ledger).some(k=>k.startsWith('day'))
 return `<div class="box"><small class="orange">GÜNÜN SORUSU · ${formatDay(key)} · ÖRNEK</small>
 <h3>${safe(q)}</h3>${a?`<p>Yanıtın · ${safe(a.value)}</p><details open><summary>Sonucu gör</summary>${totals()}</details>${freeLab?btn('Yeniden başlat',"removeDay('"+key+"',true)") :''}`:db.skip===key?btn('Soruyu aç','db.skip=null;saveView()'):`<div style="display:flex;gap:7px;flex-wrap:wrap">${s.split('|').map((x,i)=>btn(safe(x),'answerDay('+i+')','pill')).join('')}</div><p>${db.ledger['day'+key]?'Bugünkü puan kaydedildi.':'+'+(first?db.rates.first:db.rates.daily)+' kişisel puan'} · ${btn('Bugün geç',"db.skip=today();saveView()",'pill')}</p>`}
 <details><summary>Neden soruyoruz?</summary><p>${safe(why)} Kişisel yanıtın gizli kalır.</p></details>
 <details><summary>Yanıtlarınızla ne değişti?</summary><p>Bu hafta · Örnek. Tek başına gelenler için Fikir Masası’na bir tanışma turu ekledik.</p></details>
 ${btn('Yanıtlarım ve izinler','answerHistory()','pill')}</div>`
}
function starter(){
 show('İlk masanı aç',`<p>${sumLab('points')} kişisel puan · Başlangıç görevlerinden toplam 10 puan kazanabilirsin.</p>
 ${['Beceri ve merak kartı · +5','Masayı planla · +2'].map((t,i)=>db.ledger['start'+i]?'<p>✓ '+t+'</p>':`<form onsubmit="event.preventDefault();if(!this.note.value.trim())return;db['start'+${i}]=this.note.value;record('start'+${i},'${t}',${i?2:5});saveView();starter()"><label>${t}<textarea name="note" required placeholder="${i?'Hangi işi yapacaksın? Kaç yer açık?':'Ne yapabiliyorsun? Neyi merak ediyorsun?'}"></textarea></label><button class="action">Kaydet</button></form>`).join('')}
 ${btn('Kampüsün nabzı · İlk günlük yanıt +'+db.rates.first,'go(0)')}${btn('Etkinlik aç','eventForm()')}`)
}
function settingsLab(){
 if(db.role!==3)return
 const names=['Eğitim','Görev','İlk yanıt','Günlük yanıt','Katılım','Düzenleyen','Açık masa bedeli','Kapalı masa bedeli','Topluluk · Katılım','Topluluk · Etkinlik','Topluluk · Görev','Topluluk · Eğitim']
 show('Yönetim',`<form onsubmit="event.preventDefault();db.planned??={};db.planned[this.day.value]=[this.q.value,this.opts.value,this.why.value];saveView();modal.close()"><h3>Soru planla</h3><input type="date" name="day" min="${today()}" value="${dayOffset(1)}" required><input name="q" required placeholder="Soru"><input name="opts" required placeholder="Seçenekleri | ile ayır"><input name="why" required placeholder="Neden soruyoruz?"><button class="action">Planla</button></form>
 <details><summary>Puan kurallarını düzenle</summary><form onsubmit="event.preventDefault();for(const [k,v] of new FormData(this))db.rates[k]=+v;saveView();modal.close()">${Object.entries(db.rates).map(([k,v],i)=>`<label>${names[i]}<input name="${k}" value="${v}" required type="number" min="0"></label>`).join('')}<button class="action">Kaydet</button></form></details>`)
}
