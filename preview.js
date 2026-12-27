// Yalnız yerel önizleme. Uzak oturum almaz, ağa istek atmaz.
const labKey='sal:onizleme:3'
if(!crypto.randomUUID)crypto.randomUUID=()=>'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(+c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>+c/4).toString(16))
const guides={
 rights:['AI ile üretirken: haklar, kişiler ve doğru etiket',3],
 salGuidePhoto:['AI ile ürün fotoğrafı çekmek',8],
 salGuideVideo:['Fotoğraftan video reklama',8],
 salGuideScience:['Claude Science',10],
 salGuideCode:['Claude Code',12],
 salGuideCowork:['Claude Cowork',10],
 ...Object.fromEntries([0,1,2].map(i=>['salMcpSeries2-'+i,['MCP '+(i+1),4]]))
}
const oranlar={gorev:5,egitim:10,katilim:2,evsahibi:5,topKatilim:1,topEtkinlik:10,topGorev:2,topEgitim:5}
function fresh(){
 return {v:3,login:true,id:'sen',ad:'',rol:'uye',time:3,strict:false,base:3,used:0,kv:{},is:{},ozel:[],taslak:{},bulten:[],follow:[],yer:{hak:0,log:[]},yetki:[],ledger:{},projeler:[],basvuru:{},catal:[],marka:{},mektup:{},iz:{},etkinlik:[],kat:{},ekipler:{},gunler:{},tanisti:false,taban:new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Istanbul'})}
}
let depoVar=true
function readLab(){
 try{const x=JSON.parse(localStorage.getItem(labKey));return x?.v===3?x:fresh()}catch{depoVar=false;return fresh()}
}
let db=readLab()
const testing=!!db.login
let kayitHatasi=''
function persist(){
 try{if(depoVar)localStorage.setItem(labKey,JSON.stringify(db));kayitHatasi=''}
 catch{kayitHatasi='Bu cihazda yer kalmadı. Son eklediğin görsel saklanamadı.'}
 return !kayitHatasi
}
function record(key,label,points=0,stamps=0,club=null,score=0){
 if(db.ledger[key])return false
 db.ledger[key]={label,points,stamps,club,score,user:db.id,date:new Date().toISOString()}
 return true
}
const sumLab=k=>Object.values(db.ledger).reduce((n,x)=>n+(x[k]||0),0)
const damgaSayisi=()=>db.base+sumLab('stamps')
function writeLab(k,v){
 if(v==null)delete db.kv[k];else db.kv[k]=v
 if(guides[k]){
  const [title,n]=guides[k],x=JSON.parse(v||'{}')
  if(x.done?.length===n)record('egitim-'+k,title,oranlar.egitim)
 }
 persist()
}
const sandboxStore=new Proxy({
 getItem:k=>db.kv[k]??null,setItem:writeLab,removeItem:k=>writeLab(k,null)
},{get:(o,k)=>o[k]??db.kv[k],set:(o,k,v)=>{writeLab(k,v);return true}})
function labRPC(name,{op,payload}={}){
 if(name==='sal_between'){
  if(op==='finish'&&!db.between){db.between={answers:payload,shared:false,date:new Date().toISOString()};record('between','Between',0,1)}
  if(op==='share')db.between.shared=payload
  persist()
  return {data:op==='panel'?[]:db.between}
 }
 return {data:{admin:false,cashier:false,total:damgaSayisi(),used:db.used,entries:[],custom:[],logs:[],queue:[]}}
}
const localClient={auth:{getSession:()=>({data:{session:testing?{user:{id:db.id,email:db.ad||'Üye'}}:null}}),signOut:async()=>{db.login=false;persist()}},rpc:labRPC}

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
function girLab(){db.login=true;persist();location.reload()}
