const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const mock={escapeText:String,window:{addEventListener(){}},crypto:global.crypto,assert,console,location:{replace(){}},localStorage:{getItem(){return this.value??null},setItem(k,v){this.value=v}},today:()=> '2026-12-26',locked:()=>false}
vm.runInNewContext(['preview','community','journeys','daily','competitions','calendar','home','studio','teams','bulletin'].map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')+`
const catalog=Array(12).fill(null).concat(programs.map(specFor));db.strict=true;initEvents()
const action=(op,args={})=>labRPC('sal_club_action',{op,args})
let quest=13
action('join',{quest})
for(let n=0;n<5;n++){
 db.role=0;action('submit',{quest,note:'deneme'})
 const revision=db.entries[quest].revision
 action('approve',{revision});assert.equal(db.entries[quest].status,'pending')
 db.role=3;action('approve',{revision});action('approve',{revision})
 assert.equal(db.entries[quest].history.length,n+1)
}
assert.equal(sumLab('points'),10);assert.equal(clubStats(1).total,18)
const pin=codeFor(1)
assert.match(checkIn(1,db.id,pin),/başlamadı/)
db.time=1
for(let i=0;i<5;i++)assert.match(checkIn(1,i?String(i):db.id,pin),/kaydedildi/)
assert.match(checkIn(1,db.id,pin),/zaten/)
assert.match(checkIn(1,'six',pin),/doldu/)
db.time=3
const end=Date.parse(db.events[1].date+'T18:30:00+03:00')
assert.equal(eventPhase(db.events[1],end+900000),1)
assert.equal(eventPhase(db.events[1],end+900001),2)
assert.equal(eventPhase(db.events[1],end-3600001),0)
db.time=2;assert.match(checkIn(1,'late',pin),/süresi/)
assert.equal(sumLab('points'),12)
prepare(1);db.role=2;let token=action('issue').data
assert.equal(action('stamp',{token}).data.total,9);assert.ok(action('stamp',{token}).error)
assert.equal(action('redeem',{token:action('issue').data}).data.used,1)
prepare(0);assert.equal(sumLab('points'),0)
const freeLab=false
assert.equal(contestReady(0),false)
prepare(3);assert.equal(contestReady(0),true)
assert.equal(contestReady(2),false)

prepare(0);initEvents();const previous=clubStats(0).total
db.events.push({...db.events[0],host:'second',visits:['a']});settle(db.events.length-1)
assert.equal(clubStats(0).total,previous+11)
db.events[0].limit=0;assert.ok(!eventList(0,true).includes('sessionView(0)'))
prepare(0);let snapshots=[]
globalThis.render=()=>{}
globalThis.modal={close(){}}
dailyData();answerDay(0);answerDay(1);assert.equal(sumLab('points'),3)
removeDay(today(),true);assert.equal(sumLab('points'),0)
prepare(0);initEvents();db.strict=true
const base={venue:'Atölye',c:0,title:'Prototip provası',task:'Uygulama kaydı',benefit:'Açık masada gösterilecek',output:'Bir dakikalık demo',team:3,limit:0,date:dayOffset(3),start:'14:00',end:'15:00'}
record('dailyTest','Soru puanı',25)
assert.match(submitBooking({...base}),/görevi/)
prepare(4);initEvents()
assert.ok(accessFocus());assert.equal(sumLab('points'),20)
assert.match(submitBooking({...base,title:'YK TOPLANTISI'}),/Rutin/)
assert.match(submitBooking({...base,limit:2}),/gerçek/)
assert.match(submitBooking({...base,limit:15}),/kapasite/)
assert.equal(submitBooking({...base}),'');assert.equal(sumLab('points'),0)
let n=db.events.length-1
assert.match(submitBooking({...base,date:dayOffset(6)}),/14 günde/)
assert.ok(reviewBooking(n,true,true,true,''))
db.role=3
assert.ok(reviewBooking(n,true,false,true,''))
assert.equal(reviewBooking(n,false,false,false,'Somut çıktı eksik'),'')
assert.ok(reviewBooking(n,false,false,false,'Tekrar'))
assert.equal(sumLab('points'),20)
assert.equal(submitBooking({...base,limit:5,welcome:'Masada eşleşme'}),'')
assert.equal(sumLab('points'),10)
assert.equal(reviewBooking(n+1,true,true,false,''),'')
assert.equal(submitBooking({...base,venue:'Amfi'}),'')
assert.match(reviewBooking(n+2,true,true,false,''),/yüz yüze/)
assert.equal(reviewBooking(n+2,true,true,true,''),'')
assert.equal(db.events[n+2].status,'Onaylandı')
prepare(0);dailyData();swapQuestion=()=>{}
respond(0,0);respond(1,1);respond(2,2)
assert.match(questionCard(),/Bugünlük bu kadar/);assert.equal(sumLab('points'),3)
assert.ok(!questionCard().includes('button'))
prepare(0);initEvents();db.strict=true
record('points','Katkı',10)
const openEntry={...base,limit:5,art:{color:4,pattern:3,align:1}}
delete openEntry.output;delete openEntry.benefit
assert.equal(submitBooking(openEntry),'')
assert.ok(cover(db.events.at(-1)).includes('pos1'))
assert.equal(sumLab('points'),0)
db.hamle={idea:'Deneme',mode:'0',need:'1'}
assert.match(hamleFlow(),/Ekibini kur/)
db.hamle.partner=1
assert.match(hamleFlow(),/Denemeyi başlat/)
db.hamle.plan='Pilot';db.hamle.end=dayOffset(7);db.hamle.result='Başarılı'
assert.match(hamleFlow(),/İlk adım tamam/)
db.projects=[{owner:db.id,title:'Demo',skills:['Tasarım','Yazılım'],requests:[]}]
refreshOwner=()=>{}
addCandidate(0,'Ada','Tasarım','not')
addCandidate(0,'Ece','Tasarım','')
teamDecision(0,0,'accepted')
assert.deepEqual(Object.keys(listings()[0].roles),['Yazılım'])
assert.equal(waiting(db.projects[0]).length,0)
toggleProject(0)
assert.equal(listings().length,openTeams.length)
toggleProject(0)
addCandidate(0,'Can','Yazılım','')
teamDecision(0,2,'accepted')
assert.equal(listings().length,openTeams.length)
globalThis.confirm=()=>true
teamDecision(0,0,'removed')
assert.deepEqual(Object.keys(listings()[0].roles),['Tasarım'])
for(let c=0;c<4;c++){
 db.role=5+c
 assert.ok(canEditClub(c))
 assert.equal(canEditClub((c+1)%4),false)
 assert.ok(action('publish',{spec:['test','Görev','5 dk',0,0,'','','',c]}).data)
 assert.ok(action('publish',{spec:['test','Görev','5 dk',0,0,'','','',(c+1)%4]}).error)
}
db.role=0
assert.equal(canEditClub(0),false)
assert.equal(canEditClub(-5),false)
db.posts=[{c:2,title:'Test',hidden:true},{c:1,title:'Kahve'},{c:2,title:'Oyun',pin:true}]
assert.match(bulletin(2),/Oyun/)
assert.doesNotMatch(bulletin(2),/Kahve|Test/)
togglePost(0,false)
assert.ok(db.posts[0].hidden)
db.role=7
bulletinEditor=()=>{}
togglePost(0,false)
togglePost(0,true)
assert.equal(clubPosts(2)[0].title,'Test')
assert.equal(db.posts[2].pin,false)
console.log('Hamle team management and club permissions OK')
console.log('Fokus, Deneyim, contribution, refund, review, daily flow OK')
console.log('5-step course, duplicate awards, capacity, time, stamp, gift, reset OK')
`,mock)
