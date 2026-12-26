// Local-only adapter. Never receives a remote session or calls the network.
const labKey='sal:preview:1'
const roles=['Üye','Etkinliği açan kişi','Kasa görevlisi','Yönetici','Jüri','Hamle yöneticisi','Kahve Kulübü yöneticisi','Spatial Games yöneticisi','ACM yöneticisi']
const times=['Etkinlikten önce','Etkinlik saatinde','Bittikten sonra · +16 dk','Gerçek saat','Ek süre · +14 dk']
const presets=['Yeni üye','8 damgalı üye','Eğitimi yarım kalan üye','Yarışmaya hazır üye','Fokus hakkı olan üye · 20 puan']
const guides={
 rights:['AI ile üretirken: haklar, kişiler ve doğru etiket',3,'rightsLesson()'],
 salGuidePhoto:['AI ile ürün fotoğrafı çekmek',8,'openGuide()'],
 salGuideVideo:['Fotoğraftan video reklama',8,'openVideo()'],
 salGuideScience:['Claude Science',10,'openScience()'],
 salGuideCode:['Claude Code',12,'openCode()'],
 salGuideCowork:['Claude Cowork',10,'openCowork()'],
 ...Object.fromEntries([0,1,2].map(i=>['salMcpSeries2-'+i,['MCP '+(i+1),4,'openMcp('+i+')']]))
}
function fresh(){
 return {id:'local-test',role:0,time:0,strict:false,base:0,used:0,kv:{},entries:{},logs:[],custom:[],ledger:{},people:[],rates:{course:10,task:5,first:3,daily:1,visit:2,host:5,open:10,closed:20,clubVisit:1,clubHost:10,clubTask:2,clubCourse:5}}
}
function readLab(){
 try{return JSON.parse(localStorage.getItem(labKey))||fresh()}catch{alert('Test kaydı okunamadı. Tarayıcı depolamasını kontrol et.');return fresh()}
}
let lastSaved=localStorage.getItem(labKey)
let db=readLab()
const testing=!!db.login
function persist(){
 try{
 if(localStorage.getItem(labKey)!==lastSaved){location.reload();return}
 const data=JSON.stringify(db)
 if(data!==lastSaved){localStorage.setItem(labKey,data);lastSaved=data}
 }
 catch{alert('Test kaydı saklanamadı. Depolama alanını kontrol et.');throw Error('storage')}
}
function changeLab(fields){Object.assign(db,fields);persist();location.replace(fields.role>=5?'/?view=admin':fields.login===true&&location.search?location.pathname+location.search:'/')}
function record(key,label,points=0,stamps=0,club=null,score=0){
 db.ledger[key]??={label,points,stamps,club,score,user:db.id,date:new Date().toISOString()}
}
const sumLab=k=>Object.values(db.ledger).reduce((n,x)=>n+x[k],0)
function writeLab(k,v){
 if(v==null)delete db.kv[k];else db.kv[k]=v
 if(guides[k]){
 const [title,n]=guides[k],x=JSON.parse(v||'{}')
 if(v)db.kv[k]=JSON.stringify({...x,user:db.id,date:new Date().toISOString(),approved:x.done?.length===n})
 if(x.done?.length===n)record(k,title,db.rates.course)
 else delete db.ledger[k]
 }
 persist()
}
const sandboxStore=new Proxy({
 getItem:k=>db.kv[k]??null,setItem:writeLab,removeItem:k=>writeLab(k,null)
},{get:(o,k)=>o[k]??db.kv[k],set:(o,k,v)=>{writeLab(k,v);return true}})
function prepare(i){
 const strict=db.strict;db=fresh();db.strict=i!==0&&strict;db.login=true
 if(i===1)db.base=8
 if(i===4){
 db.strict=true
 for(const q of [16,17,18,19]){
 const note='Örnek · Onaylanmış Hamle katkısı'
 const x=db.entries[q]={quest:q,club:0,user:db.id,note,date:today()}
 approveStep(x)
 }
 }
 if(i===2||i===3)for(const k of (i===2?['salGuidePhoto']:['salGuidePhoto','salGuideVideo','rights'])){
 const count=i===2?4:(guides[k]?.[1]||3)
 writeLab(k,JSON.stringify({joined:true,done:Array.from({length:count},(_,j)=>j),place:i===2?4:0}))
 }
 changeLab({})
}
function labRPC(name,{op,args={},payload}){
 const admin=db.role===3,cashier=db.role===2
 if(name==='sal_between'){
 if(op==='finish'&&!db.between){db.between={answers:payload,shared:false,date:new Date().toISOString()};record('between','Between',0,1)}
 if(op==='share')db.between.shared=payload
 persist()
 return {data:op==='panel'?[]:db.between}
 }
 const q=args.quest,entry=db.entries[q],stamp=()=>db.base+sumLab('stamps')
 function complete(x){
 if(programs[x.quest-12])return approveStep(x)
 x.status='done';x.approved=new Date().toISOString()
 const item=catalog[x.quest]
 record('q'+x.quest,item[0],db.rates.task,item[3],item[8]??null,item[8]!=null?db.rates.clubTask:0)
 }
 if(op==='join'&&!entry&&!locked(q))db.entries[q]={quest:q,club:catalog[q]?.[8]??null,status:'active',user:db.id,date:new Date().toISOString()}
 if(op==='submit'&&entry?.status==='active'){
 entry.note=args.note;entry.revision=crypto.randomUUID()
 if(q===0){
 if(db.strict&&db.logs.some(x=>x.day===today()))return {error:true}
 db.logs.push({day:today(),note:args.note})
 if(db.logs.length===7)entry.status='pending'
 }else if(q===11)complete(entry)
 else entry.status='pending'
 }
 if(op==='publish'){
 if(!admin&&!canEditClub(args.spec[8]))return {error:true}
 db.custom.push(args.spec)
 }
 if(admin&&['approve','return'].includes(op)){
 const x=Object.values(db.entries).find(x=>x.revision===args.revision&&x.status==='pending')
 if(x){if(op==='approve')complete(x);else{x.status='active';x.feedback=args.feedback||'Teslim ölçütünü örnekle karşılaştır.';if(!x.quest)db.logs.pop()}}
 }
 if(op==='issue'){db.qr={token:crypto.randomUUID(),expires:Date.now()+120000};persist();return {data:db.qr.token}}
 if(['stamp','redeem'].includes(op)){
 if(!cashier||!args.token||db.qr?.token!==args.token||db.qr.expires<Date.now()||op==='redeem'&&stamp()<9*(db.used+1))return {error:true}
 if(op==='stamp')record(args.token,'Kasa',0,1);else db.used++
 delete db.qr
 }
 persist()
 const entries=Object.values(db.entries)
 return {data:{admin,cashier,total:stamp(),used:db.used,entries,custom:[...programs.map(specFor),...db.custom],logs:db.logs,queue:entries.filter(x=>x.status==='pending')}}
}
const localClient={auth:{getSession:()=>({data:{session:testing?{user:{id:db.id,email:'Test üyesi'}}:null}}),signOut:async()=>{db.login=false;persist()}},rpc:labRPC}
function again(q){
 if(db.strict)return
 if(q==='between'){delete db.between;delete db.ledger.between;delete db.kv['sal-between-v1-'+db.id]}
 else{delete db.entries[q];delete db.ledger['q'+q];if(q===0)db.logs=[]}
 changeLab({})
}
function labPanel(){
 const choose=(label,key,arr)=>`<label>${label}<select style="width:100%;min-height:46px;border-radius:12px;padding:10px;background:#29292d;color:white;margin:6px 0 14px" onchange="changeLab({${key}:${key==='strict'?'!!Number(this.value)':'Number(this.value)'}})">${arr.map((t,i)=>`<option value="${i}" ${i===+db[key]?'selected':''}>${t}</option>`).join('')}</select></label>`
 show('Test paneli',`<p>Örnek hesap · Yalnızca bu cihaz</p><div class="box"><h2>${sumLab('points')} kişisel puan</h2>${state.total} damga · ${Math.floor(state.total/9)-db.used} hediye kahve</div>
 ${choose('Rol değiştir','role',roles)}${choose('Kilitler','strict',['Hepsi açık','Gerçek kurallar'])}${choose('Zamanı değiştir','time',times)}
 ${db.role===3?btn("Soru ve puan yönetimi","settingsLab()")+btn("Yarışma ayarları","contestSettings()"):""}<button class="action" onclick="go(4)">Profil ve teslimler ↗</button>
 ${db.role===2&&db.qr?`<button class="box" onclick="cash('stamp','${db.qr.token}')">Son QR · Damga ekle</button><button class="box" onclick="cash('redeem','${db.qr.token}')">Hediyeyi kullan</button>`:''}
 <details><summary>Yarışmalar ve jüri</summary>${[0,1,2].map(contestCard).join('')}</details>
 <details><summary>Hazır durumlar</summary><p>Seçim, mevcut test kaydının yerini alır.</p>${presets.map((s,i)=>`<button class="box" onclick="prepare(${i})">${s}</button>`).join('')}</details>
 <details><summary>Örnek kişiler ekle · ${db.people.length}</summary><select id="eventPick" aria-label="Örnek kişi için etkinlik">${db.events.map((e,i)=>!e.past&&e.limit&&e.status==='Onaylandı'?'<option value="'+i+'">'+safe(e.title)+'</option>':'').join('')}</select>${['Katılımcı','Son yeri alan','Aynı topluluktan düzenleyen'].map((s,i)=>`<button class="box" onclick="addExample(${i})">+ ${s}</button>`).join('')}</details>
 <details><summary>Puan hareketleri</summary>${Object.values(db.ledger).reverse().map(x=>`<p>${escapeText(x.label)} · ${x.points} puan · ${x.stamps} damga · ${new Date(x.date).toLocaleDateString('tr')}</p>`).join('')||'<p>Henüz hareket yok.</p>'}</details>
 <button class="box" onclick="if(confirm('Yalnızca bu test hesabının kayıtları silinsin mi?'))prepare(0)">Her şeyi sıfırla</button>`)
}
function labProgress(){
 return '<h2>Eğitimlerim</h2>'+Object.entries(guides).map(([k,[t,n,fn]])=>{
 const x=JSON.parse(db.kv[k]||'{}')
 return `<button class="box" onclick="${fn}">${t} · ${x.done?.length||0}/${n} ${x.done?.length===n?'· Sonucu gör':'↗'}</button>`
 }).join('')
}
function demoCourse(mcpSeries){if(freeLab)Object.assign(mcpSeries[2],{locked:false,steps:[
 ['Ortamı hazırla','<p>Node.js 24 ile boş bir klasörde terminali aç. <code>npm init -y</code> ardından <code>npm install @modelcontextprotocol/server@2.6.0 zod@4.6.7</code> çalıştır.</p>','Paketleri kurdum'],
 ['Aracı kaydet',`<p>server.mjs dosyasına şu sunucuyu yaz.</p><pre>import {McpServer} from "@modelcontextprotocol/server";
import {StdioServerTransport} from "@modelcontextprotocol/server/stdio";
import {z} from "zod";
const s=new McpServer({name:"metin",version:"1.0.0"});
s.registerTool("metin_say",{inputSchema:z.strictObject({metin:z.string().trim().min(1).max(500)})},async ({metin})=>({content:[{type:"text",text:String(metin.split(/\\s+/).length)}]}));
await s.connect(new StdioServerTransport());</pre>`,'Sunucuyu yazdım'],
 ['İstemciyi bağla','<p><code>npx @modelcontextprotocol/inspector node server.mjs</code> çalıştır. Inspector’da stdio bağlantısını aç. Tools bölümünde List Tools ile metin_say aracını bul.</p>','Aracı keşfettim'],
 ['Çağrıyı sına','<p>Metin alanına “bir iki üç” yaz. Sonuç 3 olmalı. Ardından yalnız boşluk gönder. Şemanın reddettiğini doğrula.</p>','İki sonucu karşılaştırdım']
 ],refs:[['Inspector','https://modelcontextprotocol.io/docs/tools/inspector']]})
}
// A second local tab may have changed role or reset the sample user.
window.addEventListener('storage',e=>{
 if(e.key!==labKey||e.newValue===JSON.stringify(db))return
 const notice=document.createElement('button')
 notice.className='action'
 notice.style.cssText='position:fixed;top:12px;left:5%;width:90%;z-index:9999'
 notice.textContent='Test kaydı başka bir sekmede değişti. Güncel kaydı aç.'
 notice.onclick=()=>location.reload()
 document.body.appendChild(notice)
})
