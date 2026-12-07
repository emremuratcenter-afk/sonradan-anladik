"""Instagram marka setini üretir (instagram/marka.html -> instagram/*.png). Kapak arka planları bölüm sayfalarından
altyazısız kare olarak alınır. Çalıştırma (proje kökünden): python3 instagram/uret.py"""
import base64, functools, http.server, os, pathlib, threading
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent; OUT = ROOT / 'instagram'
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8811), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
KAPAKLAR = [  # (çıktı, bölüm sayfası, kare, başlık, sarı satırlar, üst yazı)
    ('kapak-07-uc-dost', 'bolumler/07-uc-dost/video/index.html', 1290, 'ÜÇ\nDOST', [1], 'MEVLÂNÂ’DAN'),
    ('kapak-06-gecenin-bu-saatinde', 'bolumler/06-gecenin-bu-saatinde/video/index.html', 360, 'GECENİN\nBU SAATİNDE', [1], 'HZ. ÖMER VE ABDURRAHMAN BİN AVF'),
    ('kapak-05-din-de-sabun-gibidir', 'bolumler/05-din-de-sabun-gibidir/video/index.html', 405, 'DİN DE\nSABUN GİBİDİR', [1], 'BİR ÖĞÜT'),
    ('kapak-04-golgedeki-dua', 'bolumler/04-golgedeki-dua/video/index.html', 520, 'GÖLGEDEKİ\nDUA', [1], 'KASAS SURESİ, 22–28'),
    ('kapak-03-bir-kapi-iki-savas', 'bolumler/03-bir-kapi-iki-savas/video/index.html', 445, 'BİR KAPI,\nİKİ SAVAŞ', [1], 'GERÇEK HİKÂYE'),
]
def kaydet(pg, ad):
    veri = pg.evaluate("document.getElementById('c').toDataURL('image/png')")
    (OUT / f'{ad}.png').write_bytes(base64.b64decode(veri.split(',')[1])); print(OUT / f'{ad}.png')
with sync_playwright() as p:
    br = p.chromium.launch(**({'executable_path': os.environ['CHROME_PATH']} if os.environ.get('CHROME_PATH') else {}), args=['--no-sandbox'])
    pg = br.new_page(viewport={'width': 1080, 'height': 1920})
    (OUT / 'kaynak').mkdir(exist_ok=True)
    for ad, sayfa, kare, *_ in KAPAKLAR:
        pg.goto(f'http://127.0.0.1:8811/{sayfa}?altyazisiz'); pg.wait_for_function('window.ready === true', timeout=60000)
        pg.evaluate(f'window.renderFrame({kare})'); kaydet(pg, f'kaynak/{ad}')
    pg.goto('http://127.0.0.1:8811/instagram/marka.html'); pg.wait_for_function('window.ready === true', timeout=60000)
    for ad in ['logoA', 'logoB', 'logoC', 'oneKissa', 'oneGercek', 'oneYeni', 'oneSes', 'oneHakkinda', 'onePeygamber', 'oneSahabe', 'oneDua', 'oneOgut',
               'hikayeKissa', 'hikayePeygamber', 'hikayeSahabe', 'hikayeGercek', 'hikayeOgut', 'hikayeDua', 'hikayeHakkinda']:
        pg.evaluate(f"window.ciz('{ad}')"); kaydet(pg, ad)
    for ad, _, _, baslik, sari, ust in KAPAKLAR:
        pg.evaluate("([a, b, c, d]) => window.ciz('kapak', a, b, c, d)", [f'kaynak/{ad}.png', baslik, sari, ust]); kaydet(pg, ad)
    br.close()
srv.shutdown()
