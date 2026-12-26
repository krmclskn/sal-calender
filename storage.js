const inLab=previewEnabled&&testing
const freeLab=inLab&&!db.strict
const salStore=inLab?sandboxStore:localStorage
