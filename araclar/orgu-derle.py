#!/usr/bin/env python3
"""AN, İZ ve BAĞ çıktısını denetler ve uygulama/orgu-veri.js dosyasını yazar.
Kullanım: python3 araclar/orgu-derle.py [veri klasörü]"""
import json, os, re, sys, unicodedata
kok = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = sys.argv[1] if len(sys.argv) > 1 else os.path.join(kok, '..', 'SAL-An-Iz-Bag', 'veri', 'v4')
oku = lambda a: json.load(open(os.path.join(V, a), encoding='utf-8'))
h, an, ad, iz, mv = (oku(x) for x in ['harita.json', 'isler.json', 'icerik-adim.json', 'icerik-iz.json', 'mevcut.json'])
hata = []
def slug(s):
    s = s.lower().translate(str.maketrans('ıİşŞğĞçÇöÖüÜ', 'iissggccoouu'))
    return re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', s)).strip('-')
modul = {f'{a}-{i+1}' for a, x in h['alanlar'].items() for i in range(len(x['moduller']))}
KAPAK = {4: [7, 0, 12, 1, 11], 0: [0, 7, 11], 1: [7, 1, 12], 2: [2, 10, 9], 3: [3, 8, 4], -1: [6, 9, 2, 8, 10]}
isler = []
for n, w in enumerate(an['isler']):
    c = ad['adimlar'].get(w['id'])
    if not c: hata.append('içerik yok: ' + w['id']); continue
    r = KAPAK[w['c']]
    # Yarışma ve Roastery işleri sorumlunun onayından geçer; damga yalnız buradaki kurala göre verilir.
    isler.append({**{k: w[k] for k in ('id', 'ad', 'tur', 'c', 'sure', 'ozet', 'cikti') }, **({'ortak': w['ortak']} if w.get('ortak') is not None else {}), 'kim': w.get('kim') or [], 'damga': 0, 'renk': r[n % len(r)], 'desen': (n * 3 + 1) % 10, **{k: v for k, v in c.items() if v}})
    for m in w['modul']:
        if m not in modul: hata.append(f"{w['id']}: modül yok {m}")
        elif w['id'] not in ' '.join(h['alanlar'][m.split('-')[0]]['moduller'][int(m.split('-')[1]) - 1]['kaynak']): h['alanlar'][m.split('-')[0]]['moduller'][int(m.split('-')[1]) - 1]['kaynak'].append(w['id'])
def ekle(m, k):
    a, i = m.split('-'); s = h['alanlar'][a]['moduller'][int(i) - 1]['kaynak']
    if k not in s: s.append(k)
desteler = []
for d in an['desteler']:
    for k in d['kartlar']:
        for m in k.pop('modul', []): ekle(m, k['id'])
    if not d.get('kim'): d.pop('kim', None)
    desteler.append(d)
SAHIP = {4: 'nil', 0: 'deniz', 1: 'ece', 2: 'can', 3: 'ada', -1: 'sena'}
etk = []
for n, e in enumerate(an['etkinlikler']):
    for m in e.pop('modul', []): ekle(m, 'etk:' + e['ad'])
    if e.get('ortak') is None: e.pop('ortak', None)
    if not e.get('is'): e.pop('is', None)
    r = KAPAK[e['c']]; etk.append({**e, 'kisi': e.get('kisi') or SAHIP[e['c']], 'renk': r[n % len(r)], 'desen': (n * 3 + 2) % 10, 'dosya': slug(e['ad'])})
for e in mv['etkinlikler']: pass
var = {w['id'] for w in mv['isler']} | {k['id'] for k in mv['kartlar']} | {w['id'] for w in isler} | {k['id'] for d in desteler for k in d['kartlar']}
izler = [{**z, 'giris': 'kisilik'} for z in iz['kisilik']] + iz['izler']
for i, z in enumerate(izler):
    z.setdefault('renk', i % 12); k = z['kosul']
    for x in k.get('yap', []):
        if x.split('/')[0] not in var: hata.append(f"iz {z['id']}: iş yok {x}")
    for x in k.get('modul', []):
        if x not in modul: hata.append(f"iz {z['id']}: modül yok {x}")
    if z['id'] in mv['izler']: hata.append('iz çakıştı: ' + z['id'])
    if 'meslek' in k and k['meslek'] not in {m['id'] for m in h['meslekler']}: hata.append(f"iz {z['id']}: meslek yok")
if hata: sys.exit('\n'.join(hata))
h.pop('istekler', None)
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
ORGU = {'isler': isler, 'desteler': desteler, 'etkinlikler': etk, 'izler': [{k: v for k, v in z.items() if k != 'tasarim'} for z in izler]}
open(os.path.join(kok, 'uygulama', 'orgu-veri.js'), 'w', encoding='utf-8').write('// araclar/orgu-derle.py yazar, elle düzenlenmez.\nconst HARITA=' + js(h) + '\nconst ORGU={\n' + ',\n'.join(f'{k}:[\n' + ',\n'.join(js(x) for x in v) + '\n]' for k, v in ORGU.items()) + '\n}\n')
print(f"{len(isler)} iş, {sum(len(d['kartlar']) for d in desteler)} kart, {len(etk)} etkinlik, {len(izler)} iz, {len(modul)} modül yazıldı.")
