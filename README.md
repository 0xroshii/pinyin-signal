# Pinyin Signal

Late-night acoustic radio-decoder browser game teaching **Mandarin Pinyin + 4 Tones** (and switchable **Thai 5-Tone Phonetics & Starter Script**) from scratch.

## Play Online

- **Mandarin Pinyin (`zh-CN`):** https://0xroshii.github.io/pinyin-signal/
- **Thai Phonics & 5 Tones (`th-TH`):** https://0xroshii.github.io/pinyin-signal/?lang=th-TH

Switch between Mandarin and Thai live from the top bar at any time. Progress and weak-spot tracking are isolated per language in `localStorage`.

## 6-Wave Progression

### Mandarin (`zh-CN`)
1. **4 Tones + Neutral** — hear pitch contours and match tone marks
2. **6 English-Liar Letters** — `q`, `x`, `c`, `z`, `zh`, `r` with mouth/tongue position cues
3. **Confusable Triplets** — `j/q/x` vs `zh/ch/sh/r` vs `z/c/s`
4. **Tricky Finals & Hidden Rules** — `ü` vs `u`, `ju/qu/xu/yu` dot-drop, `-i`, `-iu/-ui`
5. **Syllable Forge** — hear a syllable and assemble Initial + Final + Tone
6. **Street & Show Phrases** — decode high-frequency daily spoken phrases

### Thai (`th-TH`)
1. **5 Thai Tones** — Mid, Low, Falling, High, Rising
2. **Romanization & Aspiration Traps** — `ph`, `th`, `kh`, `bp/dt/ng`
3. **Short vs Long Vowels**
4. **Core Thai Script & Consonant Classes** — Mid / High / Low class cues
5. **Thai Syllable Forge** — assemble Initial + Vowel + Tone
6. **Bangkok Street & Survival Phrases**

## Features

- Normal (`1.0x`) and Slow (`0.65x`) Web Speech playback + live 5-tone pitch oscilloscope & Web Audio synth
- Interactive 3-tab Soundboard / Cheat Sheet modal for both languages
- Toggleable English glosses and native script (`汉字` / `อักษรไทย`)
- Single-file zero-network offline bundle builder (`python3 scripts/build_offline.py`)

## Local Development

```bash
python3 -m http.server 8080
# Open http://127.0.0.1:8080/ or http://127.0.0.1:8080/?lang=th-TH
```

## License

See [LICENSE](LICENSE) and `assets/manifest.json` for third-party font/audio/sprite attributions.
