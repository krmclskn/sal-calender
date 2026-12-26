const competitions=[
 ['Kampüste 15 Saniye','Örnek Marka × SAL','İTÜ’de gerçek bir ana bir ürün yerleştir. Ana görsel ve 15 saniyelik dikey video üret. Ücretsiz bir araç kullanabilir veya MekanSAL ortak kullanım saatini seçebilirsin.','Ana görsel ve video bağlantıları, araçlar ve sürecini anlatan üç cümle','1. 3000 TL · 2. 2000 TL · 3. 1000 TL (örnek)','Fikir|Anlatım|Görsel tutarlılık|Markaya uygunluk',[40,25,20,15],['salGuidePhoto','salGuideVideo','rights']],
 ['Dokuzuncu Damga','SAL','MekanSAL kartını dokuz damga ve hediye durumu tek bakışta okunacak şekilde tasarla.','Boş, sekiz damgalı ve hediye kazanılmış kartların bağlantısı ve kısa tasarım notu','Bir ay seçilebilir kart teması','Okunabilirlik|SAL uyumu|Özgünlük',[40,35,25],[]],
 ['Yedi Günde İlk Adım','Hamle','İki veya üç kişiyle yedi gün içinde küçük bir deneme yap. Ekip dışından birine denet.','Ekip sayısı, deneme bağlantısı, gözlem ve sonraki adım','Mentor görüşmesi ve MekanSAL’da sunum','Gerçek deneme|Kanıt|Öğrenme',[40,35,25],['hamle']]
]
const rightsSteps=[
 ['Haklar','Görsel, ses ve yazı tipi için kullanım iznini kontrol et. Kaynağı ve izin kapsamını kaydet.','Kendi çekimimi veya kullanımına izin verilen malzemeyi seçtim.'],
 ['Kişiler','Tanımlanabilir yüz ve sesler için kullanım amacını açıklayıp izin al. İzin yoksa kişiyi çıkar veya tanınmaz hale getir.','Görünen ve duyulan kişilerin izinlerini kontrol ettim.'],
 ['Doğru etiket','Üretilen sahneleri ve kullanılan aracı açıkla. Örneğin “Ürün fotoğrafı bana ait. Arka plan yapay zekâ ile üretildi.”','İçerik etiketimi hazırladım.']
]
function rightsLesson(){
 const x=JSON.parse(db.kv.rights||'{"done":[]}'),i=x.done.length
 show('AI ile üretirken: haklar, kişiler ve doğru etiket',`<p>${i}/3 · 6 dk</p>${rightsSteps.map(([t,p,b],j)=>j<=i||freeLab?`<h3>${t}</h3><p>${p}</p>${x.done.includes(j)?'✓ '+b:btn(b,'markRights('+j+')','action')}`:'').join('')}${i===3&&freeLab?btn('Yeniden başlat','markRights(-1)'):''}${btn('Yarışmaya dön','contest(0)')}`)
}
function markRights(i){
 const x=JSON.parse(db.kv.rights||'{"done":[]}')
 x.done=i<0?[]:[...new Set(x.done.concat(i))]
 writeLab('rights',JSON.stringify(x));saveView();rightsLesson()
}
function requirements(i){
 return competitions[i][7].map(k=>{
 if(k==='hamle')return ['Masadan İlk Adıma',db.entries[12]?.history?.length||0,3,'journey(12)']
 const [t,n,f]=guides[k]
 return [t,JSON.parse(db.kv[k]||'{}').done?.length||0,n,f]
 })
}
function contestReady(i){return freeLab||requirements(i).every(([,x,n])=>x===n)}
function contestList(c){
 if(c!==0&&c!==-1)return ''
 const i=c===0?2:0
 return '<h2>'+(c===0?'Yarışma':'Öne çıkan yarışma')+'</h2>'+contestCard(i)
}
function contestCard(i){
 const [t,a]=competitions[i]
 return btn(`<small class="orange">${a} · Örnek</small><br><strong>${t} ↗</strong><br>${db.apps?.[i]?.status||(contestReady(i)?'Başvuru açık':'Eğitim şartı var')}`,'contest('+i+')')
}
function contest(i){
 db.apps??={};db.deadlines??=competitions.map((_,j)=>dayOffset(21+7*j));persist()
 const [title,owner,topic,proof,award,criteria,weights]=competitions[i],x=db.apps[i],req=requirements(i),ready=contestReady(i),jury=db.role===4,closed=db.strict&&today()>db.deadlines[i]
 const rubric=criteria.split('|').map((k,j)=>k+' '+weights[j])
 let body=''
 if(jury){
 body=x?.status==='Jüride'?`<div class="box">Eser #0${i+1}<p>${safe(x.work)}</p></div><form onsubmit="judge(event,${i})">${rubric.map((r,j)=>`<label>${r}<input type="number" min="0" max="${weights[j]}" required name="r${j}"></label>`).join('')}<textarea required name="feedback" placeholder="Güçlü yan ve geliştirme önerisi"></textarea><select name="place"><option>Derece dışı</option><option>Birinci</option>${i===0?'<option>İkinci</option><option>Üçüncü</option>':''}</select><button class="action">Sonucu kaydet</button></form>`:'<p>Değerlendirme bekleyen eser yok.</p>'
 }else if(!x){
 body=(req.length?`<p>${req.filter(([,n,m])=>n===m).length}/${req.length} eğitim tamamlandı</p>${req.map(([t,n,m,f])=>btn(t+' · '+n+'/'+m+' ↗','modal.close();'+f)).join('')}`:'<p>Herkese açık</p>')+(closed?'<p>Başvuru süresi doldu.</p>':ready?btn('Başvur','applyContest('+i+')','action'):'<button class="action" disabled>🔒 Başvur · Önce eğitimleri tamamla</button>')
 }else{
 body=`<h3>${x.status}</h3>`
 if(x.status==='Taslak')body+=`<form onsubmit="event.preventDefault();sendWork(${i})">${i===2?'<label>Ekip büyüklüğü<select onchange="db.apps[2].size=+this.value;persist()"><option>2</option><option '+(x.size===3?'selected':'')+'>3</option></select></label>':''}
 <label>${proof}<textarea required minlength="15" name="work" oninput="db.apps[${i}].work=this.value;persist()" placeholder="İsim ekleme. Eseri ve açıklamayı paylaş.">${safe(x.work)}</textarea></label>
 <p>Taslağın bu cihazda kaydedilir.</p>${i===0?`<label><input type="checkbox" ${x.consent?'checked':''} onchange="db.apps[0].consent=this.checked;persist()"> Markanın bu eseri kampanya paylaşımında kullanmasına ayrıca izin veriyorum. İsteğe bağlı.</label>`:''}
 <button class="action" ${ready&&!closed?'':'disabled'}>Teslim et</button></form>${x.feedback?safe(x.feedback):''}`
 else body+=`<p>${safe(x.work)}</p>`
 if(x.status==='Uygunluk kontrolü'&&db.role===3)body+=btn('Uygun · Jüriye gönder','reviewWork('+i+',true)','action')+btn('Düzeltme iste','reviewWork('+i+',false)')
 if(x.status==='Sonuç')body+=`<details open><summary>Sonucu gör</summary><p>${safe(x.place)} · ${x.score}/100</p><p>${safe(x.feedback)}</p></details>`
 if(freeLab&&db.role===0)body+=btn('Yeniden başlat','delete db.apps['+i+'];saveView();contest('+i+')')
 }
 show(title,`<small class="journeyTag">${owner} · Örnek · Son gün ${formatDay(db.deadlines[i])}</small><p class="brief">${topic}</p><p><b>Teslim</b> · ${proof}</p><p>Şart · ${req.map(r=>r[0]).join(' + ')||'Herkese açık'}</p><p>Jüri · Örnek tasarımcı ve topluluk temsilcisi<br>${rubric.join(' · ')}</p><p class="reward"><b>Ödül</b> · ${award}</p><p>${['Ayrı izin olmadan yalnızca değerlendirme.','Kazanan tema bir ay SAL içinde kullanılır.','Demo yalnızca jüri ve sunum için.'][i]}</p>${body}${btn('Test paneli','labPanel()')}`)
}
function applyContest(i){
 if(contestReady(i)&&!db.apps[i])db.apps[i]={work:'',status:'Taslak',date:today(),user:db.id,club:i===2?0:null,size:2}
 saveView();contest(i)
}
function sendWork(i){
 const x=db.apps[i]
 if(!contestReady(i)||x.status!=='Taslak'||x.work.trim().length<15)return
 x.status='Uygunluk kontrolü';x.submitted=today();saveView();contest(i)
}
function reviewWork(i,ok){
 const x=db.apps[i]
 if(db.role!==3||x.status!=='Uygunluk kontrolü')return
 x.feedback=ok?'':prompt('Düzeltme notu')||'Teslim biçimini kontrol et.'
 x.status=ok?'Jüride':'Taslak';x.approved=ok?today():null;saveView();contest(i)
}
function judge(ev,i){
 ev.preventDefault()
 const x=db.apps[i],f=new FormData(ev.target)
 if(db.role!==4||x.status!=='Jüride')return
 x.score=competitions[i][6].reduce((a,b,j)=>a+Number(f.get('r'+j)),0)
 x.place=f.get('place');x.feedback=f.get('feedback');x.status='Sonuç';x.judged=today();saveView();contest(i)
}
for(const [id,rule] of Object.entries(db.rules||{}))competitions[id][7]=rule
function contestSettings(i=0){
 if(db.role!==3)return
 const keys=['salGuidePhoto','salGuideVideo','rights','hamle','salGuideCode','salGuideScience','salGuideCowork']
 db.deadlines??=competitions.map((_,j)=>dayOffset(21+7*j))
 show('Yarışma ayarları',`<select onchange="contestSettings(+this.value)">${listOptions(competitions.map(x=>x[0]))}</select>
 <form onsubmit="saveContestSettings(event,${i})"><label>Başvuru son günü<input name="deadline" type="date" required value="${db.deadlines[i]}"></label><h3>Ön şartlar</h3>
 ${keys.map(k=>`<p><label><input type="checkbox" name="rule" value="${k}" ${competitions[i][7].includes(k)?'checked':''}> ${k==='hamle'?'Masadan İlk Adıma':guides[k][0]}</label></p>`).join('')}
 <button class="action">Ayarları kaydet</button></form>`)
 modal.querySelector('select').value=i
}
function saveContestSettings(ev,i){
 ev.preventDefault()
 if(db.role!==3)return
 const f=new FormData(ev.target)
 db.deadlines[i]=f.get('deadline')
 db.rules??={}
 db.rules[i]=competitions[i][7]=f.getAll('rule')
 saveView();contest(i)
}
