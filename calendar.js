let weekStart=0,calendarClub=-1,calendarMode='all',pickedDay=''
const datePlus=(d,n)=>new Date(Date.parse(d)+n*86400000).toISOString().slice(0,10)
const monday=d=>datePlus(d,-((new Date(d).getUTCDay()+6)%7))
const minutes=s=>60*Number(s.slice(0,2))+Number(s.slice(3))
const visibleBooking=e=>!e.past&&(e.status==='Onaylandı'||e.host===db.id||db.role===3)
const isMine=e=>e.host===db.id||e.res.includes(db.id)||e.visits.includes(db.id)
function focusProof(){
 return Object.entries(db.ledger).filter(([k,v])=>v.user===db.id&&v.club!=null&&(
 (k.startsWith('host')&&db.events[+k.slice(4)]?.visits.length)||
 (k.startsWith('q')&&db.entries[+k.slice(1)]?.approved&&catalog[+k.slice(1)]?.[1]!=='Eğitim')))
}
function accessFocus(){return db.staffGrant?.active||focusProof().length>0}
function chargeFor(e){return e.venue==='Atölye'?db.rates[e.limit?'open':'closed']:0}
function quality(e){
 const duration=minutes(e.end)-minutes(e.start)
 if(!Object.hasOwn(venues,e.venue)||!Number.isInteger(e.team)||!Number.isInteger(e.limit)||!Number.isFinite(duration))return 'Yer, saat ve katılımcı sayılarını kontrol et.'
 if(!e.title.trim()||!e.task.trim()||(!e.limit&&!e.output?.trim())||e.c===5&&!e.other.trim())return 'Topluluk, başlık ve çalışma bilgilerini kontrol et.'
 if(e.date<today()||e.date===today()&&Date.parse(e.date+'T'+e.start+':00+03:00')<=Date.now())return 'Gelecekte bir saat seç.'
 if(duration<=0||overlap(e))return 'Bu saat aralığı uygun değil. Başka bir saat seç.'
 if(e.team+e.limit>venues[e.venue])return 'Ekip ve açık yer sayısı kapasiteyi aşıyor.'
 if(e.limit){
 if(e.limit<3||e.team<1)return 'En az 3 gerçek dış katılım yeri aç.'
 }else{
 if(e.team<2||e.team>15||![60,90].includes(duration))return 'Fokus için 2–15 kişi ve 60 veya 90 dakika seç.'
 if(!e.benefit?.trim())return 'Çıktının SAL’a nasıl katkı sağlayacağını yaz.'
 if(/(?:^| )(?:yk|yönetim kurulu|asistanlık|haftalık ekip|takım|kulüp|ekip) toplantısı$/.test(e.title.trim().toLocaleLowerCase('tr')))return 'Rutin toplantı için Fokus ayrılamaz. Prova, çekim veya üretim çalışmanı adlandır.'
 if(/^(haftalık |rutin |ekip |yk |takım |yönetim kurulu )?(toplantı(sı)?|görüşme|sohbet)[.! ]*$/iu.test(e.output.trim()))return 'Toplantı bir çıktı sayılmaz. Ortaya çıkacak işi yaz.'
 if(db.strict&&!accessFocus())return 'Önce onaylı bir topluluk görevi veya dış katılımlı Deneyim tamamla.'
 const occupied=db.events.filter(x=>!x.limit&&x!==e&&x.status!=='Reddedildi')
 const sameTeam=x=>x.host===e.host||x.c===e.c&&(e.c<4||e.c===5&&x.other.trim().toLocaleLowerCase('tr')===e.other.trim().toLocaleLowerCase('tr'))
 if(occupied.some(x=>sameTeam(x)&&Math.abs(Date.parse(x.date)-Date.parse(e.date))<14*86400000))return 'Aynı kişi veya ekip 14 günde bir Fokus açabilir.'
 const peak=x=>minutes(x.end)>17*60&&minutes(x.start)<21*60
 if(peak(e)&&occupied.filter(x=>peak(x)&&monday(x.date)===monday(e.date)).length>=2)return 'Bu haftanın iki yoğun Fokus saati dolu. 17.00 öncesini dene.'
 }
 return ''
}
function schedule(c=-1){
 if(page!==8){calendarClub=c;weekStart=0;pickedDay='';calendarMode='all'}
 modal.close();page=8;paintCalendar();scrollTo(0,0)
}
function changeWeek(n){weekStart+=n*7;pickedDay='';paintCalendar()}
function paintCalendar(){
 const start=dayOffset(weekStart),last=datePlus(start,6)
 const days=Array.from({length:7},(_,j)=>datePlus(start,j))
 const entries=db.events.map((e,i)=>({e,i})).filter(({e})=>visibleBooking(e)&&(calendarClub<0||calendarClub===e.c)&&(calendarMode==='mine'?isMine(e):calendarMode==='open'?e.limit>0&&e.status==='Onaylandı'&&eventPhase(e)!==2:calendarMode==='review'?e.status==='Onay bekliyor':true)).sort((a,b)=>(a.e.date+a.e.start).localeCompare(b.e.date+b.e.start))
 const filtered=entries.filter(({e})=>pickedDay?e.date===pickedDay:days.includes(e.date))
 const month=d=>new Date(d).toLocaleDateString('tr',{month:'long',timeZone:'UTC'})
 const marks=days.map(d=>btn(`<small>${new Date(d).toLocaleDateString('tr',{weekday:'short',timeZone:'UTC'})}</small><b>${+d.slice(-2)}</b><div class="dayCovers">${entries.filter(x=>x.e.date===d).map(({e})=>e.limit?cover(e,true):'<i>F</i>').join('')}</div>`,"pickedDay=pickedDay==='"+d+"'?'':'"+d+"';paintCalendar()",'day '+(d===pickedDay?'chosen':d===today()?'now':''))).join('')
 const list=filtered.map(({e,i},j)=>{
 const hidden=!e.limit&&db.role!==3&&e.host!==db.id
 const name=hidden?'Dolu':safe(e.title)
 const tag=hidden?e.venue:safe(clubName(e))+' · '+e.venue
 return (j&&filtered[j-1].e.date===e.date?'':`<h3>${e.date===today()?'Bugün · ':''}${formatDay(e.date)}</h3>`)+btn(`${e.limit?cover(e,true):""}<span class="clockTime">${e.start}<small>${e.end}</small></span><span class="subject"><small>${e.limit?'Deneyim':'Fokus'}${e.status==='Onaylandı'?'':' · '+e.status}</small><strong>${name}</strong><small>${tag}</small></span><span class="fill">${e.limit?seats(e)+'/'+e.limit:'Kapalı'}${hidden?'':icon('arrow')}</span>`,hidden?'':`sessionView(${i})`,'slot '+(e.limit?'open':'closed'))
 }).join('')
 const modes=[['all','Tümü'],['open','Açık davetler'],['mine','Benim']];if(db.role===3)modes.push(['review','Onaylar'])
 main.innerHTML=`<div class="agenda"><header>${btn('← SAL','go(0)','pill')}${btn(sumLab('points')+' kişisel puan ↗','walletInfo()','pill')}</header>
 <div class="row"><h1>Takvim</h1>${btn('+ Etkinlik aç','eventForm()','create')}</div>
 <div class="weekCard"><div class="row">${btn('‹','changeWeek(-1)','change')}<strong>${month(start)}${start.slice(0,4)!==last.slice(0,4)?' '+start.slice(0,4):''}${month(start)!==month(last)?' – '+month(last):''} ${last.slice(0,4)}</strong>${btn('›','changeWeek(1)','change')}</div><div class="days">${marks}</div></div>
 <div class="row filters"><select aria-label="Topluluk filtresi" onchange="calendarClub=+this.value;paintCalendar()"><option value="-1">Tüm topluluklar</option>${listOptions(teamNames)}</select>${btn('Bugün',"weekStart=0;pickedDay=today();paintCalendar()",'tab')}</div>
 <div class="quick">${modes.map(([k,t])=>btn(t,"calendarMode='"+k+"';paintCalendar()",'tab '+(calendarMode===k?'selected':''))).join('')}</div>
 ${list||'<p class="empty">Bu aralıkta etkinlik yok.</p>'}
 <div class="row">${btn('Deneyim ve Fokus nasıl çalışır?','walletInfo()','see')}${btn('Test','labPanel()','see')}</div><small>Örnek takvim · MekanSAL</small></div>`
 main.querySelector('select').value=calendarClub
 main.querySelectorAll('.change').forEach((b,i)=>b.setAttribute('aria-label',i?'Sonraki hafta':'Önceki hafta'))
}
function walletInfo(){
 const proof=focusProof()
 show('Kullanım hakkım',`<h2>${sumLab('points')} kişisel puan</h2>
 <p>Atölye için Deneyim ${db.rates.open}, Fokus ${db.rates.closed} puan. Başvuruda puanın ayrılır. Reddedilirse geri gelir.</p>
 <h3>Deneyim</h3><p>En az üç dış katılımcıya yer ayır. İlk kez gelen biri de birlikte üretip öğrenebilsin.</p>
 <h3>Fokus · ${accessFocus()?'Katkı doğrulandı':'Katkı gerekiyor'}</h3>
 <p>Bir topluluk görevini onaylat veya dışarıdan katılım alan bir Deneyim düzenle. SAL ekibine yönetici de hak tanıyabilir. Soru yanıtları ve eğitimler tek başına bu hakkı açmaz.</p>
 <p>Prova, çekim veya prototip gibi somut bir iş için 60 ya da 90 dakika. Aynı ekip 14 günde bir kullanabilir. 17.00–21.00 aralığında haftada en çok iki Fokus.</p>
 ${proof.map(([,x])=>'<p>✓ '+safe(x.label)+'</p>').join('')}
 ${db.staffGrant?.active?'<p>SAL ekip hakkı · '+safe(db.staffGrant.reason)+'</p>':''}
 ${db.role===3?`<form onsubmit="event.preventDefault();staffAccess(this.reason.value)"><input name="reason" required placeholder="Test üyesi için gerekçe"><button class="box">${db.staffGrant?.active?'Hakkı geri al':'SAL ekip hakkı tanı'}</button></form>`:''}
 ${btn('Başlangıç görevleri','starter()')+btn('Topluluk görevleri','go(0);openShelf(1)')}
 <details><summary>Puan hareketleri</summary>${Object.values(db.ledger).filter(r=>r.user===db.id&&r.points).reverse().map(r=>`<p>${safe(r.label)} · ${r.points>0?'+':''}${r.points}</p>`).join('')||'Henüz hareket yok.'}</details>`)
}
function staffAccess(reason){
 if(db.role!==3||!reason.trim())return
 db.staffGrant={active:!db.staffGrant?.active,reason,date:today(),user:db.id}
 ;(db.grantLog??=[]).push(db.staffGrant);persist();walletInfo()
}
function eventForm(){
 studioPage('Etkinlik aç',`<p>Atölye · ${sumLab('points')} kişisel puanın var.</p>
 ${btn(`${motif(1)}<strong>Deneyim ${icon('arrow')}</strong><span>Dışarıdan gelenlerle bir iş yap.</span><small>3+ açık yer · ${db.rates.open} puan</small>`,'booking(true)','kind experience')}
 ${btn(`${motif(3)}<strong>Fokus ${icon('arrow')}</strong><span>Ekibinle somut bir iş çıkar.</span><small>Kapalı · ${db.rates.closed} puan · ${accessFocus()?'Katkı doğrulandı':'Katkı gerekiyor'}</small>`,'booking(false)','kind')}
 ${btn('Kullanım hakkımı incele','walletInfo()','see')}`)
}
function booking(open,club=-1){
 const editing=canEditClub(club)
 const key=editing?'bulletin'+club:open?'experience':'focus'
 const draft=db.drafts?.[key]||{}
 const date=pickedDay&&pickedDay>=today()?pickedDay:dayOffset(Math.max(1,weekStart))
 studioPage(open?'Deneyim':'Fokus',`<form class="booking" onsubmit="submitEventForm(event)" data-kind="${key}">${designer(` <label class="titleField">Başlık<input name="title" required maxlength="60" placeholder="${open?'İki kahve, bir çekirdek':'Radyo pilotu provası'}"></label>`)}<div class="fields">
 <p>${open?'İlk kez gelen birinin de katılabileceği bir çalışma.':'2–15 kişi · 60 veya 90 dakika. Rutin ekip toplantıları uygun değil.'}</p>
 <label>Topluluk<select name="c">${listOptions(teamNames)}</select></label>
 <input name="other" placeholder="Diğer kulübün adı" maxlength="60" hidden>

 <label>Ne yapacaksınız?<textarea name="task" required maxlength="230"></textarea></label>
 ${open?'':'<label>SAL’a ne katkısı olacak?<textarea name="benefit" required maxlength="200"></textarea></label><label>Çıkarken elinizde ne olacak?<input name="output" required maxlength="150" placeholder="12 dakikalık pilot kaydı"></label>'}
 <label>Yer<select name="venue">${Object.entries(venues).map(([k,v])=>`<option value="${k}">${k} · ${v} kişi</option>`).join('')}</select></label>
 <label>Tarih<input type="date" name="date" required min="${today()}" value="${date}"></label>
 <div class="row"><label>Başlangıç<input name="start" type="time" required value="14:00"></label><label>Bitiş<input name="end" type="time" required value="15:00"></label></div>
 <div class="row"><label>Ekipten kaç kişi?<input type="number" min="${open?1:2}" name="team" value="2" required></label>
 ${open?'<label>Kaç açık yer?<input name="limit" type="number" min="3" required value="5"></label>':'<input type="hidden" name="limit" value="0">'}</div>
 <p class="charge"></p><p role="alert"></p><button class="action">Onaya gönder</button></div></form>
 ${btn('Puan ve katkı koşulları','walletInfo()','see')}`,'eventForm()')
 const f=main.querySelector('.booking')
 f.art={color:open?3:2,pattern:open?1:3,align:0,...draft.art}
 for(const [k,v] of Object.entries(draft))if(f.elements.namedItem(k))f.elements.namedItem(k).value=v
 if(db.role>=5){
 f.c.value=db.role-5
 for(const option of f.c.options)option.disabled=!option.selected
 }
 if(editing){
 f.c.value=club
 for(const option of f.c.options)option.disabled=!option.selected
 f.dataset.club=club
 f.querySelector('.fields .action').textContent='Önizle'
 const back=main.querySelector('header button')
 back.textContent='← Bülten';back.onclick=()=>bulletinEditor(club)
 if(!draft.title&&club===2){
 f.elements.namedItem('title').value='Yeni bölüm testi'
 f.task.value='Yeni bölümü oyna ve ilk takıldığın anı tasarımcıya göster.'
 f.art.color=2;f.art.pattern=2
 }
 }
 const update=()=>{
 f.other.hidden=f.c.value!=='5';f.other.required=!f.other.hidden
 const data=Object.fromEntries(new FormData(f));data.art=f.art;renderArt(data)
 const cost=chargeFor({...data,limit:open?1:0})
 f.querySelector('.charge').textContent=(cost?cost+' puan ayrılacak. ':'Amfi ve Salon için önce yüz yüze görüşme yapılır. ')+(freeLab?'Test · Puan ve katkı kilitleri açık.':'Bakiyen '+sumLab('points')+' puan.')
 ;(db.drafts??={})[key]=data;persist()
 }
 f.oninput=ev=>{if(ev?.target?.type!=='file')update()};update()
}
function submitBooking(e){
 if(db.role>=5&&!canEditClub(e.c))return 'Yalnızca kendi topluluğun için etkinlik açabilirsin.'
 e.host=db.id
 const issue=quality(e)
 if(issue)return issue
 const cost=chargeFor(e)
 if(db.strict&&cost>sumLab('points'))return (cost-sumLab('points'))+' puan kaldı. Taslağın saklandı.'
 const id=db.events.length
 const charged=Math.max(0,Math.min(sumLab('points'),cost))
 if(charged)record('cost'+id,e.title,-charged)
 db.events.push({...e,status:'Onay bekliyor',visits:[],res:[],submitted:new Date().toISOString(),cost,charged,waived:!db.strict&&(!accessFocus()&&!e.limit||charged<cost)})
 return ''
}
function submitEventForm(ev){
 ev.preventDefault()
 const f=ev.target,e=Object.fromEntries(new FormData(f))
 for(const k of ['team','limit','c'])e[k]=Number(e[k])
 e.art=f.art
 if(e.c!==5)e.other=''
 if(f.dataset.club){
 if(!canEditClub(e.c)||e.c!==+f.dataset.club)return
 const issue=quality(e)
 if(issue){f.querySelector('[role=alert]').textContent=issue;return}
 previewBooking(e,f)
 return
 }
 const issue=submitBooking(e)
 if(issue){f.querySelector('[role=alert]').textContent=issue;return}
 delete db.drafts[f.dataset.kind]
 const i=db.events.length-1
 weekStart=Math.floor((Date.parse(e.date)-Date.parse(today()))/604800000)*7
 pickedDay='';calendarMode='all';calendarClub=-1
 persist();schedule();sessionView(i)
}
function reviewBooking(i,ok,verified,met,reason){
 const e=db.events[i]
 if(db.role!==3||e?.status!=='Onay bekliyor')return 'Bu talep incelemeye açık değil.'
 if(ok){
 if(!verified)return 'Topluluğu ve çalışma planını doğrula.'
 if(e.venue!=='Atölye'&&!met)return 'Önce yüz yüze görüşmeyi doğrula.'
 if(db.strict&&e.waived)return 'Test kilidi açıkken oluşturulmuş. Reddederek gerçek kurallarla yeniden başlat.'
 const issue=quality(e)
 if(issue)return issue
 }else if(!reason.trim())return 'Üyenin görebileceği kısa bir neden yaz.'
 e.status=ok?'Onaylandı':'Reddedildi'
 e.review={date:new Date().toISOString(),verified,met,reason,role:'Yönetici'}
 if(!ok&&db.ledger['cost'+i])record('refund'+i,'İade · '+e.title,-db.ledger['cost'+i].points)
 return ''
}
function decideEvent(i,ok){
 const error=reviewBooking(i,ok,!!modal.querySelector('#verified')?.checked,!!modal.querySelector('#met')?.checked,modal.querySelector('#reason')?.value||'')
 if(error){modal.querySelector('[role=status]').textContent=error;return}
 saveView();sessionView(i)
}
function reviewActions(e,i){
 if(db.role!==3||e.status!=='Onay bekliyor')return ''
 return `<p>${e.limit?'Deneyim · Açık yerleri kontrol et.':'Fokus · '+(accessFocus()?'Katkı doğrulandı':'Doğrulanmış katkı yok')}</p>
 <label><input type="checkbox" id="verified"> Topluluk doğru. ${e.limit?'Dışarıdan katılım gerçek.':'Çıktı somut, rutin toplantı değil.'}</label>
 ${e.venue==='Atölye'?'':'<p><label><input type="checkbox" id="met"> Yüz yüze görüşme yapıldı</label></p>'}
 ${btn('Onayla','decideEvent('+i+',true)','action')}
 <details><summary>Reddet ve puanı iade et</summary><textarea id="reason" placeholder="Ret nedeni"></textarea>${btn('Reddet','decideEvent('+i+',false)')}</details>`
}
