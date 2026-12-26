const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const mock={crypto:global.crypto,assert,console,location:{replace(){}},localStorage:{getItem(){return null},setItem(){}},today:()=> '2026-12-26',locked:()=>false}
vm.runInNewContext(['preview','community','journeys'].map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')+`
db.strict=true;initEvents()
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
db.time=2;assert.match(checkIn(1,'late',pin),/süresi/)
assert.equal(sumLab('points'),12)
prepare(1);db.role=2;let token=action('issue').data
assert.equal(action('stamp',{token}).data.total,9);assert.ok(action('stamp',{token}).error)
assert.equal(action('redeem',{token:action('issue').data}).data.used,1)
prepare(0);assert.equal(sumLab('points'),0)
console.log('5-step course, duplicate awards, capacity, time, stamp, gift, reset OK')
`,mock)
