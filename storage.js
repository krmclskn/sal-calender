const inLab=previewEnabled&&testing
const freeLab=inLab&&!db.strict
const salStore=inLab?sandboxStore:localStorage
if(inLab)document.write('<link rel="stylesheet" href="uygulama/uygulama.css">'+['temel','sorular','isler-veri','icerik','isler','olustur','topluluk','hamle','takvim','oyun','profil','yonetim','ana'].map(k=>'<script src="uygulama/'+k+'.js"><\/script>').join(''))
