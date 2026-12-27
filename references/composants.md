# Bibliothèque de composants (`kit/kit.mjs`)
Un film exporte un objet `Film` : un arbre d'éléments, des pistes d'animation et des dessins calculés pour un instant `t`. Même `t`, même image : le rendu est reproductible.

| Composant | Usage |
|---|---|
| `world(id,couleur)` | fond plein cadre d'une scène |
| `line(id,texte,x,y,l,taille,couleur)` | titre masqué, animé par `up` / `out` |
| `txt`, `bar`, `card` | texte courant, trait de texte fictif, carte |
| `windowFrame(id,x,y,l,h,…)` | fenêtre d'application neutre |
| `check`, `cross`, `cursor`, `orb` | coche et croix dessinées, curseur, bille ambre |
| `svg`, `path`, `shape`, `canvas` | tracé animable, forme pleine, dessin libre |

Ancrage à la voix : `F.w('mot',n)` (n-ième occurrence, à partir de 0), `F.l('phrase').s` et `.e`.

| Geste | Effet |
|---|---|
| `up`, `out` | titre qui monte, titre qui sort |
| `pop`, `slide`, `leave`, `show`, `hide` | apparition à ressort, entrée et sortie latérales, bascule |
| `press`, `click`, `tick`, `draw` | appui, clic, coche, tracé |
| `move` | trajectoire courbe si les deux axes ont des accélérations différentes |
| `text(id,fn)`, `canvas(id,fn)` | texte ou dessin fonction du temps |
| `fx(type,t,…)` | bruitage : whoosh, pop, click, ding, keys, roll, buzz |
| `k(id,prop,t0,t1,de,vers,courbe)` | piste libre |
| `cta(t0,ligne1,ligne2,origine,options)` | scène de fin commune, à placer en dernier |
| `onde(position,tête,largeur)` | onde qui relance un état tenu |

Propriétés : x, y, yp (%), r, s, sx, sy, o, l, t, w, h, br, bg, co, do (tracé), cr/cx/cy (masque rond).
Courbes : p3o, p4o pour entrer, p3i pour sortir, p2io et p3io pour se déplacer, back pour ce qui se pose, lin pour les bascules.

Pièges connus : `w()` compare le début du mot sans accent ni ponctuation, donc « compétence » trouve aussi « compétences » ; `cta()` réserve les identifiants `ct*`, `wm*`, `orb` et `cu` ; ce qui revient après `leave` doit repasser par `show`.
