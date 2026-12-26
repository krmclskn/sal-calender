const previewEnabled=['localhost','127.0.0.1','[::1]'].includes(location.hostname)
if(previewEnabled)document.write('<script src="/preview.js"><\/script>')
