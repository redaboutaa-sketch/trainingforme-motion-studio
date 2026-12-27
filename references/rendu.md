# Procédures de rendu
## Installation
```bash
npm install --ignore-scripts          # hyperframes 0.10.77, gsap 3.15.1, esbuild, playwright-core
python3 -m venv py && py/bin/pip install numpy soundfile sherpa-onnx==1.12.39 moshi==0.2.13
```
Si esbuild réclame son exécutable, lancer `node node_modules/esbuild/install.js`. ffmpeg et Chrome sont nécessaires (`CHROME` donne le chemin de Chrome pour les planches).

Modèles, à ranger dans `voices/` (ou `TFM_VOICES`) :
- synthèse : `huggingface.co/kyutai/tts-1.6b-en_fr`, dossier `kyutai-tts-1.6b-en_fr/` ;
- voix : `cml-tts/fr/5476_3103_000072-0001_enhanced.wav` et son `.safetensors`, dépôt `huggingface.co/kyutai/tts-voices`, à placer dans `kyutai-tts-1.6b-en_fr/voix/` ;
- contrôle : `sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8`, publications `github.com/k2-fsa/sherpa-onnx/releases`.

La synthèse tourne sur le processeur : environ 100 s pour huit phrases. `TFM_PRISES` règle le nombre de prises. Pour refaire une seule phrase : `tools/voice.py videos/<nom> <id>`.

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
py/bin/python -I tools/ecoute.py <nom>         # mots et sous-titres du MP4 fini
```
L'aperçu animé est `build/apercus/<nom>.html` : cliquer pour lancer le son.

- Rendu au premier plan seulement : HyperFrames s'arrête si le programme qui l'a lancé disparaît.
- Compter 90 s pour un film seul, 6 minutes pour quatre en parallèle sur quatre cœurs.
- La télémétrie est coupée dans `render.sh`. La couper aussi pour les commandes manuelles : `HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1`.
- Le flou de mouvement est natif (`data-motion-blur="on"`).
- Alertes du contrôleur à ignorer : `container_overflow` sur les titres masqués, `line_unread` sur les sous-titres mot à mot, `canvas_content_at_edge` sur le cadran. Traiter les autres.
