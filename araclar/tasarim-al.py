#!/usr/bin/env python3
"""Hazırlanan tasarımları uygulamaya alır.
Kullanım: python3 araclar/tasarim-al.py [gelen klasör]
Gelen klasörün içinde iz/ modul/ is/ kart/ deste/ meslek/ etkinlik/ bulunur. PNG, JPG ve WebP kabul edilir.
Klasör verilmezse yalnız uygulama/tasarim içindekiler yeniden taranır. Beklenen adlar: araclar/tasarim-adlari.txt"""
import os, shutil, subprocess, sys
kok = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(kok, 'uygulama', 'tasarim')
adlar = set(open(os.path.join(kok, 'araclar', 'tasarim-adlari.txt'), encoding='utf-8').read().split())
EN = {'iz': 640, 'modul': 512, 'is': 1080, 'kart': 760, 'deste': 760, 'meslek': 1200, 'etkinlik': 1200}
gelen = sys.argv[1] if len(sys.argv) > 1 else None
yabanci = []
if gelen:
    for d in EN:
        k = os.path.join(gelen, d)
        for f in sorted(os.listdir(k)) if os.path.isdir(k) else []:
            ad, uz = os.path.splitext(f)
            if uz.lower() not in ('.png', '.jpg', '.jpeg', '.webp'): continue
            if f'{d}/{ad}' not in adlar: yabanci.append(f'{d}/{f}'); continue
            os.makedirs(os.path.join(T, d), exist_ok=True)
            hedef = os.path.join(T, d, ad + '.webp')
            if shutil.which('cwebp') and uz.lower() != '.webp':
                subprocess.run(['cwebp', '-quiet', '-q', '84', '-resize', str(EN[d]), '0', os.path.join(k, f), '-o', hedef], check=True)
            else:
                # Tarayıcı içeriğe bakar: PNG de .webp adıyla açılır. Yalnız boyutu küçültülür.
                ara = os.path.join(T, '_ara' + uz.lower()); shutil.copy(os.path.join(k, f), ara)
                if uz.lower() != '.webp': subprocess.run(['sips', '-Z', str(EN[d] * 3 // 2), ara], check=False, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                os.replace(ara, hedef)
var = sorted(f'{d}/{os.path.splitext(f)[0]}' for d in EN if os.path.isdir(os.path.join(T, d)) for f in os.listdir(os.path.join(T, d)) if f.endswith('.webp'))
open(os.path.join(kok, 'uygulama', 'tasarim-liste.js'), 'w', encoding='utf-8').write('// araclar/tasarim-al.py yazar: uygulama/tasarim içinde bulunan görseller.\nconst TASARIM=new Set([' + ','.join(f"'{v}'" for v in var) + '])\n')
eksik = sorted(adlar - set(var))
print(f'{len(var)} / {len(adlar)} tasarım yerinde.')
for d in EN:
    e = [x for x in eksik if x.startswith(d + '/')]
    if e: print(f'  {d}: {len(e)} eksik')
if yabanci: print('Adı tanınmayanlar (alınmadı):\n  ' + '\n  '.join(yabanci))
