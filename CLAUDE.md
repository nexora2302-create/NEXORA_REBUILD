# Mémoire du projet NEXORA

Fichier de contexte pour les sessions Claude. Mis à jour le 26 décembre 2026.

## Le studio

- Studio créatif basé au Bénin (Cotonou), trois associés sans hiérarchie, issus de l'audiovisuel de terrain.
- Trois pôles : communication visuelle et audiovisuel (dont prestation événementielle : son, projection, captation, location de matériel), motion design, création de sites web. Le brand design est transversal, ce n'est pas un quatrième pôle.
- Cible : particuliers, PME, événementiel, institutions, et surtout l'international. Positionnement premium accessible.
- Ne jamais citer de nom, prénom ou rôle individuel des associés dans un livrable. Pas de section « à propos » ni « équipe » pour l'instant.

## Règles de travail (demandées par l'utilisateur)

- Répondre en français. Pas de tirets cadratins dans les textes.
- Ne jamais inventer de clients, témoignages, chiffres ou projets.
- Ne jamais pousser en production (`main`) sans validation explicite.
- Ne jamais prétendre qu'un fichier a été déposé (Drive) ou qu'un nom/domaine est disponible sans confirmation réelle.
- Tester le responsive (390, 768/1024, 1440, 1920 px) et vérifier visuellement avant de livrer.
- Pas de rendu « site fait par IA » : design soigné, animé, pas de gabarit générique.

## Technique

- Dépôt : `nexora2302-create/NEXORA_REBUILD`. Branche de travail : `claude/nexora-rebuild-base`, poussée sur `main` uniquement sur demande.
- Site : `NEXORA-REBUILD/02_NEXORA_WORKING` (Next.js 16, React 19, Tailwind v4, three.js). URL : https://nexoraa-nu.vercel.app. **Déploiement (précisé le 26 nov. 2026)** : le site en ligne vient du compte Vercel personnel de l'utilisateur, relié à un dépôt GitHub personnel (pas à `nexora2302-create/NEXORA_REBUILD`). L'utilisateur recopie à la main les fichiers du dépôt de la boîte dans ce dépôt personnel, depuis un PC. Un push sur `main` ne met donc pas le site en ligne à jour. Autre voie possible : jeton Vercel enregistré sur l'environnement (hôte api.vercel.com) et `vercel deploy --prod` depuis `02_NEXORA_WORKING`.
- Composants principaux dans `components/nexora/` : `hero.tsx` + `nx-scene.ts` (sculpture 3D du X, affiche WebP de repli, 3D seulement avec vraie carte graphique), `manifesto.tsx` (Studio), `expertises.tsx` + `stack-cards.tsx`, `work.tsx` (galerie zoom), `method.tsx` (panneaux), `header.tsx` (barre toujours visible), `contact.tsx`, page `/realisations`.
- Reste à faire côté utilisateur : variable `NEXT_PUBLIC_FORM_ENDPOINT` dans Vercel ; activer Vercel Web Analytics ou retirer le composant.

## Marque : historique des décisions

- Identité actuelle en ligne (« Braise ») : encre #0D0C0B, os #ECE5D8, braise #FF4A1C ; Archivo largeur 125 graisse 900 ; logo NX. Brand book v1 dans `NEXORA-BRAND/01` à `05`.
- Logo : exploration dans `NEXORA-BRAND/06-LOGO-EXPLORATION`. Pistes Courbe, Décalage, Entrelacs. **Entrelacs retenu** (deux rubans tordus en X, prolongement du hero 3D), animation : arrivée du fond puis tour sur l'axe vertical. Pas encore intégré au site.
- Atelier de marque (4 directions de couleurs, logo Entrelacs) : `NEXORA-BRAND/07-REBRANDING/atelier-4-directions.html`. Recommandation : **Indigo** (nuit indigo, indigo, coton, braise conservée pour l'action ; Gloock + Archivo). Non validé.
  - Correction demandée et non terminée : le X (symbole) n'est pas centré dans le mot NEXORA de l'atelier ; recadrer le symbole sur sa forme réelle (boîte ~215–983 × 273–927 dans le repère 1200) et l'espacer comme une lettre.
- Rebranding complet (nouveau nom) : `NEXORA-BRAND/07-REBRANDING/rebrand-3-propositions.html` (Volta, Sillage, Avant ; « Next Studio » écarté) et `volta-identite-et-maquette.html` (identité complète + maquette d'accueil clair/sombre). **Recommandation : Volta**, tagline « On met le courant. / We switch brands on. », symbole à trois faisceaux en V. **En attente de décision des associés.**
  - Domaines testés (RDAP, 9 nov. 2026) : .com et .studio exacts des trois noms pris ; thevoltastudio.com, maisonvolta.com, maisonvolta.studio libres à cette date. Restent à vérifier par l'utilisateur : .bj, réseaux sociaux, OAPI/WIPO/EUIPO/INPI/USPTO (classes 35, 41, 42), sens en fon, yoruba, espagnol, portugais, arabe.
- **Audit v2 (10 nov. 2026) : Volta abandonné, recommandation STROBE.** Fichiers dans `NEXORA-BRAND/07-REBRANDING/v2/` (`Volta_v2_audit.html`, `Volta_v2_identité_et_site.html`, sources Python/CSS/JS dans `v2/sources/`, générer avec `python3 audit.py` et `python3 site.py`).
  - Raison : au moins six studios de design s'appellent déjà Volta (Porto, Berne, Utrecht, Anvers, Sheffield, Toronto/Québec) ; Haute-Volta coloniale ; volta.design pris. Écartés aussi : Takt (agence Vancouver), Gobo (Studio Gobo, Brighton). Alternative francophone : Raccord.
  - Strobe : concept « le flash qui fige le mouvement, l'image qui reste ». Domaine principal visé strobe.design (RDAP registre 404 = libre le 10 nov. 2026), thisisstrobe.com et strobe-studio.com libres ; strobe.com/.studio/.co pris ; strobe.bj sans délégation DNS (à vérifier). Compte visé @strobe.design (non vérifié).
  - Logo : disque décalé (disque coupé à l'horizontale, moitiés glissées de 17 % du diamètre, forme un S), sert de O dans le logotype (Anybody 900, wdth 100). Version animée : mot en trois bandes qui se calent au flash.
  - Slogans : maîtresse « Ça marque. / Burned in. » ; pôles : « Pas de deuxième prise. / No second takes. », « Chaque image frappe. / Every frame hits. », « Vite chargé, dur à oublier. / Loads fast. Lands hard. » ; CTA « On tourne ? / Ready to roll? », bouton « Envoyer le brief ».
  - Identité : noir salle #0B0C0E, blanc flash #F3F5F2, xénon #22E1FF (jamais en texte sur blanc), xénon profond #006F84 (texte en clair) ; Anybody + Schibsted Grotesk (+ Martian Mono pour les données). Motion « le flash » 900 ms (dérive, charge, flash unique, rémanence), max 3 flashs/s. Signature sonore 1,5 s (charge, clac + coup sourd, quinte qui s'éteint), prototype Web Audio.
  - **En attente de décision des associés.** Rien n'est intégré au site.
- **Nom v3 (10 nov. 2026) : recommandation RHYTHMOS** (Strobe = plan B ; « 911 Studio » écarté). Brief modifié par l'utilisateur : poids des pôles = motion design, identité/communication visuelle, web d'abord ; audiovisuel au second plan ; nom à sens profond (langues anciennes), slogans longs + version courte, logo à idée cachée, son = bonus. Fichiers dans `NEXORA-BRAND/07-REBRANDING/v3/` (`propositions_nom_v3.html`, `identité_et_site_rhythmos.html`, sources `v3/sources/` : `props.py`, `site3.py`, `marks3.py`).
  - Rhythmos (grec ῥυθμός) : avant « rythme », voulait dire « forme », la forme d'une chose qui bouge (Benveniste 1951 ; Aristote, Métaphysique 985b : Démocrite, « A diffère de N par la forme »). Logo : R = Ρ grec (rhô) + jambe détachée qui « fait un pas » ; logotype Mona Sans 800 en mètre (larges 125 / étroites 75, fin d'hexamètre). Couleur kyanos #2340D8 (clair #6E86FF en sombre), plâtre #F2F3F5, encre #121214 ; Mona Sans + Newsreader italique. Motion : forme / ordre / position, 100 BPM. Son : le dactyle (la, mi, mi, la).
  - Signature : « Avant de dire « rythme », rhythmos voulait dire « forme »… Nous dessinons des marques qui bougent sans jamais perdre la leur. » Courte : « Garder la forme. / In motion. In shape. »
  - Domaines (RDAP registre, 10 nov. 2026) : rhythmos.studio, rhythmos.design, rhythmosstudio.com libres ; rhythmos.com pris (société d'analyse énergétique, risque classe 42), rhythmos.co pris (conseil aux églises). Compte visé @rhythmos.studio (non vérifié).
  - Autres planches : Roshem (hébreu רֹשֶׁם, empreinte ; sceau et empreinte en miroir ; risque politique Golfe) et Àmì (yoruba, signe ; accents = àmì ohùn ; AMI Paris). Tons yoruba de l'exemple ọkọ à faire valider par un locuteur ; fon/goun non couverts.
  - **En attente de décision des associés.**
- **Nom v4 (10 nov. 2026) : recommandation KERAIA** (l'utilisateur n'a « rien ressenti » avec Strobe ni Rhythmos ; il veut une lecture publique moderne + une lecture cachée biblique, type ICHTHYS, pas trop connue). Fichier unique `NEXORA-BRAND/07-REBRANDING/v4/nom_v4_keraia.html` (sources `v4/sources/nom4.py`, `marks4.py`). Identité complète et site NON construits : l'utilisateur valide d'abord le nom.
  - κεραία : « petite corne » ; le trait d'une lettre (Mt 5:18 « pas un iota, pas un trait » ; Lc 16:17) ; « antenne » en grec moderne. Lecture cachée : la corne d'huile de l'onction de David (1 S 16:13, « τὸ κέρας τοῦ ἐλαίου » dans la Septante ; qeren en hébreu), 1 S 2:10, Jos 6:5, Lc 1:69. Phrase privée : « Lève-toi, oins-le, car c'est lui » (1 S 16:12).
  - Logo : un i dont le point est une petite corne inclinée qui « verse » sur la tige (iota + keraia ; lu aussi comme micro sur pied, antenne). Logotype « keraia » en minuscules, Gloock. Couleur pourpre #6B1D52 (clair #D592BE en sombre), lin #F4F4F1, encre #141215 ; Gloock + Hanken Grotesk.
  - Slogans : longue « En grec, keraia, c'est le plus petit trait d'une lettre, et c'est l'antenne qui porte une voix au loin… » ; courte « Jusqu'au dernier trait. / Down to the last stroke. » ; campagne « C'est lui. / This is the one. »
  - Finalistes : Effata (Mc 7:34-37 ; connu du rite catholique), Mahir (Pr 22:29 ; prénom courant, domaines pris). Écartés notables : Qeren (« Karen », Keren Kayemet), Betsalel (Académie Bezalel), Tav (X de Twitter, TAV), Chotam (khatam en arabe), Ramkol.
  - Domaines (RDAP, 10 nov. 2026) : keraia.studio, keraia.design, keraiastudio.com libres ; keraia.com et keraia.gr pris. À vérifier : .bj, comptes, marques, hellénophone, arabophone (proximité « karāhiya »), locuteurs fon/yoruba.

- **DÉCISION (13 nov. 2026) : le nom est STROBE.** Ne plus rouvrir le débat du nom. Identité v2 dans `NEXORA-BRAND/07-REBRANDING/v5-strobe/` (`Strobe_v2_identité.html`, `Strobe_v2_logos_animés.html`, sources `v5-strobe/sources/` : `marks5.py`, `ident.py`, `anim.py`, `anim.js`).
  - Sens : le stroboscope (strobos « tourbillon » + skopein « regarder ») ; disques stroboscopiques de Plateau et Stampfer (fin 1832, début 1833, brevet Stampfer 7 mai 1833) ; Muybridge 1878 ; Marey ; Edgerton (MIT, vers 1931). Idée : arrêter le mouvement pour le faire voir, puis l'enchaîner pour lui donner vie. Fusil de Marey 1882 : à vérifier.
  - Logo v2 : « disque à fente » (disque r 36,5, fente horizontale 6,6 = 9 % du diamètre, moitiés décalées de ± 5,6) ; vit seul en icône ; le O du logotype est un anneau fendu (Anybody 800, largeur 112,5, crénage fait main). Écho et chronophotographie = dispositifs, pas logos. Favicon : fente 12, décalage 8, r 40.
  - Palette recommandée B « Révélateur » : chambre noire #0F0F11 (60), ambre #FFAE42 (10, jamais en texte sur clair), ambre brûlé #7A4205 (texte sur clair), nuances argentique #1A1A1D → #E8E6E0 (30), plaque #F1F1EE. Palette A (xénon pâle #9AE3EE) non retenue.
  - Typo : Anybody 800 (112,5) + Schibsted Grotesk + Martian Mono. Slogans : « Ça marque. / Burned in. » gardé ; ligne parallèle « L'arrêt, puis la vie. / Still. Then alive. ».
  - Motion : 12 i/s (images tenues) puis fluide après l'arrêt ; aucun flash. 6 logos animés (révélation 2,2 s avec clac sonore à 0,90 s, boucle 2,4 s, transition 0,6 s, carte de fin 4 s, avatar 0,8 s, chargement 1 s/tour).
  - Domaine visé strobe.design : re-vérifié libre le 13 nov. 2026 (RDAP registre 404).

## Catalogue et réalisations (24 nov. 2026)

- Pour le catalogue, l'utilisateur garde le nom **NEXORA** (identité « Braise »), en français, motion design et sites web seulement : pas d'audiovisuel ni d'identité visuelle pour l'instant, pas d'offre non tranchée.
- PDF : `NEXORA-BRAND/08-CATALOGUE/NEXORA-Studio-Catalogue-2026.pdf` (15 pages 16:9, passé en NEXORA Studio le 26 nov. 2026 : logo en tracés lus dans `13-NEXORA-STUDIO/sources/logo.json`, titres Unbounded, accents Mr Dafoe, captures du nouveau site). Sources : `08-CATALOGUE/sources/catalogue.py` + `catalogue.css` puis `node pdf.js [dossier_captures]` ; images dans `08-CATALOGUE/img/`.
- Projets réels (présentation NEXORA du 17 nov. 2026 et dépôt motion-design-brain) : INF (1 min 43), Mara Academy (1 min 59), CNSR Code de la route (9:16, 1 min 08), SIN NUNU (1 min 20), Blue'Ston Connect, Flore Djinou (série 16 jours d'activisme, sans image de visage), Aurélia (sans image). Web : site NEXORA, maquette AGIS Concept (en cours).
- Écartés faute de certitude : ADPME, Next Impact, STARFLOW. À confirmer par l'utilisateur.
- Prix : politique tarifaire 1.0 (prix recommandés), à confirmer. Contact : WhatsApp +229 01 51 33 74 15 et le site ; pas d'e-mail contenant un nom d'associé.
- Site : `lib/projects.ts` contient les 7 projets réels (5 motion, 2 web), filtres Motion design / Sites web. Flore Djinou laissée de côté pour l'instant (visage), décision de l'utilisateur.
- Portfolio = page `/realisations` du site (recommandé à l'utilisateur, pas de lien séparé) ; le PDF sert à l'envoi.
- Page `/realisations` (25 nov. 2026) : chaque vidéo a un extrait muet en boucle (lancé seulement à l'écran, coupé si animations réduites ou économie de données), une pastille « Lecture » qui suit le pointeur, 3 images fixes et la vidéo complète dans un lecteur plein écran (`film-dialog.tsx`, chargé au clic). Sites : vidéo de défilement dans un cadre de navigateur. Composants `loop-video.tsx`, `film-dialog.tsx`, `projects-index.tsx`.
- Fichiers : affiches `public/work/<slug>-affiche.webp` (changer le nom si l'image change, à cause des caches), images `<slug>-1..3.webp`, vidéos `public/work/video/` (extraits 0,2 à 1 Mo, vidéos complètes 7 à 18,5 Mo, 1080p, AAC). Vidéos sources dans le Drive (partagés par lien).
- Vidéos de défilement : `NEXORA-BRAND/08-CATALOGUE/sources/scrollrec.js` (capture image par image en temps virtuel, sans saccade).
- Vocabulaire : l'utilisateur veut « vidéo », jamais « film » (bouton « Voir la vidéo », « Vidéo de marque », « Vidéo explicative illustrée »…). Fichiers complets : `public/work/video/<slug>-video.mp4`.
- Sécurité (25 nov. 2026) : Next.js 16.4.3 → 16.4.6 (failles corrigées à partir de 16.4.5) ; surcharges pnpm dans `pnpm-workspace.yaml` pour nanoid, browserslist, source-map-js, baseline-browser-mapping. `pnpm audit` : aucune faille connue. Poussé sur `main` à la demande de l'utilisateur.

## Nouvelle piste de nom (26 nov. 2026, remplace Strobe si validée)

- L'utilisateur propose **NEXORA Studio** (NEXORA en typo forte mais moins lourde que l'Archivo 125/900 actuelle, type Impact ou Unbounded ; « Studio » en écriture calligraphique ou dessinée, comme les titres de montage) ou **Next Studio** écrit **Nextudio** (le T de NEXT sert aussi à studio ; « le studio de demain »). Couleurs Braise gardées ; typo et DA actuelles rejetées (« fait IA »). Ne rien appliquer au site avant validation.
- Planche : https://claude.ai/artifact/RjQ2FzrFPTvZWTt1odANy1 (A Unbounded + Mr Dafoe, B Anton + Mrs Saint Delafield, C Michroma + Yellowtail, D NEXT + « udio » manuscrit, E « nextudio » au t braise, mises en situation de A et D).
- Noms (recherche web 26 nov. 2026) : « Nexora Studio » déjà utilisé (agence au Kosovo sur nexora.studio, modèles Framer, Wix, Webflow) ; « Nextudio » sans résultat ; « NextStudio » = logiciel de musique libre. Marques non vérifiées.

## DÉCISION (26 nov. 2026) : NEXORA Studio, appliqué au site (branche de travail)

- Après les pistes Next Studio / Nextudio (dossiers `NEXORA-BRAND/09` à `12`, jugées pas assez fortes), l'utilisateur part sur **NEXORA Studio**. Remplace Strobe.
- Logo : NEXORA en Unbounded 700 avec un **E redessiné** (fût droit : l'E de l'Unbounded a un fût pincé, l'utilisateur l'a remarqué) + « Studio » manuscrit Mr Dafoe en braise, posé à plat, sans rotation, qui recouvre le bas du mot. Tracés vectoriels générés par `NEXORA-BRAND/13-NEXORA-STUDIO/sources/gen.py` (polices téléchargées depuis Google Fonts, positions mesurées dans le navigateur). Fichiers : `nexora-studio-sombre.svg`, `-clair.svg`, `-braise.svg`, `icon.svg`.
- Favicon : N de l'Unbounded + S manuscrit de « Studio » en braise qui traverse le N, sur carré encre (`public/icon.svg`, `public/apple-icon.png`). Image de partage `public/og.png`.
- Site : `components/nexora/logo.tsx` (tracés), polices dans `app/layout.tsx` (Archivo pour le texte, Unbounded pour les titres via `--font-unbounded`, Mr Dafoe pour les accents via `font-serif`), utilitaires `t-section`, `t-card`, `t-lead`, `t-wordmark`, `t-lead-hero`, `font-wide` passés en Unbounded dans `app/globals.css`, graisses allégées (700). Hero : sculpture 3D du X **gardée**, E redessiné (`HeroE`), « Studio » manuscrit qui s'écrit après les lettres (`.hero-studio`). Accents (mot qui change, titres d'expertises, « Mettons-le en mouvement. ») en Mr Dafoe sans italique ; adresses e-mail en Unbounded. Nom « NEXORA Studio » dans les métadonnées, le pied de page, les aria-label, la page Réalisations.
- Vérifié à 390, 1024, 1440, 1920 px. Poussé sur `main` le 26 nov. 2026 à la demande de l'utilisateur (commit 0f36463). Catalogue passé en NEXORA Studio ; projet « NEXORA Studio » de la page Réalisations refait (affiche `nexora-affiche-v2.webp`, vidéo `site-nexora-v2.mp4`). L'utilisateur valide cette DA (« on garde cette DA-là »). « nexora.studio » est pris par une agence au Kosovo : l'utilisateur juge que ce n'est pas grave (26 nov. 2026), ne plus insister.
- Brand book v2 (26 nov. 2026) : `NEXORA-BRAND/01-BRAND-BOOK/NEXORA-Studio-Brand-Book-v2.pdf` (25 pages 16:9) et `.md` ; v1 dans `archive-v1/`. Sources `01-BRAND-BOOK/sources-v2/` : `assets.py` + `raster.js` (logos SVG/PNG et favicons dans `02-LOGO-BRAND-ASSETS`), `bb.py` + `bb.css` + `pdf.js` (PDF), `planches.js` (PNG dans `03-COLOR-PALETTE-TYPOGRAPHY`). Tokens v2 dans `05-DESIGN-TOKENS-SOURCE-FILES` (v1 archivée), Design System passé en v2.0. Règles clés : Unbounded 600/700 (jamais 900), Mr Dafoe un à quatre mots, une fois par composition, à plat, jamais en capitales ; sur os, « Studio » en braise profonde ; sur braise, tout en encre (Studio os seulement en grand format) ; zone libre = moitié de la hauteur des capitales ; taille min. 120 px / 30 mm, en dessous symbole N + S.

## Refonte mobile et coordonnées (26 déc. 2026, branche de travail)

- Coordonnées données par l'utilisateur : e-mail **nexora2302@gmail.com**, WhatsApp **+229 01 51 33 74 15** (lien wa.me/2290151337415, format béninois à 10 chiffres). Une seule source : `components/nexora/contact-info.ts`. L'ancienne adresse bonjour@nexora.bj est retirée partout.
- Mobile et tablette (< 1024 px) repensés à part, la version PC (≥ 1024 px) est inchangée sauf le bloc contact (boutons WhatsApp et e-mail) et le pied de page.
- Un geste de scroll différent par section, piloté par `scroll-driver.tsx` (variables `--sp` et `--sl`, effets dans `globals.css`, bloc « Mobile et tablette ») : hero avec « Studio » sur sa propre ligne sous ORA ; bandeau qui suit la vitesse et le sens du scroll ; principes du Studio qui se remplissent d'encre ; expertises en bandes pleine largeur dont le grand mot glisse et dont le visuel s'ouvre depuis le centre ; réalisations : zoom gardé ; méthode en frise dont le trait braise se dessine ; contact dont l'aplat braise s'élargit jusqu'aux bords.
- Plus de cartes ni de pastilles sur mobile. Logo compact (« Studio » descendu sous la ligne de base) dans la barre et le pied de page sur mobile. Bouton Menu en pastille, menu plein écran jusqu'à 1023 px.
- Skills « taste » et « Kowalski » demandés par l'utilisateur : non installés dans la session ; principes appliqués de mémoire (retour tactile au toucher, courbes de sortie, durées courtes).

## Méthode web (27 déc. 2026, liaison le 28 déc. 2026)

- Skill **website-crafter** (notre façon de faire un site, réunit frontend-design, impeccable, taste et Emil Kowalski, avec les leçons de NEXORA, AGIS, EDS, Conférence Périnatalité, STARFLOW, SIN NUNU) : dépôt privé `nexora2302-create/motion-design-brain`, branche **`website-crafting-brain`**, dossier `.claude/skills/website-crafter` (ajouter le dépôt avec add_repo). Le charger pour tout travail sur le site.
- **Liaison avec Crafting Brain (28 déc. 2026)** : cette discussion ne modifie pas le skill elle-même. Après chaque retour de l'utilisateur, livraison ou erreur corrigée qui apprend quelque chose de réutilisable, envoyer un brief à la discussion « Crafting Brain » (session_01JVKjy7ZmCQNM28z98YeuTg) avec l'outil send_message : titre « LEÇONS POUR LE SKILL (NEXORA) », puis en puces : ce que l'utilisateur a dit (mot pour mot si possible), la règle à retenir, l'erreur à ne plus refaire, où c'est visible dans le site. Quand Crafting Brain annonce que le skill a changé, relire le skill depuis la branche `website-crafting-brain`.

## Drive (26 nov. 2026)

- Dossier racine « NEXORA — BRAND IDENTITY & DESIGN SYSTEM » (id 1439xiZDyyL_XJ0e1h79ZCx19vn7u9tWJ), privé : seul le compte de l'utilisateur y a accès (vérifié le 26 nov. 2026), rien n'est partagé avec les associés.
- Identité v2 : dossier « NEXORA Studio, identité v2 (26 nov. 2026) » (id 1C8cg7VCAvJmJ5cxA2T-Ph5rGIqTI-1tQ) : 01 Brand book (PDF + Google Doc), 02 Logos et favicons (SVG, PNG 2048, favicons), 03 Planches, 04 Design system et tokens (Google Doc + css, json, logo.tsx), 05 Catalogue. 50 fichiers déposés et confirmés par le Drive.
- Fiche « 00 À LIRE D'ABORD : NEXORA Studio (26 nov. 2026) » (Google Doc, à la racine) : décision, stratégie de marque en bref, règles, où trouver quoi. Les dossiers v1 d'octobre (01 à 04 et NEXORA-BRAND) y sont signalés comme dépassés.

## Artefacts publiés (privés, compte de l'utilisateur)

- Planche logo : https://claude.ai/artifact/SsBfugxB9n33WY8H44C9yo
- Atelier 4 directions : https://claude.ai/artifact/CTrTexL7UF3dQzfMrE2BZU
- Rebranding 3 propositions : https://claude.ai/artifact/8JhJxGKmC5z2rK4f55k8pJ
- Identité Volta + maquette : https://claude.ai/artifact/F2bvJF72i1eu61WpWSPGj7
- Audit v2 (Volta → Strobe) : https://claude.ai/artifact/KjG6PnY4nG3A2hoHEvGdGX
- Identité Strobe + maquette du site : https://claude.ai/artifact/CLyyn7L7bPa7hNubkHJMpj
- Propositions de nom v3 : https://claude.ai/artifact/UP5iJ6DBqS5RRkRChtpHkK
- Identité Rhythmos + maquette du site : https://claude.ai/artifact/Je7ZA4EwjgrjrekBUE44fY
- Nom v4 Keraia : https://claude.ai/artifact/RuVE6f8coVCJgngHArSgUo
- Strobe v2, identité : https://claude.ai/artifact/Eww6RbDgLDRiNCAGygo39E
- Strobe v2, logos animés : https://claude.ai/artifact/EGmpeLNWCiun9dY3GQYj3L

## Prochaines étapes probables

1. Mettre le site en ligne à jour : soit l'utilisateur recopie `main` dans son dépôt personnel depuis un PC, soit un jeton Vercel permet de déployer d'ici. Solution durable : relier le projet Vercel directement à `nexora2302-create/NEXORA_REBUILD` (dossier racine `NEXORA-REBUILD/02_NEXORA_WORKING`).
2. Partager le dossier Drive avec les associés (l'utilisateur donne les adresses ou partage lui-même).
3. Questions ouvertes : adresse e-mail générique, ADPME / Next Impact, prix définitifs du catalogue.
