const inLab=previewEnabled&&testing
const freeLab=inLab&&!db.strict
const salStore=inLab?sandboxStore:localStorage
if(inLab)document.write('<link rel="stylesheet" href="uygulama/uygulama.css">'+['temel','sorular','isler-veri','icerik','yolculuk','tasarim-liste','orgu-veri','orgu','gelisim','isler','olustur','topluluk','hamle','takvim','oyun','profil','deste','yonetim','ana'].map(k=>'<script src="uygulama/'+k+'.js"><\/script>').join(''))
