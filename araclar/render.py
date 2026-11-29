"""Sonradan Anladik render araci.

HTML sahnesi `window.renderFrame(f)` fonksiyonunu ve `window.ready = true` bayragini saglamalidir.
(Opsiyonel: `window.DURATION` saniye cinsinden toplam sure.)

Kullanim (proje kokunden):
  python araclar/render.py kare  <html> <kare_no> [<kare_no> ...]          -> kontrol/<ad>_<kare>.png
  python araclar/render.py video <html> [--isci 2] [--ses ses.wav] [--sure 48.6]  -> cikti/<ad>.mp4
  Dil surumu: ... --sorgu dil=tr --ad <ad>_tr   (sayfa location.search ile okur)

Chrome: varsayilan olarak Playwright'in Chromium'u kullanilir (once: `python -m playwright install chromium`).
Kendi Chrome'unu kullanmak icin CHROME_PATH ortam degiskenini ayarla.
"""
import argparse, functools, http.server, os, pathlib, shutil, subprocess, sys, threading, time
from concurrent.futures import ProcessPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS = 30


def serve(port):
    http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
    h = http.server.ThreadingHTTPServer(("127.0.0.1", port), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT)))
    threading.Thread(target=h.serve_forever, daemon=True).start()
    return h


def open_page(p, port, rel):
    from playwright.sync_api import sync_playwright  # noqa
    kw = {"args": ["--no-sandbox"]}
    if os.environ.get("CHROME_PATH"):
        kw["executable_path"] = os.environ["CHROME_PATH"]
    br = p.chromium.launch(**kw)
    pg = br.new_page(viewport={"width": 1080, "height": 1920})
    pg.on("pageerror", lambda e: print("SAYFA HATASI:", e, file=sys.stderr))
    pg.on("console", lambda m: print("console:", m.text, file=sys.stderr) if m.type == "error" else None)
    pg.goto(f"http://127.0.0.1:{port}/{rel}")
    pg.wait_for_function("window.ready === true", timeout=60000)
    return br, pg


def render_range(args):
    rel, a, b, outdir, port = args
    from playwright.sync_api import sync_playwright
    h = serve(port)
    with sync_playwright() as p:
        br, pg = open_page(p, port, rel)
        for f in range(a, b):
            pg.evaluate(f"window.renderFrame({f})")
            pg.screenshot(path=str(pathlib.Path(outdir) / f"{f:05d}.png"))
        br.close()
    h.shutdown()
    return b - a


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mod", choices=["kare", "video"])
    ap.add_argument("html")
    ap.add_argument("kareler", nargs="*", type=int)
    ap.add_argument("--isci", type=int, default=max(1, (os.cpu_count() or 2) - 1))
    ap.add_argument("--ses", default=None)
    ap.add_argument("--sure", type=float, default=None)
    ap.add_argument("--port", type=int, default=8800)
    ap.add_argument("--sorgu", default="", help="sayfaya sorgu dizesi, ornek: dil=tr")
    ap.add_argument("--ad", default=None, help="cikti dosya adi (uzantisiz); dil surumleri icin")
    o = ap.parse_args()

    html = pathlib.Path(o.html).resolve()
    rel = html.relative_to(ROOT).as_posix()
    name = html.parent.name if html.name == "index.html" else html.stem
    if o.ad:
        name = o.ad
    if o.sorgu:
        rel += "?" + o.sorgu

    if o.mod == "kare":
        out = ROOT / "kontrol"; out.mkdir(exist_ok=True)
        from playwright.sync_api import sync_playwright
        h = serve(o.port)
        with sync_playwright() as p:
            br, pg = open_page(p, o.port, rel)
            for f in o.kareler or [0]:
                pg.evaluate(f"window.renderFrame({f})")
                path = out / f"{name}_{f:05d}.png"; pg.screenshot(path=str(path)); print(path)
            br.close()
        h.shutdown()
        return

    # video
    sure = o.sure
    if sure is None:
        from playwright.sync_api import sync_playwright
        h = serve(o.port)
        with sync_playwright() as p:
            br, pg = open_page(p, o.port, rel)
            sure = pg.evaluate("window.DURATION || 5"); br.close()
        h.shutdown()
    n = int(round(sure * FPS))
    frames = ROOT / "cikti" / f"{name}_kareler"
    shutil.rmtree(frames, ignore_errors=True); frames.mkdir(parents=True)
    step = (n + o.isci - 1) // o.isci
    jobs = [(rel, i, min(n, i + step), str(frames), o.port + 1 + k) for k, i in enumerate(range(0, n, step))]
    t0 = time.time()
    with ProcessPoolExecutor(len(jobs)) as ex:
        list(ex.map(render_range, jobs))
    print(f"{n} kare, {time.time() - t0:.0f} sn")
    mp4 = ROOT / "cikti" / f"{name}.mp4"
    cmd = ["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", str(frames / "%05d.png")]
    if o.ses:
        cmd += ["-i", o.ses, "-c:a", "aac", "-b:a", "192k", "-shortest"]
    cmd += ["-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(mp4)]
    subprocess.run(cmd, check=True)
    print(mp4)


if __name__ == "__main__":
    main()
