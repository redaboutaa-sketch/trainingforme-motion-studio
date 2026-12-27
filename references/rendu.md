# Procédures de rendu
## Installation
```bash
npm install --ignore-scripts          # hyperframes 0.10.77, gsap 3.15.1, esbuild, playwright-core
python3 -m venv py && py/bin/pip install numpy soundfile sherpa-onnx==1.12.39
```
Si esbuild réclame son exécutable, lancer `node node_modules/esbuild/install.js`. ffmpeg et Chrome sont nécessaires (`CHROME` donne le chemin de Chrome pour les planches).

Modèles de voix : les archives `sherpa-onnx-supertonic-tts…` et `sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8` des publications `github.com/k2-fsa/sherpa-onnx/releases`, décompressées dans `voices/` (ou `TFM_VOICES`). Garder sherpa-onnx 1.12.39 : la série 2 ne lit plus le français.

## Chaîne
```bash
py/bin/python -I tools/voice.py videos/<nom>    # vo.wav, timing.json
node tools/build.mjs <nom>                      # projet HyperFrames, sfx.json, aperçu
node tools/sheet.mjs <nom> planche.jpg 8 0:30:1.25
py/bin/python -I tools/audio.py videos/<nom>    # mix.wav
node tools/build.mjs <nom>                      # reprend le son
(cd build/<nom> && npx hyperframes check --json)
bash tools/render.sh <nom>                      # out/<nom>.mp4
py/bin/python -I tools/qc.py <nom>
```
L'aperçu animé est `build/apercus/<nom>.html` : cliquer pour lancer le son.

- Rendu au premier plan seulement : HyperFrames s'arrête si le programme qui l'a lancé disparaît.
- Compter 90 s pour un film seul, 6 minutes pour quatre en parallèle sur quatre cœurs.
- La télémétrie est coupée dans `render.sh`. La couper aussi pour les commandes manuelles : `HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1`.
- Le flou de mouvement est natif (`data-motion-blur="on"`).
- Alertes du contrôleur à ignorer : `container_overflow` sur les titres masqués, `line_unread` sur les sous-titres mot à mot, `canvas_content_at_edge` sur le cadran. Traiter les autres.
