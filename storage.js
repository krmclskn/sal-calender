const inLab=previewEnabled&&testing
const freeLab=inLab&&!db.strict
const salStore=inLab?sandboxStore:localStorage
if(inLab)document.write('<link rel="stylesheet" href="/pilot.css"><script src="/community.js"><\/script>')
if(inLab)document.write('<script src="/journeys.js"><\/script>')
if(inLab)document.write('<script src="/daily.js"><\/script>')
if(inLab)document.write('<script src="/competitions.js"><\/script>')
if(inLab)document.write('<script src="/home.js"><\/script>')
if(inLab)document.write('<script src="/calendar.js"><\/script>')
if(inLab)document.write('<script src="/studio.js"><\/script>')
if(inLab)document.write('<script src="/teams.js"><\/script>')
if(inLab)document.write('<script src="/bulletin.js"><\/script>')
