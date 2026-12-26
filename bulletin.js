const formats=['Etkinlik','Quest','Kısa test','Duyuru']
const clubPosts=c=>(db.posts||[]).map((p,i)=>({...p,i})).filter(p=>p.c===c).reverse().sort((a,b)=>Number(!!b.pin)-Number(!!a.pin))
const postCard=p=>btn('<span>'+safe(p.title)+'</span><small>'+(p.pin?'★ ':'')+(p.answers?p.choice==null?'Test':'Yanıtlandı':'Duyuru')+'</small>','readPost('+p.i+')')
function bulletin(c){
 const posts=clubPosts(c).filter(p=>!p.hidden)
 return posts.length||db.bulletins?.[c]?bulletinHeading(c)+posts.map(postCard).join(''):''
}
function desk(c,title,body,back=false){
 modal.close();page=0
 main.innerHTML=`<div class="desk"><header>${btn(back?'← Bülten':'← Topluluk',(back?'bulletinEditor':'hub')+'('+c+')','pill')}${btn('SAL','go(0)','pill')}</header>
 <div class="deskHead">${c===2?'<img alt="Spatial Games" src="/spatial.jpg">':'<strong>'+safe(teamNames[c])+'</strong>'}<small>Yönetici</small></div>
 <h1>${title}</h1>${body}</div>`
 scrollTo(0,0);draw()
}
function bulletinEditor(c){
 if(!canEditClub(c))return
 const posts=clubPosts(c)
 const list=posts.map(p=>`<article><small>${p.answers?'Test':'Duyuru'} · ${p.hidden?'Gizli':p.pin?'Sabitlendi':'Yayında'}</small><strong>${safe(p.title)}</strong>
 <div>${btn('Düzenle','composePost('+c+','+(p.answers?2:3)+','+p.i+')','tab')}
 ${btn(p.hidden?'Göster':'Gizle','togglePost('+p.i+',false)','tab')}
 ${p.hidden?'':btn(p.pin?'Sabitlemeyi kaldır':'Üste sabitle','togglePost('+p.i+',true)','tab')}</div></article>`).join('')
 const events=db.events.map((e,i)=>e.c===c&&!e.past&&e.limit?btn(safe(e.title)+'<small>'+safe(e.status)+'</small>','sessionView('+i+')','deskRow'):'').reverse().join('')
 const quests=db.custom.map((q,i)=>q[8]===c?btn(safe(q[0])+'<small>Quest · Yayında</small>','detail('+(12+programs.length+i)+')','deskRow'):'').reverse().join('')
 const drafts=Object.entries(db.editor||{}).filter(([,v])=>v.c===c).map(([,v])=>btn(safe(v.data.headline||formats[v.kind])+'<small>Devam et</small>','composePost('+c+','+v.kind+','+v.id+')','deskRow')).join('')
 desk(c,safe(db.bulletins?.[c]?.title||'Bültenim'),`<div class="row">${btn('Bülteni düzenle','editHeading('+c+')','tab')}${btn('Topluluğu aç','hub('+c+')','see')}</div><h2>Şablon seç</h2>
 <div class="templates">${formats.map((t,k)=>btn(motif(k)+'<b>'+t+'</b><small>'+['Afiş ve kayıt','Adımlar ve teslim','Soru ve seçenekler','Kısa mesaj'][k]+'</small>',k?'composePost('+c+','+k+')':'booking(true,'+c+')','format')).join('')}</div>
 ${drafts||db.drafts?.['bulletin'+c]?'<h2>Taslaklar</h2>'+drafts+(db.drafts?.['bulletin'+c]?btn('Etkinlik taslağı<small>Devam et</small>','booking(true,'+c+')','deskRow'):''):''}
 <h2>Testler ve duyurular</h2>${list||'<p>İlk testini veya duyurunu yukarıdan oluştur.</p>'}
 <h2>Etkinlikler ve questler</h2>${events+quests}`)
}
function togglePost(i,pin){
 const p=db.posts[i]
 if(!canEditClub(p.c))return
 if(pin){
 const next=!p.pin
 db.posts.forEach(x=>{if(x.c===p.c)x.pin=false})
 p.pin=next
 }else{p.hidden=!p.hidden;p.pin=false}
 persist();bulletinEditor(p.c)
}
function composePost(c,kind,id=-1){
 if(!canEditClub(c))return
 const old=db.posts?.[id],key=[c,kind,id].join('-')
 if(id>=0&&old?.c!==c)return
 const samples=[{}, {headline:'İlk 60 saniye',body:'Son Sinyal’i ilk kez oynayan birini gözlemle.',steps:'İlk dakika boyunca ipucu verme.\nDuraksadığı ilk anı not et.',ask:'Bir gözlem ve bir iyileştirme önerisi',time:'15 dk'},
 {headline:'Oyun testi',body:'Oyuncu takıldığında ilk ne yaparsın?',a:'Sessizce gözlemlerim',b:'Çözümü gösteririm',correct:'0'},
 {headline:'Yeni bölüm hazır',body:'İlk deneme için Test Masası’na kayıtlar açıldı.'}]
 const data=db.editor?.[key]?.data||(old?{headline:old.title,body:old.body,a:old.answers?.[0],b:old.answers?.[1],correct:old.correct}:c===2?samples[kind]:{})
 const field=(label,k,n=80,multi=false)=>`<label>${label}${multi?`<textarea name="${k}" required maxlength="${n}">${safe(data[k]||'')}</textarea>`:`<input required maxlength="${n}" name="${k}" value="${safe(data[k]||'')}">`}</label>`
 desk(c,formats[kind]+(old?' düzenle':' oluştur'),`<form class="compose">
 ${field('Başlık','headline',kind===1?26:56)}${field(['','Görev','Soru','Metin'][kind],'body',600,true)}
 ${kind===1?field('Süre','time',20)+field('Adımlar · Her satıra bir adım','steps',800,true)+field('Teslimde ne istiyorsun?','ask',180):''}
 ${kind===2?field('A seçeneği','a')+field('B seçeneği','b')+`<label>Doğru cevap<select name="correct"><option value="0">A</option><option value="1" ${+data.correct===1?'selected':''}>B</option></select></label>`:''}
 <p role="status">Değişiklikler taslak olarak saklanır.</p><button class="action">Önizle</button></form>`,true)
 const f=main.querySelector('.compose'),status=f.querySelector('p')
 function save(){
 const data=Object.fromEntries(new FormData(f))
 db.editor??={};db.editor[key]={c,kind,id,data};persist();status.textContent='Taslak kaydedildi'
 return data
 }
 f.oninput=save
 f.onsubmit=ev=>{
 ev.preventDefault()
 const fields=save()
 for(const k in fields)fields[k]=fields[k].trim()
 const {headline:title,body,a,b,correct,steps,time,ask}=fields
 if(Object.values(fields).includes('')||kind===2&&a===b){status.textContent='Alanları doldur ve farklı seçenekler kullan.';return}
 const p={c,title,body,i:id}
 if(kind===2)Object.assign(p,{answers:[a,b],correct:+correct})
 const q=kind===1?[title,'Görev',time,0,0,body,steps.split('\n').filter(Boolean).join('|'),ask,c]:null
 const html=q?`<div class="hero">${poster(catalog.length,q)}</div><h2>${safe(title)}</h2><small>${safe(time)} · Damgasız</small><p>${safe(body)}</p><ol>${q[6].split('|').map(t=>'<li>'+safe(t)+'</li>').join('')}</ol><strong>Teslim</strong><p>${safe(ask)}</p>`:
 `<div inert>${postCard(p)}</div><h2>${safe(title)}</h2><p>${safe(body)}</p>${p.answers?p.answers.map(t=>'<div class="box">'+safe(t)+'</div>').join(''):''}`
 confirmPreview(html,old?'Güncelle':'Yayınla',async()=>{
 if(!canEditClub(c))return
 if(q){if(!await run('publish',{spec:q}))return}
 else{
 db.posts??=[];delete p.i
 if(old){
 if(old.body!==p.body||JSON.stringify(old.answers)!==JSON.stringify(p.answers))delete old.choice
 Object.assign(old,p)
 }else db.posts.push(p)
 }
 delete db.editor[key];persist();bulletinEditor(c)
 })
 }
}
function confirmPreview(html,label,commit){
 show('Önizleme',html+'<p role="alert"></p>'+btn(label,'','action confirmPublish')+btn('← Düzenlemeye dön','modal.close()','box'))
 const button=modal.querySelector('.confirmPublish')
 button.onclick=async()=>{button.disabled=true;try{await commit()}finally{button.disabled=false}}
}
function previewBooking(e,f){
 confirmPreview(cover(e)+'<p>'+safe(teamNames[e.c])+' · '+safe(e.venue)+' · '+e.start+'–'+e.end+'</p><p>'+safe(e.task)+'</p><strong>'+e.limit+' açık yer</strong><p>SAL onayından sonra davetlerde görünür.</p>','Onaya gönder',()=>{
 const issue=submitBooking(e)
 if(issue){modal.querySelector('[role=alert]').textContent=issue;return}
 delete db.drafts[f.dataset.kind];persist();bulletinEditor(e.c)
 })
}
function bulletinHeading(c,s=db.bulletins?.[c]){
 return '<h2>'+safe(s?.title||'Topluluk bülteni')+'</h2>'+(s?.intro?'<p>'+safe(s.intro)+'</p>':'')
}
function editHeading(c){
 if(!canEditClub(c))return
 const current=db.bulletins?.[c]||{}
 desk(c,'Bülteni düzenle',`<form class="compose">
 <label>Bülten adı<input name="headline" maxlength="44" required value="${safe(current.title||'Topluluk bülteni')}"></label>
 <label>Giriş yazısı<textarea name="intro" maxlength="220" placeholder="Bu hafta toplulukta neler var?">${safe(current.intro||'')}</textarea></label>
 <button class="action">Önizle</button></form>`,true)
 main.querySelector('form').onsubmit=ev=>{
 ev.preventDefault()
 const f=ev.target
 const settings={title:f.headline.value.trim(),intro:f.intro.value.trim()}
 if(!settings.title)return
 confirmPreview(bulletinHeading(c,settings)+'<div inert>'+clubPosts(c).filter(p=>!p.hidden).map(postCard).join('')+'</div>','Kaydet',()=>{
 if(!canEditClub(c))return
 db.bulletins??={};db.bulletins[c]=settings;persist();bulletinEditor(c)
 })
 }
}
