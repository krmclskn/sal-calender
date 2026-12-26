const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const mock={escapeText:String,window:{addEventListener(){}},crypto:global.crypto,assert,console,location:{replace(){}},localStorage:{getItem(){return this.value??null},setItem(k,v){this.value=v}},today:()=> '2026-12-26',locked:()=>false}
vm.runInNewContext(['preview','community','journeys','daily','competitions'].map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')+`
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
console.log('5-step course, duplicate awards, capacity, time, stamp, gift, reset OK')
`,mock)
