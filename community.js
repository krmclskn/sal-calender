const clubsLive=[
 ['Hamle','Girişimcilik ekosistemi','Bir fikir ya da beceriyle gel. Ekibini bul, ilk denemeni yap.','Fikir Masası',10,'Deniz','Fikrini veya katkı sunabileceğin beceriyi anlat. İki ya da üç kişilik bir ekip kurup ilk denemeyi seçin.','#ff9265'],
 ['İTÜ Kahve Kulübü','Kulüp','Çekirdekten fincana kahveyi birlikte öğren.','Aynı çekirdek, iki sıcaklık',5,'Ece','İki fincanı kodlayıp tat. Sıcaklık değiştiğinde ne fark ettin?','#efcc93'],
 ['Spatial Games','Oyun şirketi','Yeni oyunları dene ve ilk oyuncu deneyimini şekillendir.','Test Masası',5,'Can','Son Sinyal’i birlikte oyna. Nerede duraksadığını tasarımcıya göster.','#bfafff'],
 ['ITU ACM Student Chapter','Kulüp','Kampüsteki gerçek ihtiyaçlar için küçük yazılımlar geliştir.','Hata Masası',10,'Ada','Hatanı kişisel verilerden arındır. Birlikte yeniden üretip çözümü deneyeceğiz.','#a1d6ff']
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
 if(db.events)return
 db.events=clubsLive.map(([name,,,title,limit,,task],c)=>({c,title,limit,task,date:dayOffset(c+1),start:'17:30',end:'18:30',venue:'Atölye',team:3,status:'Onaylandı',host:'demo'+c,res:[],visits:[]}))
 clubsLive.forEach((c,i)=>{
 const e={...db.events[i],date:dayOffset(-Math.min(i,+today().slice(-2)-1)),past:true,visits:['a','b','c','d'].slice(i),res:[]}
 db.events.push(e);settle(db.events.length-1)
 })
 persist()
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
function hub(c){
 const [name,type,desc,,,owner,,color]=clubsLive[c],{rows,all,total}=clubStats(c)
 const logo=c?safe(name):'<span class="hamMark" role="img" aria-label="Hamle"></span>'
 modal.close()
 main.innerHTML=`<div class="hub"><header>${btn('← Topluluklar','openClubs()','pill')}${btn('SAL','go(0)','pill')}</header>
 <div class="hubHero" style="background-color:${color}"><small>${type} · Örnek</small><h1>${logo}</h1><p>${desc}</p>
 ${c?'':'<strong>01 Masa　→　02 Ekip　→　03 Adım</strong>'}
 ${btn(db.follow.includes(c)?'✓ Takip ediyorsun':'＋ Takip et','followHub('+c+')','pill')}</div>
 <details><summary>${total} Topluluk Puanı · Hareketler</summary>${rows.map(x=>`<p>${safe(x.label)} · +${x.score}</p>`).join('')}</details>
 <h2>Açık davetler</h2>${eventList(c,true)||'<p>Yakında yeni davetler burada.</p>'}
 ${typeof courseList==='function'?courseList(c):''}
 ${typeof contestList==='function'?contestList(c):''}
 ${db.custom.map((item,j)=>item[8]===c?btn(safe(item[0]),'detail('+(12+programs.length+j)+')'):'').join('')}
 <h2>Son hareketler</h2>${all.map(e=>`<p>${formatDay(e.date)} · ${safe(e.title)} buluşmasına dışarıdan ${e.visits.length} kişi katıldı.</p>`).join('')}
 <p>Örnek sorumlu · ${owner}</p>
 <h2>Keşfet’ten devam et</h2>${[btn('Claude Code · İlk prototipini geliştir ↗','openCode()')+btn('ACM · Hata Masası ↗','sessionView(3)'),btn('AI ile ürün fotoğrafı çekmek ↗','openGuide()'),btn('Son Sinyal’i oyna ↗',"location.href='/son-sinyal.html'"),btn('MCP 1 · Protokol ↗','openMcp(0)')][c]}</div>`
 scrollTo(0,0)
}
function followHub(c){db.follow=db.follow.includes(c)?db.follow.filter(i=>i!==c):db.follow.concat(c);persist();hub(c)}
const seats=e=>new Set([...e.res,...e.visits]).size
function eventList(c=-1,publicOnly=false){
 return db.events.map((e,i)=>({e,i})).filter(({e})=>!e.past&&(c<0||e.c===c)&&(publicOnly?e.status==='Onaylandı'&&e.limit>0&&eventPhase(e)!==2:e.status==='Onaylandı'||db.role===3||e.host===db.id)).sort((a,b)=>a.e.date.localeCompare(b.e.date)).map(({e,i})=>btn(`<small class="orange">${safe(clubName(e))} · ${safe(e.status)}</small><br><strong>${safe(e.title)}</strong><br>${formatDay(e.date)} · ${e.start} · ${e.limit?seats(e)+'/'+e.limit+' dolu':'Kapalı çalışma'}`,'sessionView('+i+')')).join('')
}
function schedule(c=-1){
 show('Takvim',`<p>Örnek · MekanSAL</p>${btn('Etkinlik aç','eventForm()','action')}${btn('Başlangıç görevleri · 10 puan','starter()')}<select aria-label="Topluluk filtresi" onchange="schedule(+this.value)"><option value="-1">Tüm topluluklar</option>${listOptions(teamNames)}</select>${eventList(c)||'<p>Bu filtrede etkinlik yok.</p>'}`)
 modal.querySelector('select').value=c
}
function eventForm(){
 show('Etkinlik aç',`<form onsubmit="createEvent(event)"><label>Hangi topluluğun etkinliği?<select name="c">${listOptions(teamNames)}</select></label><input name="other" placeholder="Diğer kulüp adı" maxlength="60"><input required name="title" placeholder="Etkinlik adı" maxlength="60"><label>Birlikte ne yapacağız?<textarea required name="task" maxlength="230"></textarea></label><label>Yer · Örnek kapasite<select name="venue">${Object.entries(venues).map(([k,v])=>`<option value="${k}">${k} · ${v} kişi</option>`).join('')}</select></label>
 <p>Atölye açık ${db.rates.open}, kapalı ${db.rates.closed} puan. Amfi ve Salon için onaydan önce yüz yüze görüşme gerekir.</p>
 <label>Tarih<input type="date" min="${today()}" required name="date" value="${dayOffset(1)}"></label>
 <label>Başlangıç<input type="time" name="start" required value="14:00"></label><label>Bitiş<input type="time" name="end" required value="15:00"></label>
 <label>Ekipten kaç kişi?<input type="number" min="1" required name="team" value="2"></label><label>Dışarıdan kaç kişi gelebilir? 0 kapalı<input name="limit" type="number" min="0" list="places" value="5" required></label><datalist id="places"><option>0</option><option>5</option><option>10</option></datalist>
 <p role="alert"></p><button class="action">Talep gönder</button></form>`)
}
const overlap=e=>db.events.some(x=>x!==e&&x.status!=='Reddedildi'&&x.date===e.date&&x.venue===e.venue&&x.start<e.end&&x.end>e.start)
function createEvent(ev){
 ev.preventDefault()
 const f=ev.target,e=Object.fromEntries(new FormData(f)),fail=s=>f.querySelector('p[role]').textContent=s
 for(const k of ['team','limit','c'])e[k]=+e[k]
 if(e.c!==5)e.other=''
 if(!e.title.trim()||!e.task.trim()||e.c===5&&!e.other.trim())return fail('Adı ve birlikte yapacağınız işi yaz.')
 if(e.end<=e.start||overlap(e))return fail('Bu saat aralığı uygun değil. Başka bir saat seç.')
 if(e.team+e.limit>venues[e.venue])return fail('Toplam kişi sayısı kapasiteyi aşıyor.')
 const cost=e.venue==='Atölye'?db.rates[e.limit?'open':'closed']:0
 if(db.strict&&cost>sumLab('points'))return fail((cost-sumLab('points'))+' puan kaldı. Başlangıç görevlerini tamamlayabilirsin.')
 if(cost)record('cost'+db.events.length,e.title,-cost)
 db.events.push({...e,host:db.id,status:'Onay bekliyor',visits:[],res:[]})
 saveView();sessionView(db.events.length-1)
}
function decideEvent(i,ok){
 const e=db.events[i]
 if(ok&&met&&!modal.querySelector('#met').checked){modal.querySelector('[role=status]').textContent='Önce yüz yüze görüşmeyi doğrula.';return}
 if(db.role!==3||e.status!=='Onay bekliyor'||ok&&e.venue!=='Atölye'&&!modal.querySelector('#met').checked)return
 e.status=ok?'Onaylandı':'Reddedildi'
 if(!ok&&db.ledger['cost'+i])record('refund'+i,'İade · '+e.title,-db.ledger['cost'+i].points)
 saveView();sessionView(i)
}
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
 const e=db.events[i],met=e.venue!=='Atölye',ok=e.status==='Onaylandı',mine=e.visits.includes(db.id)
 show(safe(e.title),`<p>${safe(clubName(e))} · ${e.status} · Örnek</p><p>${formatDay(e.date)} · ${e.start}–${e.end} · ${e.venue}</p><p>${safe(e.task)}</p><strong>${e.team} ekip · ${seats(e)}/${e.limit} dış yer dolu · ${e.visits.length} katıldı</strong>
 ${db.role===3&&!ok&&e.status!=='Reddedildi'?(met?'<label><input id="met" type="checkbox"> Yüz yüze görüşme yapıldı</label>':'')+btn('Topluluğu doğrula ve onayla','decideEvent('+i+',true)','action')+btn('Reddet ve iade et','decideEvent('+i+',false)'):''}
 ${ok&&e.limit&&!mine&&db.role!==1&&e.host!==db.id&&eventPhase(e)!==2?(e.res.includes(db.id)?btn('Vazgeç','reserve('+i+')'):seats(e)<e.limit?btn('Geleceğim','reserve('+i+')','action'):'<p>Kontenjan doldu.</p>'):''}
 <p role="status">${message||(mine?'Katılımın kaydedildi.':'')}</p>
 ${ok&&e.limit?db.role===1&&eventPhase(e)===1?'<div id="eventQR"></div>':`<form onsubmit="event.preventDefault();let msg=checkIn(${i},db.id,this.pin.value);saveView();sessionView(${i},msg)"><input name="pin" required inputmode="numeric" pattern="[0-9]{6}" placeholder="6 haneli kod"><button class="action">Kodu gir</button></form>`:''}
 ${db.role===3&&e.visits.length?`<textarea placeholder="Son katılımı düzeltme nedeni"></textarea>${btn('Son katılımı geri al','correctVisit('+i+')')}`:''}
 ${ok&&e.limit?`<details><summary>Örnek kişiler ekle</summary>${['Bir kişi katılsın','Son yer dolsun','Aynı topluluktan etkinlik aç'].map((s,k)=>btn(s,'exampleEvent('+i+','+k+')')).join('')}</details>`:''}
 ${btn('Takvime dön','schedule()')}${btn('Test paneli','labPanel()')}`)
 const qr=document.getElementById('eventQR')
 if(qr){
 const refresh=()=>{
 if(eventPhase(e)!==1){qr.textContent='Kodun süresi doldu.';return clearInterval(labTimer)}
 if(!modal.open||!qr.isConnected)return clearInterval(labTimer)
 const code=codeFor(i)
 if(qr.dataset.code===code)return
 qr.dataset.code=code;qr.innerHTML=`<h1>${code}</h1><p>5 dakikada bir yenilenir.</p><div style="padding:12px;background:white;width:204px"></div>`
 new QRCode(qr.lastElementChild,{text:location.origin+'/?event='+i+'&pin='+code,width:180,height:180})
 }
 refresh();labTimer=setInterval(refresh,1000)
 }
}
function pilotHome(){
 const mine=db.events.findIndex(e=>!e.past&&e.status==='Onaylandı'&&(e.res.includes(db.id)||e.host===db.id||db.role===1))
 return '<div class="pilot">'+(typeof questionCard==='function'?questionCard():'')+(mine>=0?btn(safe(db.events[mine].title)+' · '+(eventPhase(db.events[mine])===1?(db.role===1?'Kodu göster':'Kodu gir'):'Etkinliğim'),'sessionView('+mine+')'):'')+(eventList(-1,true)?'<h2>Katılabileceğin etkinlikler</h2>'+eventList(-1,true):'')+(typeof ongoing==='function'?ongoing():'')+'</div>'
}
function pilotMenu(){
 return '<nav class="salMenu">'+btn('Kart','go(0)','')+btn('Takvim','schedule()','')+btn('Keşfet',"go(0);document.getElementById('explore').scrollIntoView()",'')+btn('Topluluklar','openClubs()','')+'</nav>'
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
 if(route==='hamle')hub(0)
 if(route==='coffee')hub(1)
 if(route==='calendar')schedule()
 if(route==='competitions')show('Yarışmalar',[0,1,2].map(contestCard).join(''))
 if(route==='panel')labPanel()
}
