---
name: trainingforme-motion-design
description: Produire une vidéo motion design verticale TrainingForMe (TikTok, Reels, Shorts) avec voix off, sous-titres, musique et contrôle qualité, rendue localement avec HyperFrames.
---

# TrainingForMe : studio motion design

Produit une vidéo de 25 à 40 s, 1080 × 1920, 30 images/s, MP4 H.264, à partir d'un sujet.
Rendu local : HyperFrames (rendu), voix ElevenLabs Rudy (abonnement existant) ou Kyutai TTS (locale), musique synthétisée.

## Où se trouve le studio

Dossier complet : `/mnt/project-files/trainingforme-motion-design/` (kit, outils, polices, cinq films modèles, références). S'il est absent, le demander avant de produire : ne pas réinventer le kit. Copier le dossier sur le disque local, puis suivre `references/rendu.md` pour l'installation.

## Ce qui ne se négocie pas

- Aucune publication automatique sur les réseaux. Aucune dépense sans accord écrit de Reda.
- Ne rien modifier dans le portail de production ; la charte s'y lit, c'est tout.
- Aucun chiffre sans source vérifiée le jour même, et source affichée à l'écran.
- Les noms d'outils IA changent : vérifier nom, fonction et offre gratuite avant d'écrire.
- Ne jamais laisser croire que TrainingForMe délivre une certification officielle.
- Mention « Voix générée par IA » dans le film et dans la légende, avec, pour la voix Kyutai seulement, le crédit « Voix : Kyutai TTS 1.6B et CML-TTS, CC BY 4.0 ».
- Pas de faux logo ni de copie d'interface réelle : fenêtres neutres et données fictives.
- 85/100 au minimum, puis validation humaine. Sans validation, le film n'est pas livrable.

## Méthode

1. **Sujet et faits.** Une seule idée, un public (artisans, TPE, salariés), trois à cinq preuves vérifiées.
2. **Style.** Choisir un des cinq styles de `references/storyboards.md` ; ne pas reprendre celui du film précédent.
3. **Script.** `videos/<nom>/script.json`, 65 à 85 mots, modèles dans `references/scripts.md`, règles dans `references/narration.md`.
4. **Voix.** `tools/voice.py videos/<nom>` : voix Rudy (ElevenLabs, `eleven_v4`), déjà dans le modèle de script ; ne pas en changer sans accord. Elle consomme des crédits : annoncer le nombre de caractères. Refaire toute phrase notée sous 0,95, puis relire la transcription.
5. **Film.** `videos/<nom>/film.mjs` avec le kit. Chaque mouvement s'accroche à un mot : `F.w('mot')`, jamais à une seconde écrite à la main. Composants : `references/composants.md`. Passages : `references/transitions.md`.
6. **Aperçu.** `tools/build.mjs`, puis `tools/sheet.mjs` sur 24 instants. Regarder la planche, corriger, recommencer. Deux tours au minimum.
7. **Son.** `tools/audio.py videos/<nom>` : musique propre au film, bruitages venus du film, voix devant.
8. **Contrôle HyperFrames**, puis **rendu** : `tools/render.sh <nom>`, toujours au premier plan.
9. **Contrôle qualité.** `tools/qc.py <nom>`, `tools/ecoute.py <nom>` (réécoute le MP4 fini : mots et synchronisation), bandes d'images des transitions, note avec `references/controle-qualite.md`. Corriger et rendre à nouveau tant que la note est sous 85.
10. **Livraison.** MP4, sources, planche d'images, note détaillée et points à écouter. Demander la validation.

## Doctrine d'animation

- L'image 0 est l'accroche : elle est déjà composée et lisible, sans fondu d'ouverture.
- Un objet traverse le film (la bille ambre, une fenêtre, cent points) et provoque les changements de scène.
- Le sens dicte le mouvement : « vague » ondule, « contexte » tombe de sa case, « avancer » file.
- Les titres se posent et ne bougent plus. Pas de flottement décoratif, pas de zoom lent permanent.
- Les sorties sont 40 à 50 % plus courtes que les entrées. Varier les entrées d'une scène à l'autre.
- Rien d'immobile plus de 0,7 s hors lecture : relancer l'œil avec `onde()` ou une action utile.
- Interdits : diapositives qui se succèdent, fondus enchaînés génériques, même entrée répétée, texte minuscule.

## Références

`charte.md`, `composants.md`, `transitions.md`, `storyboards.md`, `scripts.md`, `narration.md`, `sous-titres.md`, `rendu.md`, `controle-qualite.md`, dans `references/`.
