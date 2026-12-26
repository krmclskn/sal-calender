// Fotoğraflar: Unsplash lisansı. Kaynak bağlantıları her dersin altında.
const mcpSeries = [
 {
  name:'Protokol',title:'MCP nasıl çalışır?',time:'8–10 dk',
  photo:['scottrodgerson','PSpf_XgOM5w'],
  lead:'Bir asistan, daha önce görmediği bir aracın adını ve hangi bilgileri istediğini nasıl öğrenir? İlk bağlantıdan araç listesine kadar izi takip et.',
  steps:[
   ['Üç tarafı tanı',`<p><b>MCP (Model Context Protocol)</b>, yapay zekâ uygulamalarının dış sistemlerin sunduğu yetenekleri keşfetmesine ve kullanmasına yarayan açık bir iletişim standardıdır.</p>
    <p>Bir metin sayacı düşün. <b>Host</b> konuşmayı ve izinleri yöneten uygulamadır. İçindeki <b>istemci</b> protokol mesajlarını taşır. <b>Sunucu</b> sayacı tanıtır ve istendiğinde çalıştırır.</p>
    <p>Sayma kuralı sunucuda kalır. Birden fazla uyumlu uygulama aynı aracın tanımını okuyabilir.</p>
    <div class="mcpTry"><b>Metni hangi taraf sayar?</b><br>
    <button onclick="mcpQuiz(this,0)">Host</button><button onclick="mcpQuiz(this,1)">İstemci</button><button onclick="mcpQuiz(this,2)">Sunucu</button><output aria-live="polite"></output></div>`,
    'Üç tarafın görevini ayırt ettim.'],
   ['Bağlantının yolunu seç',`<p>Aynı bilgisayarda istemci sunucuyu bir alt süreç olarak başlatabilir. <b>stdio</b> ile istekler standart girişten gelir, yanıtlar standart çıkıştan döner.</p>
    <p>Uzak bir sunucuya bağlanırken <b>Streamable HTTP</b> kullanılabilir. İstemci bu kez sunucunun adresine istek gönderir. Korunan veriye erişim için ayrıca yetki gerekir.</p>
    <p>Kurulum ekranında bir çalıştırma komutu ve dosya yolu görüyorsan yerel süreci, HTTPS adresi görüyorsan uzak bağlantıyı araştır. Bu serinin son dersinde stdio kullanacağız.</p>`,
    'Yerel bağlantı ile HTTP bağlantısını ayırdım.'],
   ['Üç yeteneği karşılaştır',`<p><b>Tool · Araç</b> işi yapar. Metni verir, sayıyı alırsın.</p>
    <p><b>Resource · Kaynak</b> okunabilecek bilgiyi sunar. Örneğin sayacın noktalama kuralını açıklayan bir belge.</p>
    <p><b>Prompt · İstem</b> tekrar kullanılabilen bir mesaj şablonu verir. Örneğin “Bu metni anlamını koruyarak kısalt.” Şablonu almak metni kendiliğinden kısaltmaz.</p>
    <details><summary>“Sayım kuralını bul, sonra metni say.” Hangileri gerekir?</summary><p>Sunucu kuralı bir kaynak olarak yayımladıysa önce kaynak okunur, sonra araç çağrılır. Üç yeteneğin de sunulması zorunlu değildir.</p></details>`,
    'Okuma, şablon alma ve işlem çağrısını ayırdım.'],
   ['İlk mesajı oku',`<p>İstemci <b>tools/list</b> ile kullanılabilir araçları sorar. Aşağıdaki örnekte yalnızca inceleyeceğimiz alanlar gösteriliyor.</p>
    <div class="mcpTry"><button onclick="mcpList(this)">tools/list →</button><output aria-live="polite">Henüz araç listesi alınmadı.</output></div>
    <p>Adı ve istenen alanı bul. Bu aşamada sayacın döndürdüğü bir sayı yok. İkinci derste keşfettiğin aracı <b>tools/call</b> ile çalıştıracaksın.</p>`,
    'Araç adını ve zorunlu girdisini buldum.']
  ],
  refs:[['MCP mimarisi','https://modelcontextprotocol.io/docs/learn/architecture'],['Sunucu yetenekleri','https://modelcontextprotocol.io/docs/learn/server-concepts']]
 },
 {
  name:'Araç çağrısı',title:'İstekten yanıta',time:'10–15 dk',
  photo:['jakewalker','MPKQiDpMyqU'],
  lead:'İlk derste metin_say aracını keşfettin. Şimdi geçerli bir istek kur, yanıtı incele ve hatalı bir girdiyi düzelt.',
  steps:[
   ['Sözleşmeyi çöz',`<p>Aracın <b>inputSchema</b> alanı kabul edilen girdiyi tarif eder. Bu dersin sayacı tek bir metin alır. Baş ve sondaki boşluklar temizlendikten sonra uzunluk 1–500 arasında olmalıdır.</p>
   <div class="copy"><b>Girdi şemasının özeti</b><div>{
  "type": "object",
  "properties": {
    "metin": {"type":"string","minLength":1,"maxLength":500}
  },
  "required": ["metin"],
  "additionalProperties": false
}</div><button onclick="gCopy(this)">Şemayı kopyala</button></div>
   <p><b>required</b> alanın zorunlu olduğunu, <b>additionalProperties: false</b> fazladan alan kabul edilmediğini söyler. 42 bir sayı, "42" ise geçerli bir metindir.</p>`,
   'Hangi girdilerin kabul edileceğini belirledim.'],
   ['Bir araç çağrısı hazırla',`<p>Alttaki metni değiştir. İstemcinin göndereceği araç adı ve argümanları izle. Ardından sayacı çalıştır.</p>
    <div class="mcpTry"><label>Gönderilecek metin<input id="mcpInput" oninput="mcpSim()" value="Merhaba açık dünya"></label><pre id="mcpRequest"></pre>
    <button onclick="mcpSim(true)">tools/call →</button><button onclick="mcpSim(true,true)">Hatalı tür dene</button>
    <output aria-live="polite" id="mcpResponse"></output></div>
    <small>Tarayıcıda çalışan bir canlandırma. Ağ isteği yapılmaz. Okunabilirlik için JSON-RPC zarfı ve protokol üst verileri gösterilmez.</small>
    <p>Önce “bir iki”, sonra “bir,iki” yaz. Sayacın kuralı boşlukla ayrılan parçaları saymak. Virgül tek başına ayırıcı değil.</p>`,
   'İki farklı girdiyle sonucu karşılaştırdım.'],
   ['Yanıtı doğrula',`<p>“Merhaba açık dünya” için beklenen yanıtı incele.</p>
   <div class="copy"><b>Araç sonucu</b><div>{
  "content": [{"type":"text","text":"3"}],
  "structuredContent": {"adet":3}
}</div></div>
   <p><b>content</b> metin olarak okunabilir. <b>structuredContent</b> içindeki adet ise başka bir programın doğrudan kullanabileceği bir sayıdır. Bunlar aynı sonucun iki gösterimi.</p>
   <p>Bir yanıtı istekle eşleştirmek için JSON-RPC kimliği kullanılır. Örneğin 7 numaralı isteğin cevabı aynı 7 kimliğini taşır.</p>`,
   'Metin çıktısı ile sayısal çıktıyı ayırdım.'],
   ['Hatalı çağrıyı düzelt',`<p>İkinci adımdaki <b>Hatalı tür dene</b> düğmesi metin yerine sayı gönderir. Hata görürsen önce sözleşmedeki türü kontrol et. Normal çağrıya dön, metin kutusuna 42 yaz ve yeniden çalıştır.</p>
    <p>Boş metin de reddedilir. Hata yanıtını sıfır sonuç olarak yorumlama. İstemci sunucuya ulaşamıyorsa önce bağlantıyı, sunucu girdiyi reddediyorsa alanları kontrol et.</p>
    <details><summary>Son kontrol · "42" neden 1 döndürüyor?</summary><p>Tek bir parça gönderdin. Araç sayısal değeri hesaplamıyor, boşlukla ayrılmış parçaları sayıyor.</p></details>`,
    'Hata ürettim ve doğru girdiyi yeniden gönderdim.']
  ],
  refs:[['MCP araçları','https://modelcontextprotocol.io/specification/2026-07-28/server/tools'],['JSON Schema','https://json-schema.org/understanding-json-schema/reference/object']]
 },
 {
  name:'Tam kurulum',title:'Kendi sunucunu kur',time:'25–35 dk',
  photo:['imgix','pgdaAwf6IJg'],locked:true,
  lead:'İlk iki derste incelediğin metin_say aracını gerçek bir MCP sunucusunda çalıştır. İstemciyi bağla, araç listesini al ve sonucu otomatik testlerle doğrula.',
  outline:['Node.js ve resmî MCP SDK kurulumu','Araç şeması ve sunucu kodu','stdio üzerinden istemci bağlantısı','Geçerli çağrı, hatalı girdi ve otomatik testler']
 }
]
if(freeLab)demoCourse(mcpSeries)
const mcpLock='<svg class="mcpLock" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="9" width="14" height="9" rx="2"/><path d="M6 9V6a4 4 0 1 1 8 0v3"/></svg>'
let mcpCurrent=0
const mcpStore=mcpSeries.map(({steps},i)=>{
 if(!steps)return null
 const state={done:[],place:0,joined:false,memo:''}
 try{
  const saved=JSON.parse(salStore.getItem('salMcpSeries2-'+i)||'{}')
  const valid=n=>Number.isInteger(n)&&n>=0&&n<steps.length
  if(Array.isArray(saved.done))state.done=[...new Set(saved.done.filter(valid))]
  if(valid(saved.place))state.place=saved.place
  if(typeof saved.memo==='string')state.memo=saved.memo
  state.joined=!!saved.joined
 }catch{}
 return state
})
function mcpSave(){
 try{salStore.setItem('salMcpSeries2-'+mcpCurrent,JSON.stringify(mcpStore[mcpCurrent]))}
 catch{document.getElementById('mcpStorage').textContent='İlerleme bu tarayıcıda saklanamadı.'}
}
function mcpCards(){
 return mcpSeries.map((s,i)=>{
  const p=mcpStore[i]
  if(!['Tümü','Yazılım'].includes(filter)&&!(filter==='Katıldıklarım'&&p?.joined))return ''
  const status=s.locked?mcpLock+' Premium':p.done.length===s.steps.length?'✓ Tamamlandı':p.joined?p.done.length+' / '+s.steps.length+' adım':'Yazılım'
  return `<button class="card mcp${i+1}" id="mcpCard${i}" onclick="openMcp(${i})">
   <div class="poster mcpPoster"><span class="mcpShot"></span><div class="title">MCP ${i+1}<small>${s.name}</small></div>
   <span class="badge">${status}</span><span class="mcpSteps" aria-hidden="true">${mcpSeries.map((_,j)=>'<i class="'+(j===i?'active':'')+'"></i>').join('')}</span></div>
   <div class="row meta"><span>${s.time}</span>${s.locked?mcpLock:icon('arrow')}</div></button>`
 }).join('')
}
function mcpQuiz(button,i){
 const area=button.parentNode
 area.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===button))
 area.querySelector('output').textContent=['Host uygulama izinleri ve görüşmeyi yönetir. Yeniden dene.','İstemci çağrıyı iletir. İşlev nerede çalışır?','Doğru. Bu örnekte sayma kodunu sunucu çalıştırır.'][i]
}
function mcpList(button){
 button.nextElementSibling.textContent='Araç: metin_say · Zorunlu alan: metin · Tür: string'
 button.textContent='✓ 1 araç bulundu'
}
function mcpSim(run=false,invalid=false){
 const metin=invalid?42:document.getElementById('mcpInput').value
 document.getElementById('mcpRequest').textContent=JSON.stringify({name:'metin_say',arguments:{metin}},null,2)
 const output=document.getElementById('mcpResponse')
 if(!run){output.textContent='';return}
 if(typeof metin!=='string'||!metin.trim()||metin.trim().length>500){
  output.textContent=invalid?'Hata · Sayı geldi. Metin bekleniyor.':'Hata · Boşluklar temizlendikten sonra 1–500 karakter gerekli.'
  return
 }
 const adet=metin.trim().split(/\s+/u).length
 output.textContent='Sonuç · '+JSON.stringify({content:[{type:'text',text:String(adet)}],structuredContent:{adet}})
}
function mcpBack(){
 render()
 const card=document.getElementById('mcpCard'+mcpCurrent)
 if(card){card.focus({preventScroll:true});card.scrollIntoView({block:'center'})}
 else document.getElementById('explore').scrollIntoView()
}
function mcpPaint(){
 const s=mcpSeries[mcpCurrent],p=mcpStore[mcpCurrent],n=s.steps.length
 const area=document.getElementById('lesson')
 const all=p.done.length===n
 area.querySelector('.gbar b').textContent=p.done.length+' / '+n+' adım'
 area.querySelector('.begin').textContent=all?'✓ Tamamlandı · Tekrar oku':p.joined?'Kaldığın yerden devam et →':'Derse başla →'
 area.querySelector('.finish').hidden=!all
 const rail=area.querySelectorAll('.rail i'),index=area.querySelectorAll('.jump')
 area.querySelectorAll('.check').forEach((b,i)=>{
  const yes=p.done.includes(i)
  b.setAttribute('aria-pressed',yes);b.classList.toggle('yes',yes)
  b.lastElementChild.textContent=yes?'✓':'○'
  rail[i].classList.toggle('filled',yes)
  index[i].textContent=(yes?'✓ ':'0'+(i+1)+'  ')+s.steps[i][0]
  if(i===p.place)index[i].setAttribute('aria-current','step')
  else index[i].removeAttribute('aria-current')
 })
}
function mcpJump(i){
 const p=mcpStore[mcpCurrent]
 p.joined=true;p.place=i;mcpSave();mcpPaint()
 document.getElementById('mcpStep'+i).scrollIntoView({block:'start'})
}
function mcpMark(i){
 const p=mcpStore[mcpCurrent],steps=mcpSeries[mcpCurrent].steps
 p.joined=true
 if(p.done.includes(i)){p.done=p.done.filter(j=>j!==i);p.place=i}
 else{p.done.push(i);p.place=Math.max(0,steps.findIndex((_,j)=>!p.done.includes(j)))}
 mcpSave();mcpPaint()
 if(p.done.length===steps.length)document.querySelector('#lesson .finish').scrollIntoView({block:'center'})
}
function mcpReset(){
 if(confirm('Bu dersteki ilerlemeyi sıfırla? Notların ve diğer dersler korunur.')){
  mcpStore[mcpCurrent].done=[];mcpJump(0)
 }
}
function openMcp(i){
 const s=mcpSeries[i],p=mcpStore[i]
 mcpCurrent=i
 const rail=mcpSeries.map((v,j)=>`<button ${j===i?'aria-current="step"':''} onclick="openMcp(${j})" aria-label="MCP ${j+1} · ${v.name}${v.locked?' · Premium kilitli':''}">${v.locked?mcpLock:mcpStore[j].done.length===v.steps.length?'✓':''} MCP ${j+1}</button>`).join('')
 const intro=`<div id="lesson" class="mcp mcp${i+1}"><div class="gbar"><button onclick="mcpBack()">← SAL</button>
 <b aria-live="polite">${s.locked?'Premium':''}</b>${s.locked?mcpLock:`<button onclick="const el=document.getElementById('gIndex');el.open=true;el.scrollIntoView()">İçerik ↓</button><div class="rail">${'<i></i>'.repeat(s.steps.length)}</div>`}</div>
 <div class="mcpRail" role="group" aria-label="MCP dersleri">${rail}</div>
 <div class="mcpHero"><span class="mcpShot"></span><strong>0${i+1}</strong></div>
 <div class="k">YAZILIM · MCP ${i+1} / 3 · ${s.time}</div><h1>${s.title}</h1><p>${s.lead}</p>`
 const credit=`<small>Fotoğraf · <a href="https://unsplash.com/photos/${s.photo[1]}" rel="noopener noreferrer" target="_blank">@${s.photo[0]} / Unsplash ↗</a></small>`
 if(s.locked){
  main.innerHTML=intro+`<div class="mcpLocked">${mcpLock} <b>Premium · Kilitli</b><p>Bu ders henüz erişime açılmadı. İlk iki dersi ücretsiz tamamlayabilirsin.</p></div>
  <h2>Ders planı</h2>${s.outline.map((t,j)=>'<p>0'+(j+1)+' · '+t+'</p>').join('')}
  <button class="nextMcp" onclick="openMcp(1)">← MCP 2 · Araç çağrısı</button>${credit}</div>`
 }else{
  const next=mcpSeries[i+1]||{name:"Seriyi tekrar et"}
  main.innerHTML=intro+`<button class="begin" onclick="mcpJump(mcpStore[mcpCurrent].place)"></button>
  <small id="mcpStorage">Alıştırmalar tarayıcıda çalışır. İlerlemen ve notun bu cihazda saklanır.</small>
  <details id="gIndex"><summary>${s.steps.length} adımda ne öğreneceksin?</summary>${s.steps.map((_,j)=>`<button class="jump" onclick="mcpJump(${j})"></button>`).join('')}</details>
  ${s.steps.map(([title,body,check],j)=>`<article id="mcpStep${j}"><div class="k">ADIM 0${j+1} / 0${s.steps.length}</div><h2>${title}</h2>${body}
  <button class="check" onclick="mcpMark(${j})"><span>${check}</span><span></span></button></article>`).join('')}
  <h2>İleri okumalar</h2>${s.refs.map(([name,url])=>`<p><a target="_blank" rel="noopener noreferrer" href="${url}">${name} ↗</a></p>`).join('')}
  <label for="gMemo" class="k">ÇALIŞMA NOTUM</label><textarea id="gMemo" placeholder="Bu derste neyi denedin?" oninput="mcpStore[mcpCurrent].memo=this.value;mcpSave()"></textarea>
  <div class="finish" hidden><h2>MCP ${i+1} tamamlandı.</h2><button class="restartPhoto" onclick="mcpReset()">↻ Baştan başla</button></div>
  <button class="nextMcp" onclick="openMcp(${(i+1)%3})">${next.locked?mcpLock+' ':''}MCP ${(i+1)%3+1} · ${next.name}${next.locked?' · Önizle':''} →</button>${credit}</div>`
  document.getElementById('gMemo').value=p.memo
  if(i===1)mcpSim()
  mcpPaint()
 }
 scrollTo(0,0)
}
