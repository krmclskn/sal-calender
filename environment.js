// Önizleme yalnız bu bilgisayarda ve aynı ev/ofis ağında açılır. Yayındaki alan adında her zaman kapalıdır.
const previewEnabled=['localhost','127.0.0.1','[::1]'].includes(location.hostname)||/^(192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/.test(location.hostname)
if(previewEnabled)document.write('<script src="/preview.js"><\/script>')
