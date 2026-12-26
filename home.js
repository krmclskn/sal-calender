function homeFlow(current){
 const focus=(label,title,meta,fn)=>btn(`<span class="row kicker">${label}${icon('arrow')}</span><b>${safe(title)}</b><small>${safe(meta)}</small>`,fn,'widget')
 const upcoming=db.events.map((e,i)=>({e,i})).filter(({e})=>!e.past&&e.status==='Onaylandı'&&eventPhase(e)!==2&&(db.role===1||e.host===db.id||e.res.includes(db.id)||e.visits.includes(db.id))).sort((a,b)=>(a.e.date+a.e.start).localeCompare(b.e.date+b.e.start))
 const slots=upcoming.filter(({e})=>db.time===1||db.time===4||e.date===today())
 const later=!slots.length
 if(later)slots.push(...upcoming)
 let first=''
 const agenda=slots.length?`<section class="agenda"><div class="row"><strong>${later?'Yaklaşanlar':'Bugün'} · ${slots.length}</strong>${btn('Takvim '+icon('arrow'),'schedule()','see')}</div><div class="planStrip">${slots.map(({e,i})=>{
 const action=later?formatDay(e.date):eventPhase(e)!==1||!e.limit?e.venue:db.role===1||e.host===db.id?'Kodu göster':e.visits.includes(db.id)?'Katıldın':'Kodu gir'
 return btn(`<small>${e.start} · ${safe(action)}</small><strong>${safe(e.title)}</strong>`,'sessionView('+i+')','planTile')
 }).join('')}</div></section>`:''
 if(!state.active[current]){
  const guide=Object.entries(guides).find(([k,[,n]])=>{const p=JSON.parse(db.kv[k]||'{}');return p.joined&&p.done.length<n})
  if(guide){
   const [k,[title,n,fn]]=guide
   first=focus('Devam et',title,JSON.parse(db.kv[k]).done.length+' / '+n+' adım',fn)
  }
 }
 return (agenda||widgets(current,first))+questionCard()
}
function questionInfo(){
 const [,,why]=dailyData(),day=today(),a=db.answers[day]
 show('Günün sorusu',`<p>İlk yanıtın günün puanını kazandırır. Diğer sorular isteğe bağlıdır.</p>
 <details open><summary>Neden soruyoruz?</summary><p>${safe(why)} Diğer yanıtlar, izin verirsen etkinlik önerilerinde kullanılabilir.</p></details>
 <details><summary>Yanıtlarınızla ne değişti?</summary><p>Örnek · Tek başına gelenler için Fikir Masası’na bir tanışma turu ekledik.</p></details>
 ${btn('Yanıtlarım ve izinler','answerHistory()')}${a&&freeLab?btn('Yeniden başlat',"removeDay('"+day+"',true)"):''}`)
}
function invitationRail(club=-1){
 const cards=db.events.map((e,i)=>({e,i})).filter(({e})=>(club<0||e.c===club)&&!e.past&&e.status==='Onaylandı'&&e.limit>0&&eventPhase(e)!==2).sort((a,b)=>(a.e.date+a.e.start).localeCompare(b.e.date+b.e.start)).map(({e,i})=>{
 const poster=cover(e)
 const status=e.res.includes(db.id)?'✓ Kayıtlısın':seats(e)>=e.limit?'Dolu':(e.limit-seats(e))+' yer kaldı'
 return btn(poster+`<span class="row billMeta"><span>${safe(clubName(e))} · ${safe(e.venue)}</span><span>${status}</span></span>`,'sessionView('+i+')','billCard')
 }).join('')
 return cards?`<div class="shelf"><div class="row"><h3>Açık davetler</h3>${btn('Takvim '+icon('arrow'),'schedule()','see')}</div><div class="invites">${cards}</div></div>`:''
}
function prizePoster(i){
 const title=competitions[i][0]
 return btn(`<div class="poster award${i}"><svg class="printArt" viewBox="0 0 160 105" aria-hidden="true">${[
 Array.from({length:10},(_,n)=>`<path d="M${6+n*11} 100 l30 -96" stroke="currentColor" stroke-width="${n%3===0?8:3}"/>`).join(''),
 Array.from({length:9},(_,n)=>`<circle cx="${42+n%3*38}" cy="${17+Math.floor(n/3)*35}" r="14" fill="${n===8?'none':'currentColor'}" stroke="currentColor" stroke-width="3"/>`).join(''),
 Array.from({length:7},(_,n)=>`<rect x="${n*24-3}" y="${92-n*14}" width="24" height="110" fill="currentColor"/>`).join('')
 ][i]}</svg><div class="title">${title}</div><span class="badge">Yarışma</span></div><div class="row meta">${db.apps?.[i]?.status||'Son gün · '+formatDay(db.deadlines?.[i]||dayOffset(21+i*7))}${icon('arrow')}</div>`,'contest('+i+')','card')
}
const extras=[
 ['Nasıl öğrenmeyi seversin?','İzleyerek|Deneyerek|Birlikte'],
 ['Bir masada hangi rol sana yakın?','Anlatırım|Dinlerim|Denerim'],
 ['Yeni bir işe nasıl başlarsın?','Planlarım|Denerim|Sorarak'],
 ['En iyi nerede odaklanırsın?','Sessiz yerde|Kafede|Açık havada']
]
function questionCard(){
 const [first,choices]=dailyData(),d=today(),step=db.answers[d]?1+(db.followups?.[d]?.length||0):0
 if(step>=3||db.skip===d)return '<div class="daily doneToday" role="status">Bugünlük bu kadar.</div>'
 const [q,s]=step?extras[(new Date(d).getUTCDay()+step)%extras.length]:[first,choices]
 return `<div class="daily" aria-live="polite"><div class="row"><button onclick="questionInfo()">Günün sorusu · ${step+1}/3</button><button onclick="db.skip=today();persist();swapQuestion()">Geç</button></div><strong>${safe(q)}</strong><div class="answers${s.split('|').some(v=>v.length>13)?' long':''}">${s.split('|').map((v,i)=>btn(safe(v),'respond('+step+','+i+')','tab')).join('')}</div></div>`
}
function respond(step,i){
 const d=today()
 if(!step)answerDay(i,true)
 else{
 db.followups??={};const list=db.followups[d]??=[]
 if(list.length!==step-1)return
 const [q,s]=extras[(new Date(d).getUTCDay()+step)%extras.length]
 list.push({q,value:s.split('|')[i]});persist()
 }
 swapQuestion()
}
function swapQuestion(){
 const old=document.querySelector('.top .daily')
 if(!old||old.inert)return
 const focused=old.contains(document.activeElement)
 old.inert=true
 const height=old.offsetHeight,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 function next(){
 if(!old.isConnected)return
 old.outerHTML=questionCard()
 const el=document.querySelector('.top .daily')
 if(focused){el.tabIndex=-1;el.focus({preventScroll:true})}
 if(!reduce){
 el.animate([{height:height+'px',opacity:.2},{height:el.offsetHeight+'px',opacity:1}],{duration:260,easing:'ease-out'})
 el.querySelectorAll('strong,.answers').forEach(n=>n.animate([{transform:'translateX(10px)'},{transform:'none'}],{duration:220}))
 }
 }
 if(reduce)next()
 else old.animate([{opacity:1},{opacity:.25}],{duration:120}).finished.then(next)
}
let feedIndex=-1
function feedShelves(){
 return [
 ['Birlikte dene',[0,9,3,7,8]],
 ['Kısa görevler',[11,2,16,20,21,22,...db.custom.map((_,i)=>12+programs.length+i)]],
 ['Oyun molası',['signal','between']],
 ['Öğrenmeye başla',['lessons',12,13,14,15]],
 ['Hamle',['hub',12,16,17,18,19,'hamlePrize']],
 ['Yarışmalar',['contests',1,6]],
 ['Ekibini kur',[10,4,5,8]]]
}
function openShelf(i,topic='Tümü'){
 feedIndex=i;filter=i===-2?'Katıldıklarım':topic
 const el=document.getElementById('explore')
 el.innerHTML=discovery();draw();el.scrollIntoView({block:'start'})
}
function discovery(){
 const shelves=feedShelves(),row=([label,keys],i)=>`<div class="shelf"><div class="row"><h3>${label}</h3>${btn('Tümü '+icon('arrow'),'openShelf('+i+')','see')}</div><div class="tracks">${keys.map(card).join('')}</div></div>`
 function card(k){return k==='hamlePrize'?prizePoster(2):exploreCard(k)}
 if(feedIndex!==-1){
 const mine=feedIndex===-2
 const [name,keys]=mine?['Katıldıklarım',['lessons','between',...catalog.map((_,j)=>j).filter(j=>state.active[j])]]:shelves[feedIndex]
 const topics=feedIndex===3?`<div class="exploreSub">${lessonTopics.map(t=>btn(t,"openShelf(3,'"+t+"')",filter===t?'tab selected':'tab')).join('')}</div>`:''
 const content=keys.map(card).join('')
 return `<div class="row"><h2>${name}</h2>${btn('← Keşfet','openShelf(-1)','tab')}</div>${topics}<div class="grid">${content||'<p>Henüz bir kayıt yok.</p>'}</div>`
 }
 const picks=[pulse(),signalCard(),cwCard(),exploreCard(21),prizePoster(0),exploreCard(13),exploreCard(17),ccCard(),prizePoster(1),exploreCard(22),scienceCard(),prizePoster(2)]
 return invitationRail()+`<div class="row streamTitle"><h2>Keşfet</h2></div><div class="grid">${picks.join('')}</div>
 ${row(shelves[3],3)}${row(shelves[0],0)}${row(shelves[1],1)}`
}

function sampleBill(e){
 const brand=['<span class="hamMark" aria-label="Hamle"></span>',logo(3),'<img src="/spatial.jpg" alt="Spatial Games">',logo(9)][e.c]||''
 const sample=!e.art&&e.title===clubsLive[e.c]?.[3]
 return sample?`<span class="bill bill${e.c}"><span class="row"><span class="seal">${brand}</span><small>${formatDay(e.date)} · ${e.start}</small></span><span><b>${safe(e.title)}</b><small>${['Bir fikir bu masada doğar.','İki fincanı kör tadımda karşılaştır.','Son Sinyal’i tasarımcısıyla oyna.','Takıldığın kodu birlikte çözelim.'][e.c]}</small></span></span>`:''
}
