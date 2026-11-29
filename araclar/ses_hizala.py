"""Seslendirmeyi altyazıya hizalar: kelime zamanları (faster-whisper JSON: [{w, a, b}]) senaryo cümleleriyle eşleştirilir,
bölümün sahneler.js'indeki SATIRLAR kelime başlangıçlarıyla yeniden yazılır, zamanlama.srt üretilir.
Kullanım (proje kökünden):
  python3 araclar/ses_hizala.py bolumler/NN-ad/video/sahneler.js kelimeler.json --gecikme 0.3
Çıktı (stdout, JSON): {"cumleler": [[başlangıç, bitiş], ...], "son": son_kelime_bitişi}
Not: satir() ile aynı ayrıştırma (virgül/nokta atılır, boşlukla bölünür) kullanılır; eşleşmeyen kelimeler komşularından enterpole edilir.
"""
import argparse, difflib, json, re, sys
from pathlib import Path


def norm(w):
    return re.sub(r"[^a-zçğıöşüâîû]", "", w.replace('İ', 'i').replace('I', 'ı').lower())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('sahneler'); ap.add_argument('kelimeler'); ap.add_argument('--gecikme', type=float, default=0.3)
    o = ap.parse_args()
    p = Path(o.sahneler); s = p.read_text(encoding='utf-8')
    i = s.index('const SATIRLAR'); j = s.index('];', i) + 2
    sat = re.findall(r"\[([\d.]+), ([\d.]+), '([^']+)', (\[[^\]]*\])", s[i:j])
    toks, sid = [], []
    for n, (_, _, m, _) in enumerate(sat):
        for w in re.sub(r'[,.]', '', m).split(): toks.append(w); sid.append(n)
    # tanınan kelimeler: kesme işaretiyle ayrılmış ekleri ve iki parçaya bölünmüş özel adları birleştir
    R = []
    for k in json.load(open(o.kelimeler, encoding='utf-8')):
        w = norm(k['w'])
        if R and (k['w'].startswith(("'", "’")) or (R[-1][0], w) in {('saray', 'bosna')}): R[-1] = (R[-1][0] + w, R[-1][1], k['b']); continue
        if w: R.append((w, k['a'], k['b']))
    A = [norm(t) for t in toks]; B = [r[0] for r in R]
    T, E = [None] * len(A), [None] * len(A)
    for tag, a1, a2, b1, b2 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        if tag in ('equal', 'replace') and a2 - a1 == b2 - b1:
            for k in range(a2 - a1): T[a1 + k] = R[b1 + k][1] + o.gecikme; E[a1 + k] = R[b1 + k][2] + o.gecikme
    eksik = [toks[k] for k in range(len(T)) if T[k] is None]
    for k in range(len(T)):
        if T[k] is None:
            nx = next((x for x in range(k, len(T)) if T[x] is not None), None)
            T[k] = (E[k - 1] if k else o.gecikme) + .05; E[k] = T[nx] if nx is not None else T[k] + .3
    sat_yeni, cum = [], []
    for n, (_, _, m, sar) in enumerate(sat):
        idx = [k for k in range(len(toks)) if sid[k] == n]
        cum.append([round(T[idx[0]], 2), round(E[idx[-1]] + .25, 2), m, sar, [round(T[k], 2) for k in idx]])
    for n in range(len(cum) - 1): cum[n][1] = min(cum[n][1], round(cum[n + 1][0] - .02, 2))
    yeni = "const SATIRLAR = [\n" + ",\n".join(f"  [{a}, {b}, '{m}', {sar}, {json.dumps(k)}]" for a, b, m, sar, k in cum) + "];"
    p.write_text(s[:i] + yeni + s[j:], encoding='utf-8')
    f = lambda x: f"00:{int(x) // 60:02d}:{int(x) % 60:02d},{int(round((x % 1) * 1000)):03d}"
    (p.parent.parent / 'zamanlama.srt').write_text('\n'.join(f"{n + 1}\n{f(a)} --> {f(b)}\n{m}\n" for n, (a, b, m, _, _) in enumerate(cum)), encoding='utf-8')
    if eksik: print('eşleşmeyen (enterpole):', eksik, file=sys.stderr)
    print(json.dumps({'cumleler': [[a, b] for a, b, *_ in cum], 'son': round(max(E), 2)}))


if __name__ == '__main__':
    main()
