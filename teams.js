const openTeams=[
 {id:'yer',title:'Boş Masa',color:2,pattern:3,idea:'Kütüphaneye gitmeden hangi katta boş masa olduğunu görebilmek.',members:['Deniz · Yazılım'],goal:'İki katta doluluk bilgisini elle güncelleyip beş öğrenciyle deneyeceğiz.',roles:{Tasarım:'Tek bakışta okunabilen bir doluluk ekranı çiz.',Araştırma:'Beş öğrenciyle yer arama alışkanlıkları üzerine konuş.'}},
 {id:'malzeme',title:'Artan Parça',color:3,pattern:0,idea:'Maketlerden kalan malzemeleri çöpe gitmeden başka bir öğrenciyle buluşturmak.',members:['İpek · Tasarım','Ege · Araştırma'],goal:'Bir stüdyoda on malzemeyi listeleyip kaçının el değiştirdiğini ölçeceğiz.',roles:{Yazılım:'Malzeme ekleme ve ayırma işlemleri için basit bir prototip kur.'}},
 {id:'ses',title:'Sesli Rota',color:0,pattern:1,idea:'Kampüse yeni gelenler için öğrencilerin sesinden kısa yürüyüş rotaları hazırlamak.',members:['Ada · Ses tasarımı'],goal:'Üç duraklı bir rotayı ilk kez gelen iki kişiyle yürüyeceğiz.',roles:{İçerik:'Her durak için 30 saniyelik bir anlatı yaz.',Tasarım:'Yürürken takip edilebilecek bir rota kartı çiz.'}},
 {id:'sira',title:'Sıra Kimde?',color:1,pattern:2,idea:'Atölyede ortak kullanılan cihazlar için bekleme süresini görünür kılmak.',members:['Can · Donanım'],goal:'Tek cihaz için deneme sırası kurup bir gün boyunca bekleme sürelerini karşılaştıracağız.',roles:{Yazılım:'Sıraya katılma ekranını hazırla.',Araştırma:'Bekleme süresini ölç ve darboğazları not al.'}}
]
const application=t=>db.teamRequests?.[t.id]
const teamSkills=[...new Set(openTeams.flatMap(t=>Object.keys(t.roles))),'Donanım','Pazarlama','Satış','Ürün']
function teamCard(t){
 const r=application(t),n=openTeams.indexOf(t)
 return btn(`<span class="teamArt" style="background:${inks[t.color][0]};color:${inks[t.color][1]}">${motif(t.pattern)}<strong>${safe(t.title)}</strong></span><span class="teamCopy"><small>${t.owner?'Ekibim · '+waiting(t).length+' istek':r?r.status:Object.keys(t.roles).length+' açık rol'}</small><span>${safe(t.idea)}</span><b>${Object.keys(t.roles).join(' · ')}</b></span>`,t.owner?'manageProject('+t.index+')':'teamDetail('+n+')','teamCard')
}
function teamShelf(){
 return `<section class="shelf teams"><div class="row"><h3>Açık ekipler</h3>${btn('Tümü '+icon('arrow'),'teamBoard()','see')}</div><div class="tracks">${listings().map(teamCard).join('')}</div></section>`
}
function teamBoard(which=-1){
 modal.close();page=0
 main.innerHTML=`<div class="hub teamBoard"><header>${btn('← Hamle','hub(0)','pill')}${btn('Keşfet', "feedIndex=-1;filter='Tümü';go(0);document.getElementById('explore').scrollIntoView()" ,'pill')}</header>
 <small>HAMLE / ÖRNEK EKİPLER</small><h1>Açık ekipler</h1><p>Bir fikrin olmasa da ekibe katılabilirsin. Hangi becerinle katkı sunmak istersin?</p>
 <div class="teamPaths">${btn('Fikir paylaş','projectForm()','tab')}${btn('Ekiplerim','myTeams()','tab')}</div><div class="teamFilters">${['Tümü','İsteklerim',...teamSkills].map((s,i)=>btn(s,'teamBoard('+(i-1)+')','tab '+(which===i-1?'selected':''))).join('')}</div>
 <div class="teamGrid">${listings().filter(t=>which===-1||(which===0?!!application(t):Object.hasOwn(t.roles,teamSkills[which-1]))).map(teamCard).join('')||'<p>Bu seçimde gösterilecek ekip yok.</p>'}</div></div>`
 scrollTo(0,0)
}
function teamDetail(i){
 const t=openTeams[i],r=application(t),roles=Object.keys(t.roles)
 show(t.title,`<small class="journeyTag">HAMLE · ÖRNEK EKİP</small><p class="brief">${t.idea}</p><h3>Ekip</h3><p>${t.members.join('<br>')}${r?.status==='Ekibe katıldın'?'<br>Sen · '+r.skill:''}</p>
 <h3>İlk hafta</h3><p>${t.goal}</p>
 ${r?`<div class="requestState"><b>${r.status}</b><p>${r.skill} · ${formatDay(r.date)}</p>${safe(r.note)}<p>${t.roles[r.skill]}</p></div>
 ${r.status==='İstek gönderildi'?btn('İsteği geri çek','withdrawTeam('+i+')')+(db.role===3?btn('Örnek ekip adına kabul et','acceptTeam('+i+')','action'):''):''}`:
 `<form onsubmit="requestTeam(event,${i})"><h3>Açık roller</h3>${roles.map((s,j)=>`<label class="member"><input type="radio" name="skill" value="${s}" required ${roles.length===1?'checked':''}><span><b>${s}</b><small>${t.roles[s]}</small></span></label>`).join('')}
 <label>Kısa notun · İsteğe bağlı<textarea name="note" maxlength="280" placeholder="İlk hafta neye katkı sunabilirsin?"></textarea></label><p>Test isteği yalnızca bu cihazda saklanır.</p>
 <button class="action">Katılma isteği gönder</button></form>`}
 ${btn('İsteklerim','teamBoard(0)','see')}${btn('Hamle’ye git','hub(0)','see')}`)
}
function requestTeam(ev,i){
 ev.preventDefault()
 const f=new FormData(ev.target),t=openTeams[i],skill=f.get('skill')
 if(!Object.hasOwn(t.roles,skill)||application(t))return
 db.teamRequests??={}
 db.teamRequests[t.id]={skill,note:f.get('note').trim(),status:'İstek gönderildi',date:today(),user:db.id,club:0}
 syncTeams(i)
}
function withdrawTeam(i){
 const t=openTeams[i]
 if(application(t)?.status!=='İstek gönderildi')return
 delete db.teamRequests[t.id];syncTeams(i)
}
function acceptTeam(i){
 const r=application(openTeams[i])
 if(db.role!==3||r?.status!=='İstek gönderildi')return
 r.status='Ekibe katıldın';r.approved=today();syncTeams(i)
}
function syncTeams(i){
 persist()
 if(document.querySelector('.teamBoard')){
 const y=scrollY,active=document.querySelector('.teamFilters .selected')
 teamBoard([...active.parentElement.children].indexOf(active)-1);scrollTo(0,y)
 }else document.querySelectorAll('.teams .tracks').forEach(el=>el.innerHTML=listings().map(teamCard).join(''))
 teamDetail(i)
}

// Local pilot. Owner records stay separate from the sample teams.
const myProjects=()=>db.projects||[]
const projectAt=i=>myProjects()[i]?.owner===db.id?myProjects()[i]:null
const accepted=p=>p.requests.filter(r=>r.status==='accepted')
const waiting=p=>p.requests.filter(r=>r.status==='pending')
const needed=p=>p.skills.filter(skill=>!accepted(p).some(r=>r.skill===skill))
const recruiting=p=>!p.paused&&needed(p).length>0
function listings(){
 return myProjects().map((p,i)=>({...p,index:i,roles:Object.fromEntries(needed(p).map(k=>[k,k]))})).filter(recruiting).reverse().concat(openTeams)
}
function projectForm(i=-1,inline=false){
 const p=projectAt(i),initial=p||{idea:db.hamle?.mode==='0'?db.hamle.idea:'',goal:db.hamle?.plan}
 const html=`<form class="founder" onsubmit="publishIdea(event,${i})">
 <label>Proje adı<input required name="title" maxlength="34" placeholder="Örn. Kampüs Rotası" value="${safe(initial.title||'')}"></label>
 <label>Fikrin<textarea name="idea" required maxlength="240" placeholder="Kimin hangi sorununu çözmek istiyorsun?">${safe(initial.idea||'')}</textarea></label>
 <label>İlk haftanın hedefi<textarea name="goal" required maxlength="200" placeholder="İlk denemede birlikte ne yapacaksınız?">${safe(initial.goal||'')}</textarea></label>
 <h3>Hangi becerileri arıyorsun?</h3><p>Her beceri için bir kişilik yer açılır.</p>
 <div class="skills">${teamSkills.map(k=>`<label><input type="checkbox" name="skills" value="${k}" ${p?.skills.includes(k)?'checked':''} ${p&&accepted(p).some(r=>r.skill===k)?'disabled':''}>${k}</label>`).join('')}</div>
 <p role="alert"></p><button class="action">${p?'Değişiklikleri kaydet':'Fikri paylaş'}</button><p>Yerel pilot · Yalnızca bu cihazda görünür.</p></form>`
 if(inline)return html
 show(p?'Fikrini düzenle':'Fikrini paylaş',html)
}
function publishIdea(ev,i){
 ev.preventDefault()
 const f=ev.target,fd=new FormData(f),p=projectAt(i)
 if(i!==-1&&!p)return
 const values=Object.fromEntries(['title','idea','goal'].map(k=>[k,fd.get(k).trim()]))
 const skills=teamSkills.filter(k=>fd.getAll('skills').includes(k)||p&&accepted(p).some(r=>r.skill===k))
 const error=f.querySelector('[role=alert]')
 if(!skills.length||Object.values(values).some(v=>!v))return error.textContent='Proje bilgilerini doldur ve en az bir beceri seç.'
 if(p){
 if(waiting(p).some(r=>!skills.includes(r.skill)))return error.textContent='Kaldıracağın role gelen istekleri önce yanıtla.'
 Object.assign(p,values,{skills})
 }else{
 db.projects??=[]
 i=db.projects.push({...values,skills,owner:db.id,id:crypto.randomUUID(),date:today(),requests:[],club:0,color:2,pattern:0})-1
 }
 persist();teamBoard();manageProject(i)
}
function myTeams(){
 show('Ekiplerim',myProjects().map((p,i)=>btn(`<b>${safe(p.title)}</b><br>${accepted(p).length+1} kişi · ${waiting(p).length} yeni istek · ${recruiting(p)?'Açık':'Kapalı'}`,'manageProject('+i+')')).join('')+btn('Yeni fikir paylaş','projectForm()','action'))
}
function manageProject(i){
 const p=projectAt(i)
 if(!p)return
 const pending=waiting(p),members=accepted(p),roles=needed(p)
 const decide=(r,action,label)=>btn(label,`teamDecision(${i},${p.requests.indexOf(r)},'${action}')`,'tab')
 show(safe(p.title),`<small class="journeyTag">HAMLE · EKİBİM · ${recruiting(p)?'YAYINDA':p.paused?'ALIM DURDU':'EKİP TAMAM'}</small>
 <p class="brief">${safe(p.idea)}</p><div class="teamSteps"><b>✓ Masa</b><b>${members.length?'✓ ':'02 '}Ekip</b><b>${p.result?'✓ ':'03 '}Adım</b></div>
 <div class="quick">${btn('Düzenle','projectForm('+i+')','tab')}${roles.length?btn(p.paused?'Alımı aç':'Alımı durdur','toggleProject('+i+')','tab'):''}</div>
 <h3>Gelen istekler · ${pending.length}</h3>${new Set(pending.map(r=>r.skill)).size<pending.length?'<p>Birini kabul ettiğinde aynı rol için diğer istekler reddedilir.</p>':''}
 ${pending.map(r=>`<div class="requestState"><b>${safe(r.name)} · ${r.skill}</b><p>${safe(r.note)}</p><div class="quick">${decide(r,'accepted','Kabul et')}${decide(r,'declined','Reddet')}</div></div>`).join('')||'<p>Bekleyen istek yok.</p>'}
 ${recruiting(p)?btn('Örnek üye olarak başvur','candidateForm('+i+')','box'):''}
 <h3>Ekip · ${members.length+1}</h3><p>Sen · Kurucu</p>
 ${members.map(r=>`<div class="row"><span>${safe(r.name)} · ${r.skill}</span>${decide(r,'removed','Çıkar')}</div>`).join('')}
 <p>${roles.length?'Aranan beceriler · '+roles.join(' · '):'Tüm roller doldu.'}</p>
 <h3>İlk adım</h3><p>${safe(p.goal)}</p>
 ${p.result?`<p>${safe(p.result)}</p>${btn('Yedi Günde İlk Adım','contest(2)')}`:members.length?`<form onsubmit="event.preventDefault();saveOutcome(${i},this.outcome.value)"><textarea name="outcome" required maxlength="350" placeholder="Denemeniz nasıl sonuçlandı?"></textarea><button class="action">Sonucu kaydet</button></form>`:''}
 <details><summary>İstek geçmişi</summary>${p.requests.filter(r=>r.status!=='pending').map(r=>`<p>${safe(r.name)} · ${r.skill} · ${{accepted:'Kabul edildi',declined:'Reddedildi',removed:'Ekipten ayrıldı'}[r.status]}</p>`).join('')||'Henüz karar yok.'}</details>
 ${btn('Açık ekipleri gör','teamBoard()','see')}${btn('Hamle’ye dön','hub(0)','see')}`)
}
function candidateForm(i){
 const p=projectAt(i)
 if(!p||!recruiting(p))return
 const names=['Ada','Can','Deniz','Ece','Ege','Bora','İpek','Arda','Sena','Mert'].filter(n=>!p.requests.some(r=>r.name===n&&['accepted','pending'].includes(r.status)))
 show('Örnek başvuru',`<p>${safe(p.title)} · Bu istek test hesabına gelir.</p><form class="founder" onsubmit="event.preventDefault();addCandidate(${i},this.person.value,this.skill.value,this.note.value)">
 <label>Örnek üye<select name="person">${names.map(n=>'<option>'+n+'</option>').join('')}</select></label>
 <label>Rol<select name="skill">${needed(p).map(k=>'<option>'+k+'</option>').join('')}</select></label>
 <textarea name="note" maxlength="220" placeholder="Ekibe nasıl katkı sunabilirsin?"></textarea>
 <button class="action" ${names.length?'':'disabled'}>Katılma isteği gönder</button></form>${btn('Ekibime dön','manageProject('+i+')','see')}`)
}
function addCandidate(i,name,skill,note){
 const p=projectAt(i)
 if(!p||!recruiting(p)||!needed(p).includes(skill)||!name||p.requests.some(r=>r.name===name&&['accepted','pending'].includes(r.status)))return
 p.requests.push({name,skill,note:note.trim(),date:today(),status:'pending'})
 refreshOwner(i)
}
function teamDecision(i,j,status){
 const p=projectAt(i),r=p?.requests[j]
 if(!r)return
 if(status==='removed'){
 if(r.status!=='accepted'||!confirm('Üye ekipten çıkarılsın mı? Alım açıksa rol yeniden listelenir.'))return
 }else if(r.status!=='pending'||!['accepted','declined'].includes(status)||!needed(p).includes(r.skill))return
 r.status=status;r.decided=today()
 if(status==='accepted')for(const other of waiting(p))if(other.skill===r.skill){other.status='declined';other.decided=today()}
 refreshOwner(i)
}
function toggleProject(i){const p=projectAt(i);if(p){p.paused=!p.paused;refreshOwner(i)}}
function saveOutcome(i,value){const p=projectAt(i);if(p&&accepted(p).length&&value.trim()){p.result=value.trim();refreshOwner(i)}}
function refreshOwner(i){
 persist()
 const board=document.querySelector('.teamBoard')
 if(board)teamBoard()
 else document.querySelectorAll('.teams .tracks').forEach(el=>el.innerHTML=listings().map(teamCard).join(''))
 const link=document.querySelector('.ownerLink');if(link)link.outerHTML=ownerLink()
 manageProject(i)
}
function ownerLink(){
 const total=myProjects().reduce((n,p)=>n+waiting(p).length,0)
 return btn('Ekiplerim · '+myProjects().length+' ekip · '+total+' yeni istek','myTeams()','box ownerLink')
}
