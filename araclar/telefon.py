# Aynı Wi-Fi'daki telefona SAL önizlemesini açar. Yalnız uygulama dosyalarını sunar.
import http.server, os, socket, sys, webbrowser, urllib.parse
kok = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UZANTI = {'.html','.js','.css','.png','.jpg','.webp','.svg','.webmanifest'}
class Sunucu(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=kok, **k)
    def end_headers(self): self.send_header('Cache-Control','no-store'); super().end_headers()
    def log_message(self, *a): pass
    def send_head(self):
        p = urllib.parse.unquote(urllib.parse.urlparse(self.path).path)
        if any(x.startswith('.') for x in p.split('/')) or not (p.endswith('/') or os.path.splitext(p)[1] in UZANTI):
            self.send_error(404); return None
        return super().send_head()
    def list_directory(self, path): self.send_error(404); return None
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
try: s.connect(('192.0.2.1', 80)); ip = s.getsockname()[0]
except OSError: sys.exit('Wi-Fi bağlantısı bulunamadı.')
finally: s.close()
kapi = int(sys.argv[1]) if len(sys.argv) > 1 else 4190
sunucu = http.server.ThreadingHTTPServer((ip, kapi), Sunucu)
adres = f'http://{ip}:{kapi}/'
print(f'\n  Telefonun aynı Wi-Fi\'da olsun. Açılan sayfadaki kareyi kamerayla okut.\n  {adres}\n\n  Kapatmak için bu pencereyi kapat.\n', flush=True)
if '--sessiz' not in sys.argv: webbrowser.open(adres + 'araclar/telefon.html')
sunucu.serve_forever()
