function homeFlow(current){
 const focus=(label,title,meta,fn)=>btn(`<span class="row kicker">${label}${icon('arrow')}</span><b>${safe(title)}</b><small>${safe(meta)}</small>`,fn,'widget')
 const slot=db.events.map((e,i)=>({e,i})).filter(({e})=>!e.past&&e.status==='Onaylandı'&&(db.time===1||db.time===4||e.date===today())&&eventPhase(e)!==2&&(db.role===1||e.host===db.id||e.res.includes(db.id)||e.visits.includes(db.id))).sort((a,b)=>a.e.start.localeCompare(b.e.start))[0]
 let first=''
 if(slot){
  const {i,e}=slot
  const label=eventPhase(e)!==1||!e.limit?'Bugün':db.role===1?'Kodu göster':e.visits.includes(db.id)?'Katıldın':'Kodu gir'
  first=focus(label,e.title,e.start+' · '+e.venue,'sessionView('+i+')')
 }else if(!state.active[current]){
  const guide=Object.entries(guides).find(([k,[,n]])=>{const p=JSON.parse(db.kv[k]||'{}');return p.joined&&p.done.length<n})
  if(guide){
   const [k,[title,n,fn]]=guide
   first=focus('Devam et',title,JSON.parse(db.kv[k]).done.length+' / '+n+' adım',fn)
  }
 }
 return widgets(current,first)+questionCard()
}
function questionCard(){
 const [q,options]=dailyData(),a=db.answers[today()]
 if(a||db.skip===today())return btn(`<span>Günün sorusu</span><small>${a?'Sonucu gör':'Yanıtla'}</small>${icon('arrow')}`,'questionInfo()','clubBar answered')
 return `<div class="daily"><div class="row"><button onclick="questionInfo()">Günün sorusu <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 7v4M8 4v1.4" stroke-width="1.6"/></svg></button><button onclick="db.skip=today();saveView()">Geç</button></div><strong>${safe(q)}</strong><div class="answers${options.split('|').some(x=>x.length>13)?' long':''}">${options.split('|').map((s,i)=>btn(safe(s),'answerDay('+i+');questionInfo()','tab')).join('')}</div></div>`
}
function questionInfo(){
 const [q,,why]=dailyData(),day=today(),a=db.answers[day]
 show('Günün sorusu',`<h3>${safe(q)}</h3>${a?'<p>Yanıtın · '+safe(a.value)+'</p>'+totals():db.skip===day?btn('Soruyu aç','db.skip=null;saveView();modal.close()','action'):''}
 <details ${a?'':'open'}><summary>Neden soruyoruz?</summary><p>${safe(why)} Yanıtın sana özel.</p></details>
 <details><summary>Yanıtlarınızla ne değişti?</summary><p>Örnek · Tek başına gelenler için Fikir Masası’na bir tanışma turu ekledik.</p></details>
 ${btn('Yanıtlarım ve izinler','answerHistory()')}${a&&freeLab?btn('Yeniden başlat',"removeDay('"+day+"',true)"):''}`)
}
function invitationRail(){
 const cards=db.events.map((e,i)=>({e,i})).filter(({e})=>!e.past&&e.status==='Onaylandı'&&e.limit>0&&eventPhase(e)!==2).sort((a,b)=>(a.e.date+a.e.start).localeCompare(b.e.date+b.e.start)).map(({e,i})=>{
  const brand=[`<span class="hamMark"></span>`,logo(3),'Spatial Games',logo(9)][e.c]||icon('calendar')
  return btn(`<span class="row kicker"><span class="brand">${brand}</span>${icon('arrow')}</span><b>${safe(e.title)}</b><small>${formatDay(e.date)} · ${e.start} · ${seats(e)}/${e.limit} dolu</small>`,'sessionView('+i+')','widget invite').replace('<button ','<button aria-label="'+safe(clubName(e))+' · '+safe(e.title)+' · '+formatDay(e.date)+' '+e.start+' · '+seats(e)+'/'+e.limit+' dolu" ')
 }).join('')
 return cards?`<div class="shelf${exploreSection===-1?' mixed':''}"><div class="row"><h3>Açık davetler</h3>${btn('Takvim '+icon('arrow'),'schedule()','see')}</div><div class="invites">${cards}</div></div>`:''
}
function prizePoster(i){
 const title=competitions[i][0]
 return btn(`<div class="poster award${i}"><svg class="printArt" viewBox="0 0 160 105" aria-hidden="true">${[
 Array.from({length:10},(_,n)=>`<path d="M${6+n*11} 100 l30 -96" stroke="currentColor" stroke-width="${n%3===0?8:3}"/>`).join(''),
 Array.from({length:9},(_,n)=>`<circle cx="${42+n%3*38}" cy="${17+Math.floor(n/3)*35}" r="14" fill="${n===8?'none':'currentColor'}" stroke="currentColor" stroke-width="3"/>`).join(''),
 Array.from({length:7},(_,n)=>`<rect x="${n*24-3}" y="${92-n*14}" width="24" height="110" fill="currentColor"/>`).join('')
 ][i]}</svg><div class="title">${title}</div><span class="badge">Yarışma</span></div><div class="row meta">${db.apps?.[i]?.status||'Son gün · '+formatDay(db.deadlines?.[i]||dayOffset(21+i*7))}${icon('arrow')}</div>`,'contest('+i+')','card')
}
