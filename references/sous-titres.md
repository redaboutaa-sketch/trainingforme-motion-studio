# Sous-titres dynamiques
- Produits automatiquement depuis `timing.json` : quatre mots et 25 signes au plus, coupés aux respirations.
- Mot dit en couleur, mots passés pleins, mots à venir atténués (contraste supérieur à 3).
- 58 px, une ligne, `capY` 1128 par défaut. Le remonter (450 à 566) quand le visuel occupe le bas ; la signature le ramène à 1128.
- Teintes : `''` sur crème, `'dk'` sur nuit, `'bl'` sur bleu, `'am'` sur ambre, déclarées dans `F.o.tones` avec l'instant du changement de fond.
- Écart avec la voix : 100 ms en moyenne au plus.
- Textes utiles entre y 288 et 1248 ; en dessous, seulement de l'illustration, car les applications y posent leurs boutons. Taille minimale 28 px.
