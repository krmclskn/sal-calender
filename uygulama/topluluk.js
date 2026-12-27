// Topluluklar ve bültenler. Bülten önde: önce ne olduğunu gör, sonra nasıl katılacağını.
const tumBulten=()=>[...db.bulten,...BULTEN.map(b=>({...b,tarih:gunEkle(b.gun,db.taban)}))].sort((a,b)=>b.tarih.localeCompare(a.tarih))
const bultenBul=id=>tumBulten().find(b=>b.id===id)
const bultenKarti=(b,sinif='')=>link('/bulten/'+b.id,kapak(b,sinif.includes('mansete')?b.tur:'',sinif.includes('mansete')?'yatay':'minik')+`<span><small>${b.tur} · ${gunAdi(b.tarih)}</small><b>${kacis(b.ad)}</b><em>${kacis(b.ozet)}</em></span>`,'haber '+sinif)
const takipte=c=>db.follow.includes(c)
function takipDegis(c){db.follow=takipte(c)?db.follow.filter(x=>x!==c):[...db.follow,c];persist();tazele()}

sayfa('/topluluklar',()=>{
 const son=tumBulten()
 return ust('Topluluklar')+`<div class="topluluklar">${liste(TOPLULUKLAR,(t,c)=>{
  const e=etkinlikler().find(x=>x.c===c&&!gecti(x)),b=son.find(x=>x.c===c)
  return `<article class="topKart" style="--z:${murekkep[t.renk][0]};--m:${murekkep[t.renk][1]}">${link('/topluluk/'+c,`<span class="topBas">${amblem(c)}<b>${t.ad}</b>${im('ok')}</span><p>${t.soz}</p>`)}
  <div class="topAlt">${b?link('/bulten/'+b.id,`<small>Bültenden</small><b>${kacis(b.ad)}</b>`):''}${e?link('/etkinlik/'+e.id,`<small>${gunAdi(e.tarih)} · ${e.s}</small><b>${kacis(e.ad)}</b>`):''}</div></article>`})}</div>
 ${bolum('Kampüsün öteki kulüpleri','<p class="metinP">Kendi sayfası henüz açılmamış '+(clubs.length-2)+' kulüp. Seninki buradaysa sorumlusuyla konuşup sayfasını birlikte açarız.</p>'+link('/kulupler','Bütün kulüpler '+im('ok'),'ikinci'))}`
})
sayfa('/kulupler',()=>ust('Kulüpler','','/topluluklar')+`<label class="ara">Kulüp ara<input type="search" placeholder="Astronomi, dans, maden…" oninput="kulupAra(this.value)"></label><div id="kulupler" class="kulupler">${kulupListe('')}</div>`)
const kulupListe=q=>{const k=q.toLocaleLowerCase('tr'),a=clubs.filter(([,ad])=>ad.toLocaleLowerCase('tr').includes(k));return a.length?liste(a,([id,ad,h])=>`<div>${logo(id)}<span><b>${kacis(ad)}</b>${h?`<small>@${kacis(h)}</small>`:''}</span></div>`):'<p class="metinP">Bu adla bir kulüp yok.</p>'}
function kulupAra(q){document.getElementById('kulupler').innerHTML=kulupListe(q.trim())}

sayfa('/topluluk/:c',c=>{
 c=+c;const t=TOPLULUKLAR[c];if(!t)return null
 const b=tumBulten().filter(x=>x.c===c),e=etkinlikler().filter(x=>x.c===c||x.ortak===c),ileri=e.filter(x=>!gecti(x)),oldu=e.filter(x=>gecti(x)&&x.sonuc),is=tumIsler().filter(w=>(w.c===c||w.ortak===c)&&!w.seri),yon=toplulukYetkisi(c),bek=bekleyenler().filter(w=>w.c===c||w.ortak===c),v=VITRIN.filter(x=>x.c===c)
 return ust(KISA[c],'','/topluluklar')+`<div class="topHero" style="--z:${murekkep[t.renk][0]};--m:${murekkep[t.renk][1]}"><img alt="" src="${t.foto}"><div>${amblem(c)}<h1>${t.ad}</h1><p>${t.soz}</p></div></div>
 <div class="topSatir">${yuzler(t.kisi)}<span>${t.tur}</span>${dug(takipte(c)?im('tik')+' Takiptesin':'Takip et',`takipDegis(${c})`,takipte(c)?'pill':'pill dolu')}</div>
 ${yon?`<div class="yonet"><b>Bu sayfayı sen yönetiyorsun</b><div>${link('/yaz/'+c,im('yazi')+' Bülten yaz')}${link('/olustur',im('isaret')+' İş aç')}${link('/etkinlik/ac',im('takvim')+' Etkinlik aç')}</div>${bek.length?liste(bek,w=>link('/onay/'+w.id,`<span><small>Onayını bekliyor</small><b>${kacis(w.ad)}</b></span>${im('ok')}`,'satir')):''}</div>`:''}
 ${bolum('Bülten',b.length?bultenKarti(b[0],'mansete')+`<div class="haberler">${liste(b.slice(1,4),x=>bultenKarti(x))}</div>`:bos('İlk yazı yakında.'),b.length>4?link('/bultenler/'+c,'Hepsi','pill'):'')}
 ${ileri.length?bolum('Gel, otur',`<div class="serit genis">${liste(ileri,etkinlikKarti)}</div>`,link('/takvim','Takvim','pill')):''}
 ${c===4?kurulusBolumu(is.filter(w=>w.id.startsWith('w-roastery'))):bolum('Birlikte yapılanlar',c===0?`<div class="serit genis">${liste(ekipler(),ekipKarti)}</div><div class="ikili">${link('/ekipler','Açık roller','ikinci')}${link('/fikir','Fikir getir','ana')}</div>`:c===2?`<div class="serit">${liste(oyunlar(),oyunKarti)}</div><div class="ikili">${link('/spatial','Oyun salonu','ikinci')}${link('/is/oyununu-getir','Oyununu getir','ana')}</div>`:`<div class="serit">${liste(is,w=>isKarti(w))}</div>`)}
 ${(c===0||c===2)&&is.length?bolum('Tek başına dene',`<div class="serit">${liste(is,w=>isKarti(w))}</div>`):''}
 ${v.length?bolum('Çıkan işler',`<div class="serit">${liste(v,vitrinKarti)}</div>`):''}
 ${oldu.length?bolum('Geçen masadan',liste(oldu,x=>`<div class="gecen"><small>${gunAdi(x.tarih)} · ${x.geldi.length} kişi geldi</small><b>${kacis(x.sonuc)}</b>${yuzler(x.geldi)}</div>`)):''}
 ${bolum('Kapıda kim var?',liste(t.kisi,k=>link('/uye/'+k,yuz(k)+`<span><b>${kisiAdi(k)}</b><small>${KISILER[k].gorev||KISILER[k].bolum}</small></span>${im('ok')}`,'satir')))}`
})
sayfa('/bultenler/:c',c=>TOPLULUKLAR[c]?ust(KISA[c]+' bülteni','','/topluluk/'+c)+`<div class="haberler">${liste(tumBulten().filter(b=>b.c===+c),x=>bultenKarti(x))}</div>`:null)

const parca=p=>typeof p==='string'?`<p>${p}</p>`:p.h?`<h2>${p.h}</h2>`:p.liste?`<ul>${liste(p.liste,x=>`<li>${x}</li>`)}</ul>`:p.alinti?`<blockquote>${p.alinti}<cite>${kacis(kisiAdi(p.kim))}</cite></blockquote>`:p.foto?`<img alt="" src="${kacis(p.foto)}">`:''
sayfa('/bulten/:id',id=>{
 const b=bultenBul(id);if(!b)return null
 const v=db.kv['bt-'+id],diger=tumBulten().filter(x=>x.c===b.c&&x.id!==id).slice(0,2)
 return ust(KISA[b.c]||'SAL','','/topluluk/'+b.c)+`<article class="yaziSayfa">${kapak(b,b.tur,'yatay')}<div class="kunyeYazi">${link(kisiYolu(b.yazan),yuz(b.yazan)+`<span><b>${kacis(kisiAdi(b.yazan))}</b><small>${tarihYaz(b.tarih)}</small></span>`)}</div><p class="giris">${kacis(b.ozet)}</p>
 ${b.soru?`<fieldset class="soru ${v!=null?'yanitli':''}"><legend>${kacis(b.soru.q)}</legend>${liste(b.soru.o,(o,k)=>`<button type="button" class="${v!=null&&k===b.soru.d?'dogru':v!=null&&+v===k?'yanlis':''}" aria-pressed="${v!=null&&+v===k}" onclick="writeLab('bt-${id}',${k});tazele()"><i>${'ABCD'[k]}</i>${kacis(o)}</button>`)}${v!=null?`<p class="aciklama"><b>${+v===b.soru.d?'Evet.':'Değil.'}</b> ${kacis(b.soru.n||'')}</p>`:''}</fieldset>`:''}
 ${b.bloklar?liste(b.bloklar,x=>x.tip==='foto'?parca({foto:x.v}):x.tip==='h'?`<h2>${kacis(x.v)}</h2>`:x.tip==='alinti'?`<blockquote>${kacis(x.v)}</blockquote>`:`<p>${kacis(x.v).replaceAll('\n','<br>')}</p>`):liste(b.govde,parca)}
 ${b.git?link(b.git[0],b.git[1]+' '+im('ok'),'ana'):''}${b.yazan==='sen'?dug('Yayından kaldır',`eminMisin(this,()=>bultenSil('${id}'))`,'duz'):''}</article>
 ${diger.length?bolum('Aynı bültenden',`<div class="haberler">${liste(diger,x=>bultenKarti(x))}</div>`):''}`
})
function bultenSil(id){const c=bultenBul(id).c;db.bulten=db.bulten.filter(b=>b.id!==id);persist();git('/topluluk/'+c,true)}

// Roastery'nin kuruluşu: hangi parça tamam, sırada ne var?
const KURULUS=[['Söz','ad-soz'],['Kimlik','logo','renk-kagit'],['Kahve','profil','tadim-dili','ev-harmani'],['Nesne','paket','fincan','menu'],['Hesap','maliyet','stok'],['Açılış','urun-foto','siparis-araci','satis-masasi']]
function kurulusBolumu(is){
 const n=is.filter(w=>isDurum(w.id)==='tamam').length
 return bolum('Markayı birlikte kuruyoruz',`<div class="kurulus">${liste(KURULUS,([ad,...k],i)=>`<section style="${renkS([7,0,12,1,3,11][i])}"><h3><i>${i+1}</i>${ad}</h3>${liste(k.map(x=>is.find(w=>w.id==='w-roastery-'+x)).filter(Boolean),w=>link('/is/'+w.id,`<span><b>${kacis(w.ad)}</b><small>${w.ortak!=null?KISA[w.ortak]+' ile ortak · ':''}${DURUM[isDurum(w.id)]||kacis(dkYaz(w))}</small></span>${isDurum(w.id)==='tamam'?im('tik'):im('ok')}`,'satir'))}</section>`)}</div>`,`<small>${n} / ${is.length}</small>`)
}
// Bülten yazma: blok blok kurulur.
const BLOK={p:['Yazı','yazi'],h:['Ara başlık','oku'],alinti:['Söz','test'],foto:['Görsel','foto']}
const BSAB=[['Haber','Ne oldu, kim vardı, ne öğrendiniz?',0,3,['p','alinti','p']],['Duyuru','Ne, ne zaman, kim gelsin?',4,5,['p']],['Rehber','Bildiğin bir şeyi üç adımda anlat',7,7,['p','h','p']]]
const yayinYolu=c=>[['','Bağlantı yok'],...etkinlikler().filter(e=>e.c===c&&!gecti(e)).map(e=>['/etkinlik/'+e.id,e.ad]),...tumIsler().filter(w=>w.c===c).map(w=>['/is/'+w.id,w.ad])]
const BT=()=>db.taslak.bulten
sayfa('/yaz/:c',c=>{
 c=+c;if(!TOPLULUKLAR[c])return null
 if(!toplulukYetkisi(c))return ust('Bülten')+bos('Bu bülteni topluluk sorumlusu yazar.','/topluluk/'+c,'Topluluğa dön')
 const t=BT()?.c===c?BT():null
 if(!t)return ust('Yeni yazı','','/topluluk/'+c)+`<div class="metin"><h1>Ne anlatacaksın?</h1></div><div class="sablonlar">${liste(BSAB,([ad,ne,renk,d],i)=>`<button type="button" onclick="bultenBasla(${c},${i})">${kapak({ad,renk,desen:d})}<small>${ne}</small></button>`)}</div>`
 return ust('Taslak','','/topluluk/'+c)+`<div class="editor"><aside>${kapakAraci(t,()=>persist())}</aside><div><label class="alan">Manşet<input maxlength="60" value="${kacis(t.ad)}" placeholder="Bir masadan iki ekip çıktı" oninput="BT().ad=this.value;persist();document.querySelector('.onizle').innerHTML=kapak(BT())"></label><label class="alan">Girişi<textarea rows="2" maxlength="180" placeholder="Tek cümlede en ilginç şey." oninput="BT().ozet=this.value;persist()">${kacis(t.ozet)}</textarea></label>
 ${liste(t.bloklar,(b,i)=>`<div class="blok"><small>${im(BLOK[b.tip][1])} ${BLOK[b.tip][0]}${dug(im('carpi'),`BT().bloklar.splice(${i},1);persist();tazele()`,'simge','aria-label="Bloğu sil"')}</small>${b.tip==='foto'?(b.v?`<img alt="" src="${kacis(b.v)}">`:`<label class="fotoYuva">${im('foto')}<b>Görsel ekle</b><input type="file" accept="image/*" onchange="blokFoto(${i},this)"></label>`):`<textarea rows="${b.tip==='p'?4:1}" aria-label="${BLOK[b.tip][0]}" maxlength="1500" oninput="BT().bloklar[${i}].v=this.value;persist()">${kacis(b.v)}</textarea>`}</div>`)}
 <div class="adimEkle"><b>${im('arti')} Blok ekle</b><div>${Object.entries(BLOK).map(([k,[ad,i]])=>`<button type="button" onclick="BT().bloklar.push({tip:'${k}',v:''});persist();tazele()">${im(i)}${ad}</button>`).join('')}</div></div>
 <label class="alan">Okuyan nereye gitsin?<select onchange="BT().yol=this.value;persist()">${liste(yayinYolu(c),([y,a])=>`<option value="${y}" ${t.yol===y?'selected':''}>${kacis(a)}</option>`)}</select></label>
 <div class="altlik"><p role="alert" class="ipucu"></p>${dug('Yayınla','bultenYayinla()','ana')}${dug('Taslağı sil',"eminMisin(this,()=>{delete db.taslak.bulten;persist();tazele()})",'duz')}</div></div></div>`
})
function bultenBasla(c,i){const [tur,,renk,d,b]=BSAB[i];db.taslak.bulten={c,tur,renk,desen:d,ad:'',ozet:'',bloklar:b.map(tip=>({tip,v:''}))};persist();tazele()}
async function blokFoto(i,inp){try{BT().bloklar[i].v=await gorselKucult(inp.files[0]);persist();tazele()}catch{duyur('Bu görsel açılamadı.')}}
function bultenYayinla(){
 const t=BT(),b=t.bloklar.filter(x=>x.v.trim())
 const e=!t.ad.trim()?'Manşeti yaz.':!t.ozet.trim()?'Girişi yaz.':!b.length?'En az bir blok doldur.':''
 if(e||!toplulukYetkisi(t.c)){document.querySelector('[role=alert]').textContent=e;return}
 const ad=yayinYolu(t.c).find(([y])=>y===t.yol)?.[1],id='n'+Date.now().toString(36)
 db.bulten.push({...t,id,bloklar:b,tarih:bugun(),yazan:'sen',git:t.yol?[t.yol,ad]:null});delete db.taslak.bulten;persist();git('/bulten/'+id,true)
}

// Vitrin
const vitrinKarti=v=>link('/vitrin/'+v.id,kapak(v)+`<span class="kunye"><span>${kacis(kisiAdi(v.kim))}</span>${im('ok')}</span>`,'is')
function benimVitrin(){
 return Object.keys(db.is).filter(id=>db.is[id].vitrin&&db.is[id].durum==='tamam'&&isBul(id)).map(id=>{
  const w=isBul(id),y=Object.values(db.is[id].adim),f=y.flatMap(a=>a.foto||[]).at(-1),s=y.flatMap(a=>a.yazi||[]).filter(Boolean)
  return {id:'sen-'+id,ad:w.ad,kim:'sen',is:id,foto:f,renk:w.renk,desen:w.desen,not:s[0]||w.cikti||'',c:w.c}})
}
const tumVitrin=()=>[...benimVitrin(),...VITRIN]
sayfa('/vitrin',()=>ust('Vitrin')+`<div class="metin"><h1>Burada yapıldı.</h1><p>Bitmiş işler, sahipleriyle birlikte. Beğendiğini kendin de yapabilirsin.</p></div><div class="mozaik">${liste(tumVitrin(),(v,i)=>vitrinKarti(v).replace('class="is"',`class="is ${i%5===0?'enli':''}"`))}</div><p class="dipnot">Vitrindeki kişiler ve işler örnektir.</p>`)
sayfa('/vitrin/:id',id=>{
 const v=tumVitrin().find(x=>x.id===id);if(!v)return null
 const w=v.is&&isBul(v.is),d=tumVitrin().filter(x=>x.id!==id&&(x.kim===v.kim||x.c===v.c)).slice(0,6)
 return ust('Vitrin','','/vitrin')+`<article class="isSayfa"><div class="anaKapak">${kapak(v)}</div><div class="isMetin">${link(kisiYolu(v.kim),yuz(v.kim)+`<span><b>${kacis(kisiAdi(v.kim))}</b><small>${kacis(KISILER[v.kim]?.bolum||'')}</small></span>${im('ok')}`,'satir')}<p class="kisa">${kacis(v.not)}</p>
 ${w?link('/is/'+w.id,'Sen de yap','ana'):v.oyun?link('/oyun/'+v.oyun,'Oyna','ana'):v.ekip?link('/ekip/'+v.ekip,'Ekibe bak','ana'):''}</div></article>${d.length?bolum('Yanında duranlar',`<div class="serit">${liste(d,vitrinKarti)}</div>`):''}`
})
