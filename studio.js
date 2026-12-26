const inks=[['#ff582d','#821932'],['#f4eedb','#ff582d'],['#c5afff','#4821b7'],['#c5ed96','#155c49'],['#244eff','#99ccff'],['#090909','#c5afff']]
function motif(n){
 const repeat=(count,fn)=>Array.from({length:count},(_,j)=>fn(j)).join('')
 const art=[
 repeat(14,j=>`<ellipse cx="50" cy="50" rx="18" ry="51" transform="rotate(${j*180/14} 50 50)" fill="none" stroke="currentColor" stroke-width="1.6"/>`),
 repeat(28,j=>`<ellipse cx="50" cy="25" rx="4" ry="25" transform="rotate(${j*360/28} 50 50)"/>`),
 repeat(50,j=>`<rect x="${j%5*20+Math.floor(j/5)%2*10}" y="${Math.floor(j/5)*10}" width="10" height="10"/>`),
 repeat(18,j=>`<path d="M-2 ${j*6}q25 30 52 0t52 0" fill="none" stroke="currentColor" stroke-width="2.6"/>`)]
 return `<svg class="motif" aria-hidden="true" viewBox="0 0 100 100" fill="currentColor">${art[n]}</svg>`
}
function cover(e,tiny=false){
 if(!e.art&&e.title===clubsLive[e.c]?.[3]){
 if(!tiny)return sampleBill(e)
 return '<span class="cover mini" style="background:center/cover url(/'+['fikir.png','coffee.jpg','games.jpg','code.jpg'][e.c]+')"></span>'
 }
 const p=e.art||{},c=p.color??(e.c%6),photo=p.photo?.startsWith('data:image/jpeg;base64,')
 const title=e.title||'Etkinlik adı'
 return `<span class="cover pos${p.align||0} ${tiny?'mini':''}" style="background:${inks[c][0]};color:${inks[c][1]}">${photo?'<img alt="" src="'+safe(p.photo)+'">':motif(p.pattern??e.c%4)}${tiny?'':`<b style="font-size:${title.length>38?6.6:title.length>22?8.4:12}cqw;color:${photo||c>3?'white':'#090909'}">${safe(title)}</b><small>${formatDay(e.date)} · ${e.start}</small>`}</span>`
}
function directory(){
 modal.close();page=0
 if(location.hash!=='#topluluklar')history.pushState({},'','#topluluklar')
 const month=db.events.filter(e=>e.date.startsWith(today().slice(0,7))&&e.limit&&e.status==='Onaylandı'&&e.c<4)
 const featured=clubsLive.map((_,c)=>month.filter(e=>e.c===c).sort((a,b)=>Number(a.past||a.date<today())-Number(b.past||b.date<today())||a.date.localeCompare(b.date))[0]).filter(Boolean).sort((a,b)=>a.date.localeCompare(b.date))
 main.innerHTML=`<div class="hub directory"><header>${btn('← SAL','go(0)','pill')}<small>İTÜ / ÖRNEK</small></header><h1>Topluluklar</h1>
 <h2>Bu ay SAL’da</h2><div class="monthly">${featured.map(e=>btn(cover(e)+'<span>'+safe(teamNames[e.c])+'</span>','sessionView('+db.events.indexOf(e)+')','feature')).join('')||'<p>Bu ay henüz etkinlik yok.</p>'}</div>
 <input type="search" aria-label="Topluluk ara" placeholder="Topluluk ara" oninput="activeRows(this.value)">
 <div id="activeRows"></div></div>`
 activeRows('');scrollTo(0,0)
}
function activeRows(q){
 const norm=t=>t.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 document.getElementById('activeRows').innerHTML=clubsLive.map((v,c)=>({...clubStats(c),c})).sort((a,b)=>b.date.localeCompare(a.date)).filter(x=>norm(teamNames[x.c]).includes(norm(q.trim()))).map(({all,count,c,total,date})=>btn(`<span class="emblem">${[ '<span class="hamMark"></span>',logo(3),'<img src="/spatial.jpg" alt="">',logo(9)][c]}</span><span><strong>${teamNames[c]}</strong><small>${all.length} etkinlik · ${count} dış katılımcı · ${total} puan</small><small>${date?'Son etkinlik · '+formatDay(date):'Henüz etkinlik yok'}${db.follow.includes(c)?' · Takiptesin':''}</small></span>`,'hub('+c+')','communityRow')).join('')||'<p>Eşleşen aktif topluluk yok.</p>'
}
const teamDemo=[['Tasarım','Ada','Birlikte ilk ekranı çizebiliriz.'],['Yazılım','Deniz','Çalışan bir demo hazırlayabiliriz.'],['Araştırma','Can','Üç kişiyle deneme planlayabiliriz.']]
function hamleFlow(step){
 const x=db.hamle||{},progress=x.result?3:x.partner!=null?2:x.idea?1:0
 const s=step??Math.min(progress,2)
 return `<section id="hamleFlow"><div class="milestones">${['Masa','Ekip','Adım'].map((t,i)=>`<button onclick="switchStage(${i})" ${i>progress?'disabled':''} aria-pressed="${i===s}"><small>${progress>i?'✓':'0'+(i+1)}</small>${t}</button>`).join('')}</div>
 <form class="pathForm" onsubmit="saveStage(event,${s})">
 ${s===0?`<h2>Masaya ne getiriyorsun?</h2><div class="duo">${['Bir fikrim var','Beceri sunuyorum'].map((t,i)=>`<label><input type="radio" name="mode" onchange="this.form.idea.placeholder=this.value==='1'?'Ekibe hangi becerinle katkıda bulunabilirsin?':'Kampüste hangi sorunu çözmek istersin?'" value="${i}" ${(x.mode||'0')==i?'checked':''}>${t}</label>`).join('')}</div>
 <textarea name="idea" required maxlength="200" placeholder="${x.mode==='1'?'Ekibe hangi becerinle katkıda bulunabilirsin?':'Kampüste hangi sorunu çözmek istersin?'}">${safe(x.idea||'')}</textarea>
 <label>Ekibinde hangi beceri eksik?<select name="need">${listOptions(teamDemo.map(a=>a[0]))}</select></label>
 <button class="action">Ekip arkadaşı bul</button>`:`<small>${x.mode==='1'?'BECERİM':'FİKRİM'}</small><h3>${safe(x.idea)}</h3>
 ${s===1?`<h2>Ekibini kur</h2><p>Örnek üyeler · Gerçek davet gönderilmez.</p>${[+x.need,(+x.need+1)%3,(+x.need+2)%3].map(i=>`<label class="member"><input required type="radio" name="partner" value="${i}" ${i===x.partner?'checked':''}><span><b>${teamDemo[i][1]} · ${teamDemo[i][0]}</b>${i===+x.need?' · Eşleşme':''}<small>${teamDemo[i][2]}</small></span></label>`).join('')}
 <button class="action">Birlikte ilk adımı seç</button>`:`<p>Sen + ${teamDemo[x.partner][1]} · ${teamDemo[x.partner][0]} (örnek)</p>
 ${!x.plan?`<h2>7 günde ne deneyeceksiniz?</h2><p>${teamDemo[x.partner][2]}</p><textarea required name="plan" maxlength="250" placeholder="Kim ne yapacak? Başarıyı nasıl ölçeceksiniz?"></textarea><button class="action">Denemeyi başlat</button>`:`<small>HEDEF · ${formatDay(x.end)}</small><h3>${safe(x.plan)}</h3>
 ${x.result?`<h2>İlk adım tamam</h2><p>${safe(x.result)}</p>${btn('Yedi Günde İlk Adım · Yarışma','contest(2)','action')}${btn('Yeni deneme','newTrial()')}`:'<textarea required name="result" placeholder="Ne denediniz, ne öğrendiniz?" maxlength="450"></textarea><button class="action">Sonucu kaydet</button>'}`}`}`}
 </form></section>`
}
function switchStage(s){
 document.getElementById('hamleFlow').outerHTML=hamleFlow(s)
 const sel=document.querySelector('#hamleFlow select')
 if(sel)sel.value=db.hamle?.need||0
}
function saveStage(ev,s){
 ev.preventDefault()
 const f=ev.target,v=Object.fromEntries(new FormData(f)),x=db.hamle||{}
 for(const k of ['idea','plan','result'])if(k in v&&!v[k].trim())return f.elements[k].focus()
 if(s===0){
 const changed=['idea','need','mode'].some(k=>v[k]!==x[k])
 if(changed&&x.partner!=null&&!confirm('Yeni masa ile ekip ve deneme sıfırlansın mı?'))return
 if(changed)db.hamle={...v,created:today()}
 }else if(s===1){
 if(+v.partner!==x.partner&&x.plan&&!confirm('Yeni ekip için deneme sıfırlansın mı?'))return
 if(+v.partner!==x.partner){delete x.plan;delete x.result}
 x.partner=+v.partner
 }else if(v.plan){x.plan=v.plan;x.end=dayOffset(7)}
 else{x.result=v.result;x.completed=today()}
 persist();switchStage(Math.min(s+1,2))
}
function newTrial(){
 const x=db.hamle
 ;(x.archive??=[]).push({plan:x.plan,result:x.result,end:x.end})
 delete x.plan;delete x.result;persist();switchStage(2)
}
function studioPage(title,body,back='schedule()'){
 modal.close()
 main.innerHTML=`<div class="studio"><header>${btn('← '+(back==='schedule()'?'Takvim':'Etkinlik aç'),back,'pill')}${btn('SAL','go(0)','pill')}</header><h1>${title}</h1>${body}</div>`
 scrollTo(0,0)
}
function designer(title){
 return `<aside>${title}<div id="artPreview"></div><h2>Kapağını tasarla</h2><div id="artTools"></div>
 <label class="photoPick">Görsel yükle<input type="file" accept="image/*" onchange="uploadArt(this)"></label><small role="status"></small></aside>`
}
function changeArt(k,n){
 const f=document.querySelector('.booking')
 if(k==='pattern'||k==='color'||k==='photo')delete f.art.photo
 if(k!=='photo')f.art[k]=n
 f.oninput()
}
function renderArt(data){
 const art=data.art
 document.getElementById('artPreview').innerHTML=cover({...data,date:data.date||today()})
 const options=(key,labels)=>`<div class="designOptions">${labels.map((name,i)=>`<button aria-label="${name}" aria-pressed="${i===art[key]&&!(art.photo&&key!=='align')}" onclick="changeArt('${key}',${i})" type="button">${key==='color'?'<span style="background:'+inks[i][0]+'"></span>':key==='pattern'?motif(i):name}</button>`).join('')}</div>`
 document.getElementById('artTools').innerHTML=options('pattern',['Yörünge','Işın','Dama','Dalga'])+options('color',['Turuncu','Krem','Mor','Yeşil','Mavi','Siyah'])+options('align',['Üst','Orta','Alt'])+(art.photo?btn('Görseli kaldır',"changeArt('photo',0)",'see'):'')
}
async function uploadArt(input){
 const file=input.files[0],f=document.querySelector('.booking'),status=f.querySelector('aside small[role]')
 if(!file)return
 try{
 status.textContent='Görsel hazırlanıyor…'
 const image=await createImageBitmap(file)
 const canvas=document.createElement('canvas'),w=image.width,h=image.height,size=Math.min(w,h)
 canvas.width=canvas.height=640
 canvas.getContext('2d').drawImage(image,(w-size)/2,(h-size)/2,size,size,0,0,640,640)
 image.close()
 if(!f.isConnected)return
 f.art.photo=canvas.toDataURL('image/jpeg',.75)
 f.oninput();status.textContent='Görsel eklendi.'
 }catch{delete f.art.photo;status.textContent='Görsel eklenemedi. Daha küçük bir JPEG veya PNG dene.'}
 input.value=''
}
