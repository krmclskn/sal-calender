const clubsLive=[
 ['Hamle','Girişimcilik ekosistemi','Bir fikir ya da beceriyle gel. Ekibini bul, ilk denemeni yap.','Fikir Masası',10,'Deniz','Fikrini veya katkı sunabileceğin beceriyi anlat. İki ya da üç kişilik bir ekip kurup ilk denemeyi seçin.','#ff582d'],
 ['İTÜ Kahve Kulübü','Kulüp','Çekirdekten fincana kahveyi birlikte öğren.','Aynı çekirdek, iki sıcaklık',5,'Ece','İki fincanı kodlayıp tat. Sıcaklık değiştiğinde ne fark ettin?','#f4eedb'],
 ['Spatial Games','Oyun şirketi','Yeni oyunları dene ve ilk oyuncu deneyimini şekillendir.','Test Masası',5,'Can','Son Sinyal’i birlikte oyna. Nerede duraksadığını tasarımcıya göster.','#c5afff'],
 ['ITU ACM Student Chapter','Kulüp','Kampüsteki gerçek ihtiyaçlar için küçük yazılımlar geliştir.','Hata Masası',10,'Ada','Hatanı kişisel verilerden arındır. Birlikte yeniden üretip çözümü deneyeceğiz.','#c5ed96']
]
const venues={Atölye:16,Amfi:60,Salon:32}
const safe=x=>escapeText(x).replaceAll('"','&quot;').replaceAll("'","&#39;")
const btn=(s,fn,c='box')=>`<button type="button" class="${c}" onclick="${fn}">${s}</button>`
const saveView=()=>{persist();render()}
const dayOffset=n=>new Date(Date.parse(today())+86400000*n).toISOString().slice(0,10)
const formatDay=d=>new Date(d+'T12:00').toLocaleDateString('tr',{day:'numeric',month:'short',weekday:'short'})
const listOptions=arr=>arr.map((v,i)=>`<option value="${i}">${v}</option>`).join('')
const teamNames=clubsLive.map(c=>c[0]).concat('Bireysel','Diğer kulüp')
const clubName=e=>e.other||teamNames[e.c]
function initEvents(){
 db.follow??=[]
 if(db.events){seedFocus();return}
 db.events=clubsLive.map(([name,,,title,limit,,task],c)=>({c,title,limit,task,date:dayOffset(c+1),start:'17:30',end:'18:30',venue:'Atölye',team:3,status:'Onaylandı',host:'demo'+c,res:[],visits:[]}))
 clubsLive.forEach((c,i)=>{
 const e={...db.events[i],date:dayOffset(-Math.min(i,+today().slice(-2)-1)),past:true,visits:['a','b','c','d'].slice(i),res:[]}
 db.events.push(e);settle(db.events.length-1)
 })
 seedFocus()
 persist()
}
function seedFocus(){
 if(db.focusExample)return
 const e={c:5,other:'Örnek ekip',title:'Sesli rehber provası',date:dayOffset(2),start:'11:00',end:'12:00',limit:0,team:4,venue:'Atölye',task:'İlk bölümün provasını kaydet.',output:'Üç dakikalık rehber',benefit:'Yeni üyelere sesli karşılama',status:'Onaylandı',host:'pilot-team',visits:[],res:[]}
 if(!overlap(e))db.events.push(e)
 db.focusExample=true;persist()
}
function settle(i){
 const e=db.events[i],n=e.visits.length,r=db.rates,c=e.c<4?e.c:null
 if(!n){delete db.ledger['host'+i];return}
 record('host'+i,e.title,e.host===db.id?r.host:0,0,c,c==null?0:r.clubHost)
 const row=db.ledger['host'+i]
 row.user=e.host;row.date=e.date;row.score=c==null?0:row.score-(row.extra||0)+(row.extra=Math.min(10,n*r.clubVisit))
}
function clubStats(c){
 const all=db.events.filter(e=>e.c===c&&e.visits.length&&e.date.startsWith(today().slice(0,7))).sort((a,b)=>b.date.localeCompare(a.date))
 const rows=Object.values(db.ledger).filter(x=>x.club===c)
 return {all,rows,total:rows.reduce((n,x)=>n+x.score,0),date:all[0]?.date||'',count:all.reduce((n,x)=>n+x.visits.length,0)}
}
function lineup(){
 return '<section class="hub"><small>AKTİF TOPLULUKLAR · ÖRNEK</small><h2>Bu ay SAL’da</h2>'+clubsLive.map((v,c)=>({...clubStats(c),c})).sort((a,b)=>b.date.localeCompare(a.date)).map(({all,total,date,count,c})=>btn(`<strong>${teamNames[c]} ↗</strong><br>${all.length} etkinlik · ${count} dış katılımcı · ${total} puan<br>Son etkinlik · ${date?formatDay(date):'Henüz yok'}`,'hub('+c+')')).join('')+'</section>'
}
const canEditClub=c=>Number.isInteger(c)&&!!clubsLive[c]&&(db.role===3||db.role===5+c)
function hub(c){
 const [name,type,desc,,,owner,,color]=clubsLive[c],{rows,all,total}=clubStats(c)
 const logo=c===2?'<img class="studioLogo" src="/spatial.jpg" alt="Spatial Games">':c?safe(name):'<span class="hamMark" role="img" aria-label="Hamle"></span>'
 modal.close();page=0
 main.innerHTML=`<div class="hub"><header>${btn('← Topluluklar','openClubs()','pill')}${btn('SAL','go(0)','pill')}</header>
 <div class="hubHero" style="background-color:${color}"><span class="heroArt">${motif(c)}</span><small class="tag">${type} · Örnek</small><h1>${logo}</h1><p>${desc}</p>

 ${btn(db.follow.includes(c)?'✓ Takip ediyorsun':'＋ Takip et','followHub('+c+')','pill')}</div>
 <details><summary>${total} Topluluk Puanı · Hareketler</summary>${rows.map(x=>`<p>${safe(x.label)} · +${x.score}</p>`).join('')}</details>
 ${invitationRail(c)}
 ${canEditClub(c)?btn("Bültene ekle","bulletinEditor("+c+")","action"):""}
 ${bulletin(c)}
 ${c===0?`<div class="teamPaths">${btn('Ekibe katıl','teamBoard()','tab')}${btn('Fikir paylaş','projectForm()','tab')}</div>${ownerLink()}${teamShelf()}${db.hamle?hamleFlow():''}`:''}

 ${typeof courseList==='function'?courseList(c):''}

 ${db.custom.map((item,j)=>item[8]===c?btn(safe(item[0]),'detail('+(12+programs.length+j)+')'):'').join('')}
 <details><summary>Son hareketler</summary>${all.map(e=>`<p>${formatDay(e.date)} · ${safe(e.title)} buluşmasına dışarıdan ${e.visits.length} kişi katıldı.</p>`).join('')}
 <p>Örnek sorumlu · ${owner}</p></details>
 <h2>Keşfet’ten devam et</h2>${[btn('Claude Code · İlk prototipini geliştir ↗','openCode()')+btn('ACM · Hata Masası ↗','sessionView(3)'),btn('AI ile ürün fotoğrafı çekmek ↗','openGuide()'),btn('Son Sinyal’i oyna ↗',"location.href='/son-sinyal.html'"),btn('MCP 1 · Protokol ↗','openMcp(0)')][c]}</div>`
 if(!c&&document.querySelector('#hamleFlow select'))document.querySelector('#hamleFlow select').value=db.hamle?.need||0
 draw();scrollTo(0,0)
}
function followHub(c){db.follow=db.follow.includes(c)?db.follow.filter(i=>i!==c):db.follow.concat(c);persist();hub(c)}
const seats=e=>new Set([...e.res,...e.visits]).size
function eventList(c=-1,publicOnly=false){
 return db.events.map((e,i)=>({e,i})).filter(({e})=>!e.past&&(c<0||e.c===c)&&(publicOnly?e.status==='Onaylandı'&&e.limit>0&&eventPhase(e)!==2:e.status==='Onaylandı'||db.role===3||e.host===db.id)).sort((a,b)=>a.e.date.localeCompare(b.e.date)).map(({e,i})=>btn(`${cover(e,true)}<small class="orange">${safe(clubName(e))} · ${safe(e.status)}</small><br><strong>${safe(e.title)}</strong><br>${formatDay(e.date)} · ${e.start} · ${e.limit?seats(e)+'/'+e.limit+' dolu':'Kapalı çalışma'}`,'sessionView('+i+')')).join('')
}
const overlap=e=>db.events.some(x=>x!==e&&x.status!=='Reddedildi'&&x.date===e.date&&x.venue===e.venue&&x.start<e.end&&x.end>e.start)
function codeFor(i,t=Date.now()){
 const e=db.events[i],slot=Math.floor(t/300000)
 e.codes??={}
 if(!e.codes[slot]){e.codes[slot]=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);persist()}
 return e.codes[slot]
}
function checkIn(i,id,code){
 const e=db.events[i]
 if(e.status!=='Onaylandı'||!e.limit)return 'Dış katılıma kapalı.'
 if(eventPhase(e)!==1)return eventPhase(e)===0?'Etkinlik henüz başlamadı.':'Kodun süresi doldu.'
 if(code!==codeFor(i))return Object.values(e.codes).includes(code)?'Kodun süresi doldu.':'Kod yanlış.'
 if(e.host===id||id===db.id&&db.role===1)return 'Ekip üyeleri dış katılımcı sayılmaz.'
 if(e.visits.includes(id))return 'Katılımın zaten kaydedildi.'
 if(!e.res.includes(id)&&seats(e)>=e.limit)return 'Kontenjan doldu.'
 e.visits.push(id)
 if(id===db.id){e.visitDay=today();record('visit'+today(),'İlk katılım',db.rates.visit)}
 settle(i);persist();return 'Katılımın kaydedildi.'
}
function reserve(i){
 const e=db.events[i]
 if(e.res.includes(db.id))e.res=e.res.filter(x=>x!==db.id)
 else if(seats(e)<e.limit)e.res.push(db.id)
 saveView();sessionView(i)
}
function exampleEvent(i,k){
 const e=db.events[i]
 if(k===2){db.events.push({...e,title:e.title+' · İkinci buluşma',date:today(),host:'other',past:true,res:[],visits:['demo'],codes:{}});settle(db.events.length-1)}
 else if(k===1){while(seats(e)<e.limit)e.res.push(crypto.randomUUID())}
 else if(seats(e)<e.limit){e.visits.push(crypto.randomUUID());settle(i)}
 saveView();sessionView(i)
}
function correctVisit(i){
 const e=db.events[i],reason=modal.querySelector('textarea').value.trim()
 if(!reason||!e.visits.length||db.role!==3)return
 const id=e.visits.pop()
 ;(e.fixes??=[]).push({reason,id,date:new Date().toISOString()})
 if(id===db.id&&!db.events.some(x=>x.visitDay===e.visitDay&&x.visits.includes(id)))delete db.ledger['visit'+e.visitDay]
 settle(i);saveView();sessionView(i)
}
let labTimer
function sessionView(i,message=''){
 clearInterval(labTimer)
 const e=db.events[i],ok=e.status==='Onaylandı',mine=e.visits.includes(db.id)
 show(safe(e.title),`${e.limit?cover(e):""}<small class="eventTag">${e.limit?'Deneyim':'Fokus'} · ${e.status}</small><p>${safe(clubName(e))} · ${e.venue}<br>${formatDay(e.date)} · ${e.start}–${e.end}</p><p>${safe(e.task)}</p>
 ${e.output?'<p>'+(e.limit?'İlk adım':'Katkı')+' · '+safe(e.welcome||e.benefit)+'</p><p>Çıktı · '+safe(e.output)+'</p>':''}
 <strong>${e.team} ekip · ${e.limit?seats(e)+'/'+e.limit+' dış yer dolu · '+e.visits.length+' katıldı':'Kapalı çalışma'}</strong>
 ${e.review?.reason?'<p>'+safe(e.review.reason)+'</p>':''}
 ${reviewActions(e,i)}
 ${ok&&e.limit&&!mine&&db.role!==1&&e.host!==db.id&&eventPhase(e)!==2?(e.res.includes(db.id)?btn('Vazgeç','reserve('+i+')'):seats(e)<e.limit?btn('Geleceğim','reserve('+i+')','action'):'<p>Kontenjan doldu.</p>'):''}
 <p role="status">${message||(mine?'Katılımın kaydedildi.':'')}</p>
 ${ok&&e.limit?(db.role===1||e.host===db.id)&&eventPhase(e)===1?'<div id="eventQR"></div>':eventPhase(e)!==1?'<p>Kod etkinlik saatinde açılır ve bitişten 15 dakika sonra kapanır.</p>':mine?'':`<form onsubmit="event.preventDefault();let msg=checkIn(${i},db.id,this.pin.value);saveView();sessionView(${i},msg)"><input name="pin" required inputmode="numeric" pattern="[0-9]{6}" placeholder="6 haneli kod"><button class="action">Kodu gir</button></form>`:''}
 ${db.role===3&&e.visits.length?`<textarea placeholder="Son katılımı düzeltme nedeni"></textarea>${btn('Son katılımı geri al','correctVisit('+i+')')}`:''}
 ${ok&&e.limit?`<details><summary>Örnek kişiler ekle</summary>${['Bir kişi katılsın','Son yer dolsun','Aynı topluluktan etkinlik aç'].map((s,k)=>btn(s,'exampleEvent('+i+','+k+')')).join('')}</details>`:''}
 ${e.c<4?btn(safe(teamNames[e.c])+' · Topluluğa git','hub('+e.c+')'):''}
 ${btn('Takvime dön','schedule()')}${btn('Test paneli','labPanel()')}`)
 const qr=document.getElementById('eventQR')
 if(qr){
 const refresh=()=>{
 if(eventPhase(e)!==1){qr.textContent='Kodun süresi doldu.';return clearInterval(labTimer)}
 if(!modal.open||!qr.isConnected)return clearInterval(labTimer)
 const code=codeFor(i)
 if(qr.dataset.code===code){
 const left=Math.ceil((300000-Date.now()%300000)/1000)
 qr.querySelector("p").textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' sonra yenilenir';return
 }
 qr.dataset.code=code;qr.innerHTML=`<h1>${code}</h1><p>5 dakikada bir yenilenir.</p><div style="padding:12px;background:white;width:204px"></div>`
 new QRCode(qr.lastElementChild,{text:location.origin+'/?event='+i+'&pin='+code,width:180,height:180})
 }
 refresh();labTimer=setInterval(refresh,1000)
 }
}
function eventPhase(e,now=Date.now()){
 const start=Date.parse(e.date+'T'+e.start+':00+03:00')
 const end=Date.parse(e.date+'T'+e.end+':00+03:00')
 const t=[start-60000,start,end+16*60000,now,end+14*60000][db.time]
 return t<start?0:t>end+15*60000?2:1
}
function addExample(k){
 const i=+modal.querySelector('#eventPick').value
 db.people.push({i,k})
 exampleEvent(i,k)
}
function pilotRoute(){
 const route=new URLSearchParams(location.search).get('view')
 if(route==='teams')teamBoard()
 if(route==='hamle')hub(0)
 if(route==='coffee')hub(1)
 if(route==='calendar')schedule()
 if(route==='competitions')show('Yarışmalar',[0,1,2].map(contestCard).join(''))
 if(route==='panel')labPanel()
}

function bulletin(c){
 const posts=(db.posts||[]).map((p,i)=>({...p,i})).filter(p=>p.c===c).reverse()
 if(!posts.length)return ''
 return '<h2>Topluluk bülteni</h2>'+posts.map(p=>btn('<span>'+safe(p.title)+'</span><small>'+(p.answers?p.choice==null?'Test':'Yanıtlandı':'Duyuru')+'</small>','readPost('+p.i+')')).join('')
}
function bulletinEditor(c){
 if(!canEditClub(c))return
 show(clubsLive[c][0],'<p>Bültene ne eklemek istiyorsun?</p>'+
 btn('Etkinlik · Deneyim','clubDraft('+c+',true)')+btn('Quest','clubDraft('+c+',false)')+
 btn('Kısa test','postForm('+c+',true)')+btn('Duyuru','postForm('+c+',false)'))
}
function clubDraft(c,eventType){
 if(!canEditClub(c))return
 if(eventType){
 booking(true)
 const sel=main.querySelector('.booking select[name=c]')
 sel.value=c;sel.dispatchEvent(new Event('input',{bubbles:true}))
 }else{
 builder()
 const sel=modal.querySelector('select[name=community]');sel.value=c
 for(const option of sel.options)option.disabled=!option.selected
 }
}
function postForm(c,quiz){
 if(!canEditClub(c))return
 show(quiz?'Kısa test':'Duyuru',`<form onsubmit="publishPost(event,${c},${quiz})">
 <label>Başlık<input required maxlength="56" name="headline"></label>
 <label>${quiz?'Soru':'Metin'}<textarea required maxlength="600" name="body"></textarea></label>
 ${quiz?'<label>A<input name="a" required maxlength="80"></label><label>B<input name="b" required maxlength="80"></label><label>Doğru cevap<select name="correct"><option value="0">A</option><option value="1">B</option></select></label>':''}
 <button class="action">Bültende yayınla</button></form>`)
}
function publishPost(ev,c,quiz){
 ev.preventDefault()
 if(!canEditClub(c))return
 const f=Object.fromEntries(new FormData(ev.target))
 const p={c,title:f.headline.trim(),body:f.body.trim()}
 if(quiz){p.answers=[f.a.trim(),f.b.trim()];p.correct=+f.correct}
 if(!p.title||!p.body||p.answers?.some(a=>!a))return
 db.posts??=[];db.posts.push(p);persist();hub(c)
}
function readPost(i,choice){
 const p=db.posts[i]
 if(p.answers&&p.choice==null&&[0,1].includes(choice)){p.choice=choice;persist();hub(p.c)}
 const test=!p.answers?'':p.choice==null?p.answers.map((a,k)=>btn(safe(a),'readPost('+i+','+k+')')).join(''):
 '<p>'+(p.choice===p.correct?'Doğru bildin · ':'Doğru cevap · ')+safe(p.answers[p.correct])+'</p>'
 show(safe(p.title),'<p>'+safe(p.body)+'</p>'+test)
}
