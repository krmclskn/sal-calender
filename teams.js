const openTeams=[
 {id:'yer',title:'Boş Masa',color:2,pattern:3,idea:'Kütüphaneye gitmeden hangi katta boş masa olduğunu görebilmek.',members:['Deniz · Yazılım'],goal:'İki katta doluluk bilgisini elle güncelleyip beş öğrenciyle deneyeceğiz.',roles:{Tasarım:'Tek bakışta okunabilen bir doluluk ekranı çiz.',Araştırma:'Beş öğrenciyle yer arama alışkanlıkları üzerine konuş.'}},
 {id:'malzeme',title:'Artan Parça',color:3,pattern:0,idea:'Maketlerden kalan malzemeleri çöpe gitmeden başka bir öğrenciyle buluşturmak.',members:['İpek · Tasarım','Ege · Araştırma'],goal:'Bir stüdyoda on malzemeyi listeleyip kaçının el değiştirdiğini ölçeceğiz.',roles:{Yazılım:'Malzeme ekleme ve ayırma işlemleri için basit bir prototip kur.'}},
 {id:'ses',title:'Sesli Rota',color:0,pattern:1,idea:'Kampüse yeni gelenler için öğrencilerin sesinden kısa yürüyüş rotaları hazırlamak.',members:['Ada · Ses tasarımı'],goal:'Üç duraklı bir rotayı ilk kez gelen iki kişiyle yürüyeceğiz.',roles:{İçerik:'Her durak için 30 saniyelik bir anlatı yaz.',Tasarım:'Yürürken takip edilebilecek bir rota kartı çiz.'}},
 {id:'sira',title:'Sıra Kimde?',color:1,pattern:2,idea:'Atölyede ortak kullanılan cihazlar için bekleme süresini görünür kılmak.',members:['Can · Donanım'],goal:'Tek cihaz için deneme sırası kurup bir gün boyunca bekleme sürelerini karşılaştıracağız.',roles:{Yazılım:'Sıraya katılma ekranını hazırla.',Araştırma:'Bekleme süresini ölç ve darboğazları not al.'}}
]
const application=t=>db.teamRequests?.[t.id]
const teamSkills=[...new Set(openTeams.flatMap(t=>Object.keys(t.roles)))]
function teamCard(t){
 const r=application(t),n=openTeams.indexOf(t)
 return btn(`<span class="teamArt" style="background:${inks[t.color][0]};color:${inks[t.color][1]}">${motif(t.pattern)}<strong>${t.title}</strong></span><span class="teamCopy"><small>${r?r.status:Object.keys(t.roles).length+' açık rol'}</small><span>${t.idea}</span><b>${Object.keys(t.roles).join(' · ')}</b></span>`,'teamDetail('+n+')','teamCard')
}
function teamShelf(){
 return `<section class="shelf teams"><div class="row"><h3>Açık ekipler</h3>${btn('Tümü '+icon('arrow'),'teamBoard()','see')}</div><div class="tracks">${openTeams.map(teamCard).join('')}</div></section>`
}
function teamBoard(which=-1){
 modal.close();page=0
 main.innerHTML=`<div class="hub teamBoard"><header>${btn('← Hamle','hub(0)','pill')}${btn('Keşfet', "feedIndex=-1;filter='Tümü';go(0);document.getElementById('explore').scrollIntoView()" ,'pill')}</header>
 <small>HAMLE / ÖRNEK EKİPLER</small><h1>Açık ekipler</h1><p>Bir fikrin olmasa da ekibe katılabilirsin. Hangi becerinle katkı sunmak istersin?</p>
 <div class="teamFilters">${['Tümü','İsteklerim',...teamSkills].map((s,i)=>btn(s,'teamBoard('+(i-1)+')','tab '+(which===i-1?'selected':''))).join('')}</div>
 <div class="teamGrid">${openTeams.filter(t=>which===-1||(which===0?!!application(t):Object.hasOwn(t.roles,teamSkills[which-1]))).map(teamCard).join('')||'<p>Henüz bir katılma isteğin yok.</p>'}</div></div>`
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
 }else document.querySelectorAll('.teams .tracks').forEach(el=>el.innerHTML=openTeams.map(teamCard).join(''))
 teamDetail(i)
}
