# Paper Plane v2 · script and build notes

**Length:** 13.5 s · **Format:** 1080×1920, 30 fps · **On-screen text:** none · **Audio:** effects only (music is added from Instagram's trending audio)

## What changed from v1
1. **Characters with faces.** A (left, cyan) is the hurried one: shorter, big round head, leans forward, moves fast. B (right, pink) is the careful one: taller, smaller oval head, upright, shoulders slightly raised, holds the plane against the chest. No mouths: brows, eyes (size, gaze, closed arcs) and posture carry the emotion. Five expressions blend continuously: eager, worried, disappointed, determined, joy (plus a surprised blend). Kit: `../karakter/karakter.js`, sheet: `../karakter/karakter-sablonu.png`.
2. **The first frame moves.** A is mid-throw with the plane already out, B is reaching to catch it. Frame 0 and 0.8 s are clearly different.
3. **Planes read as paper.** Folded wings, visible centre crease, edges in the owner's colour, 130 px long, short trail that fades in about 8 frames.
4. **The decision beat.** B lifts its head, looks at A and points its plane at A (first time determined). A looks up, is startled for a moment, nods. Then they throw together.
5. **Cause and effect in the finale.** No light ring. The two planes touch noses, then unfold like paper into one strip each, sink to the ledge level and become the bridge (cyan to pink gradient, only at the end).

## Timeline
| Time | Picture | Faces / posture | Camera |
|---|---|---|---|
| 0.0-0.6 | A mid-throw, cyan plane just out. B reaches to catch it | A eager, B worried | wide, static |
| 0.6-2.0 | Plane loses power half way and glides into the chasm. B's hand hangs in the air | B worried | tilts down with the plane |
| 2.0-3.0 | A's shoulders drop, head falls forward | A disappointed | close-up on A |
| 3.0-4.3 | B takes its plane off its chest, one timid throw, it falls short | B worried then disappointed | wide |
| 4.3-5.3 | Both stare into the gap. New planes appear in their hands (cut, no sparkle) | both disappointed | very wide, tiny characters, the quietest moment |
| 5.3-6.0 | **Decision:** B raises its head, looks at A, points its plane at A | B determined (first time) | close-up on B |
| 6.0-6.6 | A looks up, startled, then nods | A disappointed, surprised, determined | close-up on A |
| 6.6-7.8 | Both wind up in sync and throw. Planes arc to the middle and touch noses, hanging for 6 frames | both determined | wide, slow push-in |
| 8.0-9.6 | Planes unfold into paper strips and become a bridge between the ledges. No ring, no flash | both surprised then joy | push in, then widen |
| 9.85-11.85 | A runs, B steps carefully. Both cross the bridge | both eager | wide |
| 11.8-12.2 | High five in the middle, tiny hop | both joy | slight push-in |
| 12.0-13.5 | **Final (choose one, see below)** | both determined | see below |

## The two finals (your decision)
- **third:** the camera pans right to a third ledge where a small stranger waits alone with a yellow plane, then cuts back to A and B looking at each other, determined. Sets up the next episode and invites comments ("who is that?").
- **loop:** A produces a new plane and winds up toward the next ledge; the video ends on the release pose, which match-cuts to frame 0 (A mid-throw).

## Sound (effects only, synthesized)
Paper whoosh, a long stretching fall with one tiny sound far below, **silence** at 2.0-3.0 and 4.3-5.3, a single soft note at 5.3 (the decision), a double whoosh when both throw, a tiny paper tap when the noses touch, paper rustle with three rising notes while it unfolds, footsteps (A fast and loud on the left, B small and careful on the right), a high-five clap. A completely silent copy is delivered too.

## Files
- `index.html`: the scene (`?final=third` default, or `?final=loop`)
- `efekt_uret.py`: effects → `ses_third.wav`, `ses_loop.wav`
- `../karakter/`: character kit (`karakter.js`) and template sheet (`karakter-sablonu.html/png`)

## Rebuild
```
python konsept-2/01-kagit-ucak-v2/efekt_uret.py third
python araclar/render.py video konsept-2/01-kagit-ucak-v2/index.html --ses konsept-2/01-kagit-ucak-v2/ses_third.wav --sorgu final=third --ad paper-plane-v2_third_fx
ffmpeg -framerate 30 -i cikti/paper-plane-v2_third_fx_kareler/%05d.png -c:v libx264 -crf 19 -pix_fmt yuv420p -an cikti/paper-plane-v2_third_silent.mp4
```
