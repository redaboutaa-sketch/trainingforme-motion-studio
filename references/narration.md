# Règles de narration
- 65 à 85 mots, 150 à 160 mots par minute, une idée par phrase, verbe d'action, vouvoiement.
- L'accroche nomme le sujet dans les deux premières secondes. Pas de « bonjour », pas de « dans cette vidéo ».
- Écrire les nombres en toutes lettres dans `say`. Éviter les phrases de moins de quatre mots isolées : la voix les avale.
- Bénéfice prudent et vérifiable : pas de promesse de revenu, de poste ou de certification.
- Voix validée après écoute le 27 décembre 2026 : Kyutai TTS 1.6B, voix `5476_3103_000072-0001_enhanced` (féminine, posée). Supertonic a été écartée : accent audible.
- Une autre voix se choisit avec `"voix"` dans `script.json`, `"pause"` règle le silence entre deux phrases (0,5 s). Faire écouter des extraits avant tout changement.
- Crédit obligatoire en publication : « Voix : Kyutai TTS 1.6B et CML-TTS, CC BY 4.0 ». Ne jamais présenter cette voix comme celle d'une personne réelle.
- Si un nom est mal dit, le réécrire dans `say` (« Chat GPT ») : le sous-titre garde sa forme normale. Nombres affichés en chiffres : préciser leur lecture dans `lu`, par exemple `{"59": "cinquante-neuf"}`.
- `voice.py` compare plusieurs prises à ce que la reconnaissance vocale entend. Sous 0,95, reformuler. Vérifier surtout l'adresse du site.
- La reconnaissance vocale mesure l'intelligibilité, pas le naturel : une écoute humaine reste obligatoire.
- Musique : tempo, accords, timbre et batterie propres à chaque film ; la première mesure tombe sur la phrase `depart`. Voix 10 à 12 dB au-dessus du reste, mixage final à -14 LUFS.

## Voix ElevenLabs (nouvelles vidéos)
- Voix choisie le 27 décembre 2026 : « Rudy - Storyteller », masculine, `elevenlabs:RVSvUPdGobWOTgnlXLRP`, modèle `eleven_v4`. Le modèle de script la contient déjà. Sans clé `voix`, l'outil reprend la voix Kyutai locale, celle des cinq pilotes.
- Dans `script.json` : `"voix": "elevenlabs:<identifiant de la voix>"`. Facultatifs : `"modele"` (par défaut `eleven_v4`) et `"reglages"` (`voice_settings` de l'API).
- Chaque phrase consomme des crédits de l'abonnement. Une seule prise par phrase, jamais régénérée sans demande ; plafond de 2 000 caractères par lancement (`TFM_MAX_CARACTERES`).
- La clé API ne va ni dans le dépôt ni dans une conversation : secret réseau de l'environnement (hôte `api.elevenlabs.io`, en-tête `xi-api-key`) ou variable `ELEVENLABS_API_KEY` sur un poste personnel.
- Faire écouter un court extrait avant une vidéo complète. Garder « Voix générée par IA » ; le crédit Kyutai ne s'applique qu'à la voix Kyutai.
- Pour un montage nerveux : timbre `cloche`, batterie `hype`, bruitages `impact` et `riser`. Ne jamais poser un `impact` sur un mot clé : il le masque.
