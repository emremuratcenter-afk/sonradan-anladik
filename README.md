# Sonradan Anladık · Claude Code projesi

## Kurulum (bir kez)
1. **Python 3.10+** ve **ffmpeg** kurulu olsun (`ffmpeg -version` çalışmalı).
2. Bu klasörde:
       pip install -r requirements.txt
       python -m playwright install chromium
3. **Claude Code**'u kur (güncel komut için resmi sayfa: https://code.claude.com/docs/en/setup) ve bu klasörde başlat:
       cd sonradan-anladik
       claude
4. Deneme: `python araclar/render.py kare stil/kalem_stil_testi.html 75` → `kontrol/` klasöründe bir PNG oluşmalı.

## Kullanım
Claude Code içinde `/sonradan-anladik` yaz ve ne istediğini söyle. Proje talimatları `CLAUDE.md`, stil kuralları `.claude/skills/sonradan-anladik/stil-rehberi.md` içinde.
