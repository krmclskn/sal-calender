# Kart ve etkinlik görsellerini üretir. Çalıştır, http://127.0.0.1:4178 aç, konsolda: yolla(kartYuz(1,20),"k01")
import http.server,os,re;os.makedirs('out',exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
 def do_PUT(s):
  n=os.path.basename(s.path)
  if not re.fullmatch(r'[a-z0-9-]+\.(webp|png)',n):return s.send_error(400)
  open('out/'+n,'wb').write(s.rfile.read(int(s.headers['Content-Length'])));s.send_response(200);s.end_headers()
 def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
 def log_message(s,*a):pass
http.server.ThreadingHTTPServer(('127.0.0.1',4178),H).serve_forever()
