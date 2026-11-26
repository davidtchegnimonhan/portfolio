# Audit : corriger le portfolio sans inventer

L’audit confirme que le portfolio Next.js 16 existant est techniquement bilingue, éditable via Supabase et structuré autour de composants conservables, mais son récit éditorial mélange encore des faits vérifiés, des déclarations reprises du dépôt et des ambitions présentées comme des acquis. Les corrections les plus urgentes sont datées ou vérifiables : la certification OPSWAT est expirée depuis le 24 octobre 2026, le CV et le site divergent sur Tek1, SOC-Lite est décrit avec Nginx alors que son propre README classe Nginx dans la roadmap v1.0, et deux adresses e-mail ainsi que deux identifiants Hack The Box coexistent sans explication. Le dépôt GitHub public du compte `davidtchegnimonhan` contient six dépôts, dont `soc-lite`, `portfolio` et `HTB-Writeups` sont réellement vérifiés en ligne ; aucun dépôt public vérifié n’existe pour GANSINU, IT’S, VARTLAB, MLC/My English Hub ou Market Options Center. Aucune démo publique de SOC-Lite n’est confirmée : le README ne documente qu’un accès local `http://localhost:5000`. La règle la plus sûre est donc de conserver tous les projets, de réduire les affirmations non prouvées, de marquer les faits absents comme `à confirmer` et de ne jamais inventer de lien, de date, de rôle ou de technologie. Ce rapport s’arrête volontairement aux phases A et B : aucune correction n’a été appliquée au projet, aucun test n’a été exécuté sur des modifications éditoriales, et la phase C reste conditionnée à votre validation.

## Phase A : les preuves séparent les faits des angles morts

Le périmètre de cette synthèse est le working tree lu le 26 novembre 2026, sans modification des fichiers source du projet. Les quatre notes intégrales ont été lues dans le dossier exact `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage/research_notes/Audit éditorial portfolio David/` : `creations_ecriture_certifications.md`, `depots_github.md`, `identite_et_traductions.md` et `projets_locaux.md`. Les chemins source ci-dessous sont relatifs à la racine exacte `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage`. Les statuts sont volontairement stricts : **CONFIRMED** signifie soit une présence effective dans le dépôt local, soit une vérification en ligne explicitement rapportée par les notes ; **MISSING** signifie qu’aucune preuve locale ou externe consultée ne permet d’affirmer le fait ; **CONTRADICTORY** signifie que deux preuves divergentes coexistent ; **UNVERIFIED** signifie qu’une chaîne ou une affirmation existe mais que son contenu, sa disponibilité ou son attribution n’a pas été vérifié. Cette distinction est plus importante que le style : une phrase élégante qui invente un résultat est une erreur éditoriale.

Voici des extraits verbatim des notes, cités avec leur chemin exact et leurs numéros de ligne, pour que chaque arbitrage puisse être remonté à sa source :

> « Périmètre : le dépôt local `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage` est la source principale auditée. Une consultation ciblée du dépôt frère `../portfolio/` (ancien site, hors dépôt Next.js 16) a été faite uniquement pour repérer des contradictions éditoriales. Aucun fichier source n'a été modifié. » — `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage/research_notes/Audit éditorial portfolio David/identite_et_traductions.md:3`

> « La version Next.js 16 affiche huit cartes projet définies dans `src/content/data.ts`, rendues par `ProjectsPreview`/`ProjectsExplorer`, avec des textes bilingues dans `src/i18n/dictionaries/fr.ts` et `en.ts`. Aucun dépôt source de ces huit projets n'est présent dans les deux racines locales examinées » — `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage/research_notes/Audit éditorial portfolio David/projets_locaux.md:5-7`

> « La page de profil affiche « Repositories 6 » et l’API publique renvoie exactement six dépôts publics ; aucun dépôt nommé GANSINU, VARTLAB, My English Hub, IT'S ou Market Options Center n’apparaît dans cette énumération. » — `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage/research_notes/Audit éditorial portfolio David/depots_github.md:7`

> « Le README contient une contradiction interne à signaler : la section Features annonce `Parse Apache/Nginx logs instantly`, tandis que la roadmap `v0.5 (Current)` ne liste que `Apache log parser` et place `Nginx log support` dans `v1.0 (Next Month)` » — `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage/research_notes/Audit éditorial portfolio David/depots_github.md:68`

> « certificat OPSWAT `expires_on = 2026-10-24`, soit une date passée au 2026-11-26 ; le composant affiche toujours le libellé « Valide jusqu’au » / « Valid until » sans distinction, alors que le CV écrit « expirée/expired ». » — `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage/research_notes/Audit éditorial portfolio David/creations_ecriture_certifications.md:85`

> « Le style le plus générique concerne les descriptions d'entreprise et les ambitions (`« solutions numériques innovantes »`, `« écosystème d’innovation »`, `« distribution à l’international »`). Les affirmations les plus précises (`20+ unit tests`, `pitch investisseur`, `premières ventes`, `données réelles`) sont justement celles qui n'ont aucune preuve locale. » — `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage/research_notes/Audit éditorial portfolio David/identite_et_traductions.md:190`

> « Aucun accès à l'instance Supabase de production : impossible de dire si les données actuellement servies diffèrent des défauts TS/SQL. » — `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage/research_notes/Audit éditorial portfolio David/creations_ecriture_certifications.md:43`

> « Une rédaction sûre consiste à distinguer trois niveaux : fait de code localement vérifiable, déclaration éditoriale locale, et ambition future. La plupart des cartes actuelles mélangent ces niveaux. » — `/home/tchegnimonhan-david/Downloads/david-tchegnimonhan-portfolio-v2/portfolio-onepage/research_notes/Audit éditorial portfolio David/projets_locaux.md:173`

Le registre des statuts donne une lecture immédiate de ce qui peut être publié sans attendre et de ce qui doit rester en suspens. **CONFIRMED localement** : les dictionnaires FR/EN existent et typent la structure (`src/i18n/dictionaries/fr.ts:13-355`, `src/i18n/dictionaries/en.ts:1-342`) ; les huit cartes projet sont définies dans `src/content/data.ts:158-202` ; les deux certifications, dix événements, onze créations et six textes sont présents dans `src/content/fallback.ts:10-317` ; le CV FR/EN est défini dans `src/content/cv.ts:35-253`. **CONFIRMED en ligne par les notes** : les six dépôts publics du profil GitHub et leurs métadonnées, dont `soc-lite`, `portfolio` et `HTB-Writeups` ([API GitHub](https://api.github.com/users/davidtchegnimonhan/repos), [profil](https://github.com/davidtchegnimonhan)). **MISSING** : date de création d’IT’S, handle HTB unifié, adresse e-mail canonique, dépôts de GANSINU/VARTLAB/ALTYD/IT’S/MLC/MOC/Zappy/GéoEmploi/Dashboard/Chocolatine, démonstration publique de SOC-Lite, preuves de ventes ALTYD, preuves des `20+ tests`, du pitch investisseur et des métriques `100 %`. **CONTRADICTORY** : OPSWAT expirée mais affichée comme « Valide jusqu’au », Tek1 « 2024–2025 » sur le site contre « depuis septembre 2024 » dans le CV, SOC-Lite Apache/Nginx contre la roadmap v0.5/v1.0, ALTYD fondateur/cofondateur, IT’S/IT Sanctuary/IT’S Innovation Technologique Sanctuary, e-mails et HTB divergents, README « à venir » contre fallback complet. **UNVERIFIED** : accessibilité réelle des liens Credly, Medium, Instagram, Vercel et HTB non testée dans cette phase ; surcharge réelle de la base Supabase de production inconnue ; contenu des dépôts synchronisés non figé localement.

### Tableau de correction Phase A

| Élément | Problème constaté | Information vérifiée | Correction proposée |
| --- | --- | --- | --- |
| Identité et métadonnées | **CONTRADICTORY / MISSING** : le titre met « Entrepreneur, fondateur d’IT’S et d’ALTYD » devant l’identité d’étudiant ; `CEO` absent du code et de l’histoire Git. `src/i18n/dictionaries/fr.ts:15-17`, `en.ts:5-7` ; note `identite_et_traductions.md:228-232`, `creations_ecriture_certifications.md:154`. | **CONFIRMED** : hero `src/i18n/dictionaries/fr.ts:76`, `en.ts:65` ; notes `identite_et_traductions.md:43-48`. | AlignER meta sur l’étudiant Tek3, SOC et fondateur d’IT’S ; variante « Fondateur et CEO » uniquement marquée `à confirmer`. |
| Badge hero / Linux | **CONTRADICTORY** : « Cybersécurité · Linux · Réseaux » affiché, mais `Linux` absent de `SKILLS` et du CV. `fr.ts:72`, `en.ts:61`, `src/content/data.ts:64-108`, `cv.ts:106-113`. | **CONFIRMED localement** : listes de compétences visibles sans Linux. Note `identite_et_traductions.md:178,206,231`. | Remplacer par « Cybersécurité en formation · SOC · Réseaux » ; n’ajouter Linux que si l’utilisateur confirme un usage réel. |
| À propos / progression | **MISSING / générique** : « solutions numériques innovantes », lien causal « m’ont appris » et ambition internationale non étayés. `fr.ts:101-108`, `en.ts:90-97`. | **CONFIRMED** : identité étudiant, SOC-Lite prototype, fondateur IT’S. Note `identite_et_traductions.md:190-205`. | Réécrire selon « Comprendre les systèmes → Construire des solutions → Sécuriser les infrastructures », sans qualificatif d’expert. |
| SOC-Lite logs et maturité | **CONTRADICTORY** : site/CV disent Apache et Nginx ; README dit v0.5 avec Apache seulement et Nginx en v1.0. `fr.ts:83,178,215`, `en.ts:72,167,204`, `cv.ts:88,192` ; note `depots_github.md:66-92`. | **CONFIRMED en ligne** : dépôt Python MIT, `v0.5 (Current)`, dashboard local, Docker, README 14 tests et métriques non reproduites ([README SOC-Lite](https://github.com/davidtchegnimonhan/soc-lite/blob/main/README.md), [PROGRESS](https://github.com/davidtchegnimonhan/soc-lite/blob/main/PROGRESS.md)). | Écrire « prototype v0.5 », « Apache ; Nginx prévu », « démo locale documentée », sans 100 %, 10 000 logs/s ni 20+ tests. |
| SOC-Lite date | **CONTRADICTORY / MISSING** : CV dit « depuis janvier 2026 », le dépôt est créé le 12 février 2026 et `PROGRESS.md` commence le 15 février 2026. `cv.ts:87,191` ; note `depots_github.md:20,92`. | **CONFIRMED en ligne** : timestamps API et `PROGRESS.md`. | Remplacer par « depuis février 2026 » ou conserver janvier uniquement si une preuve est fournie. |
| IT’S nom et rôle | **CONTRADICTORY / MISSING** : `IT'S`, `IT Sanctuary`, `IT'S (Innovation Technologique Sanctuary)` ; organisation GitHub affichée « IT Sanctuuary » ; CEO non attesté. `data.ts:125,169-176`, `fr.ts:116-121`, `cv.ts:64-66` ; notes `projets_locaux.md:25,58-63`, `depots_github.md:26,134`. | **CONFIRMED** : fondateur, Cotonou, domaines dev/IA/cybersécurité ; organisation sans dépôt public ([organisation](https://github.com/itsanctuary), [API org](https://api.github.com/orgs/itsanctuary/repos)). | Harmoniser vers `IT'S (Innovation Technologique Sanctuary)` ; séparer entreprise, services, projets et ambitions ; CEO et domaines élargis `à confirmer`. |
| VARTLAB | **MISSING / CONTRADICTORY** : légende « livrés pour des clients » alors que le texte dit « je développe » et « à terme » ; stack complète sans dépôt. `fr.ts:122-127,206-210,231-235`, `data.ts:126-131,187-193`. | **CONFIRMED localement** : modules déclarés et données agricoles/parcelles prévues. Note `projets_locaux.md:27,74-83`. | Séparer « modules déclarés en cours » et « prévu » ; stack marquée `à confirmer` ; ne pas afficher de livraison client. |
| MLC et MOC | **CONTRADICTORY** : EN MOC ajoute « customer service company » et « deadlines that do not move » absents du FR. `fr.ts:128-139`, `en.ts:117-128`. | **CONFIRMED localement** : rôles, mois et stack PHP/MySQL/Tailwind/Figma. Notes `identite_et_traductions.md:235-237,255`. | Harmoniser FR/EN ; supprimer l’ajout anglais ; intitulé unique « Stagiaire développeur web / Web development intern ». |
| Tek1 | **CONTRADICTORY** : site « septembre 2024 – 2025 », CV « depuis septembre 2024 ». `fr.ts:148-152`, `en.ts:137-141`, `cv.ts:125-128,229-232`. | **CONFIRMED** : les deux formulations coexistent. Notes `creations_ecriture_certifications.md:34,156`. | Remplacer meta CV par `Cotonou · septembre 2024 – 2025` / `Cotonou · September 2024 – 2025`, date de fin précise `à confirmer`. |
| Password Generator / GANSINU | **MISSING** : `GANSINU` absent des fichiers et de l’API GitHub ; aucun dépôt attribuable. `data.ts:177-186`, `cv.ts:96-99` ; notes `projets_locaux.md:26,65-72`, `depots_github.md:133`. | **CONFIRMED** : titre `Password Generator`, C, article Medium déclaré, état « en cours d’évolution ». | Conserver la carte, ne pas écrire GANSINU comme nom avéré ; article `CONFIRMED localement`, statut en ligne `UNVERIFIED`. |
| ALTYD | **CONTRADICTORY / UNVERIFIED** : fondateur dans les meta, cofondateur dans l’ancien site ; « premières ventes » et expansion internationale sans preuve. `fr.ts:15-17,217-221`, `en.ts:5-7,206-210` ; note `projets_locaux.md:24,47-54`. | **CONFIRMED** : marque streetwear à Cotonou, canaux WhatsApp/Mobile Money déclarés. | Ajouter `à confirmer` au rôle et aux ventes ; ne pas présenter l’international comme acquis. |
| Zappy, GéoEmploi, Dashboard | **MISSING / CONTRADICTORY** : pas de dépôt ni rôle personnel ; noms/stack divergents entre versions. `data.ts:194-202`, `fr.ts:236-249` ; notes `projets_locaux.md:28-30,85-106,160-162`. | **CONFIRMED localement** : titres, codes et descriptions déclarés ; visuels = schémas. | Conserver les cartes ; descriptions courtes, rôle et dépôt `à confirmer`, libellé « Détails sur demande ». |
| Chocolatine | **MISSING** : présent dans le CV, absent de `PROJECTS`. `cv.ts:101-104,205-208` ; notes `creations_ecriture_certifications.md:35`, `projets_locaux.md:120`. | **CONFIRMED localement** : EPITECH novembre 2024, GitHub Actions déclarés. | Ne pas supprimer du CV ; ajouter aux projets seulement avec dépôt validé. |
| Certifications | **CONTRADICTORY** : OPSWAT expirée le 24 octobre 2026 affichée sans statut expiré ; lede « chaque certification se vérifie » non vérifié ici. `fallback.ts:24-47`, `fr.ts:287-294`, `Certifications.tsx:60-64`, `cv.ts:114-117`. | **CONFIRMED localement** : deux cartes, badges, PDF IBM et liens Credly ; note `creations_ecriture_certifications.md:85-87`. | Ajouter badge « Expirée le 24 octobre 2026 » ; lede « deux certifications déclarées, avec liens de vérification ». |
| Poèmes et seed | **CONTRADICTORY** : `La mangeoire` existe dans le fallback, pas dans le seed ; `writing.note` FR vide, EN partiel. `fallback.ts:296-316`, `fr.ts:297-311`, `en.ts:286-300` ; notes `creations_ecriture_certifications.md:27-28,84,109-110`. | **CONFIRMED localement** : tous les corps sont en français. | AlignER FR/EN : « Poèmes et textes écrits en français. » ; seed et fallback synchronisés après validation. |
| Créations | **MISSING** : 8 années sur 11 absentes, aucun champ description/commanditaire. `fallback.ts:10-22`, `src/lib/content.ts:7-15` ; note `creations_ecriture_certifications.md:25,89-90`. | **CONFIRMED** : 11 visuels existent et dimensions déclarées correspondent aux fichiers. | Ne pas inventer d’années ; lede neutre ; titres conservés tels quels sauf traduction officielle fournie. |
| Contact | **MISSING / CONTRADICTORY** : e-mail site Gmail, e-mail CV EPITECH ; HTB handle CV `@gargamell`, site « Profil public ». `data.ts:17-24`, `cv.ts:35-42`, `Contact.tsx:12-19` ; notes `creations_ecriture_certifications.md:33,155,168`. | **CONFIRMED** : deux adresses/handles distincts. | Choisir une adresse canonique ; afficher « Profil Hack The Box / Voir le profil » jusqu’à confirmation du handle. |
| GitHub auto-sync | **CONTRADICTORY** : le README dit n’ajouter que les dépôts avec topic `portfolio`, mais l’API consultée ne montre ce topic sur aucun des six dépôts. `src/lib/github-projects.ts:38-47,53-90`, README :152-165 ; note `depots_github.md:28,38`. | **CONFIRMED en ligne** : topics observés `config`, `github-config` seulement sur le dépôt de profil. | Ne pas inventer de dépôt ; ajouter le topic seulement si vous voulez que la synchro affiche les dépôts concernés, après validation. |
| Supabase et secours | **CONTRADICTORY / UNVERIFIED** : README dit « à venir » sans base alors que les fallback sont complets ; production non inspectée. `README.md:13-14`, `src/lib/content.ts:60-78`, `fallback.ts:4-7` ; notes `creations_ecriture_certifications.md:26,43,83`. | **CONFIRMED localement** : fallback non vides. | Corriger la documentation ; pour toute publication, vérifier les six documents `site_documents` et les tables publiées. |

## Phase A : les liens vérifiés ne couvrent qu’une petite partie des projets

La vérification GitHub est la source la plus solide de cette phase parce qu’elle a été faite contre l’API publique et les pages de profil, et non seulement contre des chaînes présentes dans le code. Le compte `davidtchegnimonhan` expose exactement six dépôts publics : `Block-Chain-Hackathon-Team-Phin-es`, `blogpay`, `davidtchegnimonhan`, `HTB-Writeups`, `portfolio` et `soc-lite` ([API des dépôts](https://api.github.com/users/davidtchegnimonhan/repos), [profil GitHub](https://github.com/davidtchegnimonhan)). Le profil se décrit comme `Étudiant en cybersécurité | Purple Team | Fondateur @itsanctuary` et épingle `HTB-Writeups` et `soc-lite` comme projets phares ([README du profil](https://github.com/davidtchegnimonhan/davidtchegnimonhan)). L’organisation liée `itsanctuary` déclare zéro dépôt public et zéro membre public ([organisation](https://github.com/itsanctuary), [API de l’organisation](https://api.github.com/orgs/itsanctuary/repos)). Le seul dépôt avec une homepage HTTPS vérifiée est `portfolio`, dont le champ Website vaut `https://portfolio-azure-nu-77.vercel.app` ([dépôt portfolio](https://github.com/davidtchegnimonhan/portfolio)). Ces faits doivent rester séparés des simples chaînes locales : une URL présente dans `src/content/data.ts` est **CONFIRMED localement**, mais son accessibilité et son contenu restent **UNVERIFIED** tant qu’elle n’a pas été testée.

| Lien | Statut réel | Usage éditorial autorisé |
| --- | --- | --- |
| `https://github.com/davidtchegnimonhan` | **CONFIRMED en ligne** | Profil GitHub principal. |
| `https://github.com/davidtchegnimonhan/soc-lite` | **CONFIRMED en ligne** ; Python, MIT, aucune homepage API | Lien de dépôt de SOC-Lite ; jamais présenté comme démo publique. |
| `https://github.com/davidtchegnimonhan/HTB-Writeups` | **CONFIRMED en ligne** ; dépôt de notes, Python | Présenter comme notes d’apprentissage, pas comme produit ni service. |
| `https://github.com/davidtchegnimonhan/portfolio` | **CONFIRMED en ligne** ; TypeScript | Dépôt source du site, à distinguer de son déploiement. |
| `https://portfolio-azure-nu-77.vercel.app` | **CONFIRMED en ligne** comme `homepage` du dépôt portfolio | Seule démo de portfolio vérifiée par les notes. À ne pas confondre avec `https://davidtchegnimonhan.vercel.app`, valeur par défaut locale. |
| `https://github.com/davidtchegnimonhan/Block-Chain-Hackathon-Team-Phin-es`, `https://github.com/davidtchegnimonhan/blogpay`, `https://github.com/davidtchegnimonhan/davidtchegnimonhan` | **CONFIRMED en ligne** comme dépôts publics | Ne pas les intégrer comme projets mis en avant sans README ou contexte vérifié. |
| `https://github.com/itsanctuary` | **CONFIRMED en ligne** ; zéro dépôt public | Organisation liée, pas dépôt de code d’IT’S. |
| Article Medium du générateur C | **CONFIRMED localement** dans `src/content/data.ts:184-185`, **UNVERIFIED** en ligne | Conserver comme article déclaré ; ne pas le transformer en dépôt. |
| Dépôts GANSINU, IT’S, VARTLAB, MLC/My English Hub, Market Options Center | **MISSING** | Aucune URL à ajouter sans information directe de votre part. |
| Démo publique SOC-Lite | **MISSING** ; `homepage: null`, README `http://localhost:5000` | Écrire « démo locale documentée », pas « démo en ligne ». |

Le tableau suivant couvre **tous les projets cités par la mission, les huit cartes affichées et les entrées hors cartes repérées dans les notes**. Aucun projet n’est supprimé : lorsqu’une information manque, la carte est conservée avec une formulation minimale ou `Détails sur demande`.

| Projet | Nom officiel / objectif / problème | Fonctionnalités ou faits vérifiables | État, stack, rôle | Dépôt / démo | Statut épistémique |
| --- | --- | --- | --- | --- | --- |
| SOC-Lite | Nom `SOC-Lite` confirmé. Prototype de SIEM léger pour structures sans budget SOC ; réduire la charge d’analyse de logs. | Analyse de logs Apache, détection de force brute par fenêtre glissante, dashboard Flask/Chart.js, Docker, tests documentés dans le README. | `v0.5 (Current)` ; Python, Regex/Pandas, Flask, Chart.js, Docker. Rôle exact et taille d’équipe non indiqués. Dépôt dans le compte personnel de David. | Dépôt vérifié ; `homepage: null` ; démo locale `localhost:5000`. | **CONFIRMED en ligne** pour le dépôt ; **CONTRADICTORY** Nginx ; **UNVERIFIED** performances, 14 tests, clients et tarifs. |
| ALTYD | Nom `ALTYD` confirmé ; marque streetwear afro-inspirée à Cotonou. | Identité de marque et créations déclarées ; canaux WhatsApp/Mobile Money. | Rôle fondateur/cofondateur divergente ; « premières ventes » non prouvée ; expansion internationale = ambition. | Aucun site, dépôt ou démo vérifié. | **CONFIRMED localement** pour la fiche ; **CONTRADICTORY / UNVERIFIED** pour le rôle et les ventes. |
| IT’S | Forme longue recommandée `IT'S (Innovation Technologique Sanctuary)` ; entreprise, non logiciel livré. | Fondée par David ; domaines confirmés localement : développement logiciel, IA, cybersécurité. | Cotonou, en cours ; pas de dépôt public ; CEO et domaines élargis fournis dans la mission mais non attestés localement. | Organisation GitHub vérifiée, sans dépôt public ; aucun site/démo vérifié. | **CONFIRMED** pour fondateur et organisation ; **MISSING** pour CEO, date, activités réellement livrées. |
| Password Generator / GANSINU | Nom affiché `Password Generator` ; `GANSINU` non présent dans les preuves. Générateur C avec évaluation de robustesse. | Objectif et langue C déclarés ; article Medium déclaré ; état « en cours d’évolution ». | Projet personnel, stack C déclarée ; aucun code local. | Article Medium local ; aucun dépôt GitHub attribuable. | **MISSING** pour GANSINU et dépôt ; **UNVERIFIED** pour l’article en ligne. |
| Plateforme VARTLAB | Nom `Plateforme VARTLAB` confirmé comme carte ; nom produit interne inconnu. Suivi et pilotage internes. | Modules déclarés : projets, objectifs, équipes, activités, prospects/clients, zones commerciales, indicateurs. Prévu : données agricoles et parcelles. | Freelance depuis août 2026 ; stack déclarée React, TypeScript, Vite, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Tailwind CSS. | Aucun dépôt, README, schéma SQL ou démo vérifié. | **CONFIRMED localement** pour les déclarations ; **MISSING** pour preuves techniques et livraison. |
| Zappy | Nom `Zappy`, code `G-YEP-400` ; interface graphique d’un jeu réseau. | Carte, ressources et joueurs rendus depuis le protocole serveur ; visuel = schéma. | Projet EPITECH ; stack déclarée C++/SFML ; rôle personnel non précisé. | Aucun dépôt ou capture vérifié. | **CONFIRMED localement** ; **MISSING** pour rôle, code et dépôt. |
| GéoEmploi | Nom `GéoEmploi` ; ancien titre `GéoEmploi / ChomageGo`. Mise en relation demandeurs/employeurs sur carte. | Front-end déclaré, Leaflet, tuiles/API IGN ou Adresse selon versions. | Projet EPITECH ; stack divergente entre Next et ancien site. | Aucun dépôt/démo vérifié. | **CONTRADICTORY** pour nom et stack ; **MISSING** pour preuve. |
| Dashboard | Nom générique `Dashboard` ; tableau de bord de widgets configurables. | Visuel local = schéma, non capture. | Projet EPITECH ; stack déclarée React/TypeScript ; contexte et rôle inconnus. | Aucun dépôt/démo vérifié. | **CONFIRMED localement** comme carte ; **MISSING** pour tout le reste. |
| Portfolio David | Nom `portfolio` ; dépôt source du site Next.js 16. | Next.js 16, React 19, TypeScript, Tailwind 4, Supabase selon README local et notes. | Dépôt TypeScript vérifié ; homepage Vercel vérifiée. | [Dépôt](https://github.com/davidtchegnimonhan/portfolio) ; [site déclaré](https://portfolio-azure-nu-77.vercel.app). | **CONFIRMED en ligne**. |
| HTB-Writeups | Dépôt de write-ups et notes Hack The Box. | Structure `Starting-Point/`, `Machines/`, `Challenges/` ; auteur HTB `gargamell`, GitHub `davidtchegnimonhan`. | Notes d’apprentissage, pas produit. | [Dépôt](https://github.com/davidtchegnimonhan/HTB-Writeups). | **CONFIRMED en ligne** comme dépôt ; contenu individuel non audité. |
| Chocolatine | EPITECH, novembre 2024 ; projet uniquement dans le CV. | Workflows GitHub Actions déclarés. | Pas de carte ni de dépôt vérifié. | Aucun lien fourni. | **CONFIRMED localement** ; **MISSING** pour dépôt. |
| Keychain Africa | Projet de hackathon déclaré dans Flash Hackathon 2025 et le CV. | Gestion et stockage local de mots de passe et données. | Événement, pas carte projet Next. | Aucun dépôt vérifié. | **CONFIRMED localement** ; ne pas transformer en produit livré. |
| Persona, myTeams, myFTP, Password Lab | Présents dans l’ancien portfolio ou le CV, absents des huit cartes Next. | Descriptions détaillées dans les notes, dont Password Lab réellement codé en navigateur. | Hors affichage actuel. | Aucun lien vérifié pour Persona/myTeams/myFTP ; Password Lab n’est pas la preuve du générateur C. | **MISSING / à ne pas ajouter** sans accord explicite. |

La conséquence éditoriale est nette : le portfolio doit parler de **prototypes, de notes d’apprentissage, d’initiatives et d’ambitions**, pas de produits livrés ni de clients, sauf preuve contraire fournie. Le mot « SIEM » reste acceptable pour SOC-Lite uniquement avec le qualificatif « prototype » ; il ne doit pas être transféré à IT’S ni au centre SOC applicatif du site lui-même, que le README décrit comme un dispositif applicatif distinct, ni WAF ni IDS réseau (`README.md:47-68`). Les schémas de `ProjectVisual.tsx` sont explicitly des schémas (`src/components/ProjectVisual.tsx:3-7`) et ne doivent jamais servir de preuve d’implémentation.

## Phase B : copie FR/EN prête à examiner, hors éléments marqués à confirmer

La copie ci-dessous est écrite pour être lue comme un texte humain, pas comme une phrase de marketing. Elle respecte la progression demandée : **Comprendre les systèmes → Construire des solutions → Sécuriser les infrastructures**. Les mentions `À CONFIRMER` ne sont pas publiables en l’état : elles indiquent précisément le fait que vous devez valider ou corriger avant la phase C. La variante « Fondateur et CEO » est fournie séparément partout où elle change le sens, parce que les notes attestent « Fondateur » mais pas « CEO ».

### Métadonnées, hero et identité publique

```text
FR — meta.title
David Tchegnimonhan | Étudiant EPITECH Bénin · SOC et sécurité des infrastructures

FR — meta.description
Étudiant en informatique à EPITECH Bénin, parcours Tek3 Réseau, David Tchegnimonhan construit des prototypes comme SOC-Lite et apprend la sécurité défensive, le SOC et l’analyse de journaux. Il est fondateur d’IT'S (Innovation Technologique Sanctuary).

FR — meta.keywords
["David Tchegnimonhan", "étudiant EPITECH Bénin", "Tek3 Réseau", "cybersécurité", "SOC", "sécurité des infrastructures", "analyse de journaux", "SIEM", "SOC-Lite", "développement logiciel", "intelligence artificielle", "entrepreneuriat technologique", "IT'S", "Innovation Technologique Sanctuary"]

FR — hero.label
["Cybersécurité en formation", "SOC", "Réseaux"]

FR — hero.tagline
Comprendre · Construire · Sécuriser

FR — hero.badge
Cybersécurité en formation · SOC · Réseaux

FR — hero.heading
Étudiant en informatique à EPITECH Bénin, parcours Réseau, fondateur d’IT'S et en apprentissage vers le SOC et la sécurité des infrastructures.
```

```text
EN — meta.title
David Tchegnimonhan | EPITECH Benin student · SOC and infrastructure security

EN — meta.description
A computer science student at EPITECH Benin on the Tek3 Networking track, David Tchegnimonhan builds prototypes such as SOC-Lite and is learning defensive security, SOC work and log analysis. He is the founder of IT'S (Innovation Technologique Sanctuary).

EN — meta.keywords
["David Tchegnimonhan", "EPITECH Benin student", "Tek3 Networking", "cybersecurity", "SOC", "infrastructure security", "log analysis", "SIEM", "SOC-Lite", "software development", "artificial intelligence", "technology entrepreneurship", "IT'S", "Innovation Technologique Sanctuary"]

EN — hero.label
["Cybersecurity (in training)", "SOC", "Networking"]

EN — hero.tagline
Understand · Build · Secure

EN — hero.badge
Cybersecurity (in training) · SOC · Networking

EN — hero.heading
A computer science student at EPITECH Benin on the Networking track, founder of IT'S and learning toward SOC and infrastructure security.
```

Variante `À CONFIRMER` : dans `meta.description` et `hero.heading`, remplacer « fondateur d’IT’S » par « fondateur et CEO d’IT’S » / « founder and CEO of IT’S » uniquement si vous confirmez l’intitulé exact. Le mot `CEO` ne doit pas être ajouté aux keywords tant que cette confirmation n’est pas fournie. Le nom complet officiel reste également `À CONFIRMER` : le site affiche `Tchegnimonhan David Prince Phinées`, le CV `David Prince Phinées TCHEGNIMONHAN` et le hero `David TCHEGNIMONHAN` (`src/content/data.ts:9-15`, `src/content/cv.ts:35-42`).

### À propos / About

```text
FR — about.statement
J’étudie l’informatique à EPITECH Bénin, en parcours Réseau. Ce qui m’intéresse d’abord, c’est de comprendre comment une machine, un service et un réseau fonctionnent avant de chercher à les protéger. Le développement me sert de terrain d’apprentissage : quand j’écris un script ou une application, je vois plus clairement les traces, les erreurs de configuration et les points qu’une équipe SOC doit surveiller.

FR — about.intro
Mon parcours suit trois étapes : comprendre les systèmes, construire des solutions, puis sécuriser les infrastructures. À EPITECH Bénin, je travaille les bases réseau et système. À travers Python, C, JavaScript, PHP et le web, j’apprends à relier le code aux services exposés. Avec SOC-Lite, je commence à transformer cette compréhension en détection : le projet analyse des journaux Apache, détecte des tentatives de force brute et reste un prototype en cours de développement. En parallèle, j’ai fondé IT'S (Innovation Technologique Sanctuary). Le périmètre déclaré de l’entreprise couvre le développement logiciel et web, l’intelligence artificielle, la cybersécurité, le design graphique, la production vidéo, la formation technologique, la robotique et les produits numériques [À CONFIRMER pour les domaines absents du dépôt]. Je distingue ce qui est réellement construit, les services proposés et les ambitions futures.

FR — about.quote
Mon objectif est de progresser vers des équipes SOC ou vers la sécurité des infrastructures, en apportant une base de développement, une curiosité pour les systèmes et l’habitude de vérifier avant d’affirmer.

FR — about.offense
Comprendre le système

FR — about.defense
Sécuriser l’infrastructure

FR — about.offenseItems
["Systèmes", "Réseaux", "Journalisation", "Configuration"]

FR — about.defenseItems
["Détection", "SOC", "Durcissement", "Réponse à incident"]

FR — about.blocks[0]
kicker : 01 — Comprendre
title : Les systèmes
meta : Réseau · Système · Développement
text : Je commence par le fonctionnement réel : processus, services, flux réseau et traces laissées par une application. Cette base rend la sécurité plus concrète, parce qu’elle permet de distinguer un comportement attendu d’un signal suspect.

FR — about.blocks[1]
kicker : 02 — Construire
title : Des solutions
meta : Python · Web · Prototypes
text : J’apprends aussi en écrivant. Les projets en Python, C, JavaScript, PHP et TypeScript me servent à comprendre le code, les données et les services que l’on doit ensuite protéger. SOC-Lite est l’exemple le plus direct de ce lien entre développement et sécurité.

FR — about.blocks[2]
kicker : 03 — Sécuriser
title : Les infrastructures
meta : SOC · Détection · IT'S
text : Mon objectif est de me former à la supervision, à l’analyse de journaux et à la protection des infrastructures. Chez IT'S, je sépare les services réellement proposés, les projets réalisés et les ambitions de long terme.
```

```text
EN — about.statement
I study computer science at EPITECH Benin on the Networking track. My first interest is understanding how a machine, a service and a network work before trying to protect them. Development gives me a practical way to learn: when I write a script or an application, I see more clearly the traces, the configuration mistakes and the points a SOC team needs to watch.

EN — about.intro
My path follows three steps: understand systems, build solutions, then secure infrastructures. At EPITECH Benin, I work on networking and system fundamentals. Through Python, C, JavaScript, PHP and the web, I learn to connect code with the services that are exposed. With SOC-Lite, I am starting to turn that understanding into detection: the prototype parses Apache logs, detects brute-force attempts and remains a work in progress. Alongside this, I founded IT'S (Innovation Technologique Sanctuary). Its declared scope covers software and web development, artificial intelligence, cybersecurity, graphic design, video production, technology training, robotics and digital products [TO CONFIRM for the domains not evidenced in the repository]. I keep actual work, services offered and future ambitions separate.

EN — about.quote
My goal is to move toward SOC teams or infrastructure security, bringing a development foundation, curiosity about systems and the habit of checking before claiming.

EN — about.offense
Understand the system

EN — about.defense
Secure the infrastructure

EN — about.offenseItems
["Systems", "Networks", "Logging", "Configuration"]

EN — about.defenseItems
["Detection", "SOC", "Hardening", "Incident response"]

EN — about.blocks[0]
kicker : 01 — Understand
title : Systems
meta : Networking · Systems · Development
text : I start with how things actually work: processes, services, network flows and the traces applications leave behind. That foundation makes security more concrete because it helps separate expected behaviour from a suspicious signal.

EN — about.blocks[1]
kicker : 02 — Build
title : Solutions
meta : Python · Web · Prototypes
text : I also learn by writing code. Projects in Python, C, JavaScript, PHP and TypeScript help me understand code, data and services that later need protection. SOC-Lite is the clearest example of that link between development and security.

EN — about.blocks[2]
kicker : 03 — Secure
title : Infrastructures
meta : SOC · Detection · IT'S
text : My goal is to train for monitoring, log analysis and infrastructure protection. At IT'S, I separate services actually offered, projects completed and long-term ambitions.
```

### Parcours / Experience and education

```text
FR — experience.lede
Développement, technologies et sécurité : mes expériences et ma formation, sans confondre les projets livrés et les travaux en cours.

FR — experience.items.itsanctuary
role : Fondateur, IT'S (Innovation Technologique Sanctuary)
period : En cours · date de création à confirmer
place : Cotonou
text : Structure technologique fondée par David Tchegnimonhan. Périmètre déclaré : développement logiciel et web, IA, cybersécurité, design graphique, production vidéo, formation technologique, robotique et produits numériques [À CONFIRMER pour les domaines non vérifiés]. Je distingue les services réellement proposés, les projets concrètement réalisés et les ambitions futures.

FR — experience.items.vartlab
role : Développeur web et mobile, freelance
period : Depuis août 2026
place : VARTLAB, Abomey-Calavi
text : Je développe une plateforme interne de suivi et de pilotage. Modules déclarés en cours : projets, objectifs, équipes, activités, prospects et clients, zones commerciales et indicateurs [À CONFIRMER]. Prévu ensuite : données agricoles et parcelles [À CONFIRMER]. Stack déclarée : React, TypeScript, Vite, FastAPI, PostgreSQL, SQLAlchemy, Alembic et Tailwind CSS [À CONFIRMER]. Aucune livraison client ni démo publique n’est affirmée ici.

FR — experience.items.mlc
role : Community manager
period : Février à avril 2026
place : MLC, My English Hub, cabinet de langues
text : Animation des réseaux sociaux du cabinet : calendrier de publication, visuels et messages pour les temps forts de l’année. Dates précises et livrables chiffrés à confirmer.

FR — experience.items.moc
role : Stagiaire développeur web
period : Juillet à novembre 2025
place : Market Options Center, Abomey-Calavi
text : Stage de cinq mois en développement web : intégration de maquettes Figma avec PHP, MySQL et Tailwind CSS.

FR — experience.education.epitech-tek1
role : Programme Grande École, première année (Tek1)
period : Septembre 2024 – 2025
place : Epitech Bénin, Cotonou
text : Début du cursus informatique orienté projets. Date de fin exacte à confirmer.
```

```text
EN — experience.lede
Development, technology and security: my experience and education, keeping completed work separate from work in progress.

EN — experience.items.itsanctuary
role : Founder, IT'S (Innovation Technologique Sanctuary)
period : Ongoing · start date to confirm
place : Cotonou
text : Technology company founded by David Tchegnimonhan. Declared scope: software and web development, AI, cybersecurity, graphic design, video production, technology training, robotics and digital products [TO CONFIRM for unverified domains]. I separate services actually offered, projects completed and future ambitions.

EN — experience.items.vartlab
role : Web and mobile developer, freelance
period : Since August 2026
place : VARTLAB, Abomey-Calavi
text : I am building an internal tracking and steering platform. Modules declared as in progress: projects, goals, teams, activities, prospects and clients, commercial areas and indicators [TO CONFIRM]. Planned next: farming data and plots [TO CONFIRM]. Declared stack: React, TypeScript, Vite, FastAPI, PostgreSQL, SQLAlchemy, Alembic and Tailwind CSS [TO CONFIRM]. No client delivery or public demo is claimed here.

EN — experience.items.mlc
role : Community manager
period : February to April 2026
place : MLC, My English Hub, language school
text : Ran the school's social media: publishing calendar, visuals and messages for key moments of the year. Exact dates and measurable deliverables to confirm.

EN — experience.items.moc
role : Web development intern
period : July to November 2025
place : Market Options Center, Abomey-Calavi
text : A five-month web development internship: implementing Figma mockups with PHP, MySQL and Tailwind CSS.

EN — experience.education.epitech-tek1
role : Grande École program, first year (Tek1)
period : September 2024 – 2025
place : Epitech Benin, Cotonou
text : Start of the project-based computer science program. Exact end date to confirm.
```

Les autres entrées de formation restent inchangées quant aux intitulés : Bac juillet 2024, Tek2 2025-2026, Tek3 Réseau depuis septembre 2026 (`src/i18n/dictionaries/fr.ts:141-166`, `en.ts:130-155`). La correction durable doit être répercutée dans `src/content/cv.ts:125-128` et `cv.ts:229-232`, où « depuis septembre 2024 » laisse croire que Tek1 est encore en cours.

### Compétences / Skills

```text
FR — skills.lede
Je préfère montrer le contexte plutôt qu’un niveau chiffré : ce qui sert dans mes projets, ce que j’ai rencontré en cours et ce que je continue d’apprendre en sécurité.

FR — skills.groups
languages : Langages & frameworks
tools : Outils
design : Design & création
security : Cybersécurité

FR — skills.details.siem
Analyse de journaux Apache et détection de force brute dans SOC-Lite ; Nginx prévu dans la roadmap du dépôt.

FR — skills.details.pentest
En progression ; certifications et parcours de pratique listés comme objectifs, pas comme acquis.

FR — skills.details.ctf
Hack The Box et TryHackMe, comme lieux d’entraînement.

FR — skills.roadmap
Objectifs de certification

FR — skills.tags proposés dans src/content/data.ts
Python : projet
C : projet
C++ : cours/projet [À CONFIRMER]
Rust : cours [À CONFIRMER]
Haskell : cours [À CONFIRMER]
TypeScript : projet
JavaScript : projet
Node.js : projet
React : projet
Vite : projet
Tailwind CSS : projet
HTML : projet
PHP : stage
Docker : projet
Flask : projet SOC-Lite
Chart.js : projet SOC-Lite
Git : quotidien [À CONFIRMER]
GitHub : quotidien [À CONFIRMER]
Figma : création [À CONFIRMER]
Canva : création [À CONFIRMER]
CapCut : création [À CONFIRMER]
Adobe Express : création [À CONFIRMER]
SolidWorks : CAO / événements [À CONFIRMER]
```

```text
EN — skills.lede
I prefer showing context rather than a numeric level: what I use in projects, what I have encountered in coursework and what I am still learning in security.

EN — skills.groups
languages : Languages & frameworks
tools : Tools
design : Design & creative
security : Cybersecurity

EN — skills.details.siem
Apache log analysis and brute-force detection in SOC-Lite; Nginx is listed in the repository roadmap.

EN — skills.details.pentest
In progress; certifications and practice paths are listed as goals, not achievements.

EN — skills.details.ctf
Hack The Box and TryHackMe as places to practise.

EN — skills.roadmap
Certification goals

EN — proposed tags in src/content/data.ts
Python : project
C : project
C++ : course/project [TO CONFIRM]
Rust : course [TO CONFIRM]
Haskell : course [TO CONFIRM]
TypeScript : project
JavaScript : project
Node.js : project
React : project
Vite : project
Tailwind CSS : project
HTML : project
PHP : internship
Docker : project
Flask : SOC-Lite project
Chart.js : SOC-Lite project
Git : daily use [TO CONFIRM]
GitHub : daily use [TO CONFIRM]
Figma : creative work [TO CONFIRM]
Canva : creative work [TO CONFIRM]
CapCut : creative work [TO CONFIRM]
Adobe Express : creative work [TO CONFIRM]
SolidWorks : CAD / events [TO CONFIRM]
```

Cette organisation utilise les champs déjà présents dans `src/content/data.ts:64-108` (`name`, `tag`, `detail`) et le rendu existant de `src/components/Skills.tsx:31-75` ; elle n’introduit pas de barres ni de pourcentages. La feuille de route reste centralisée dans `ROADMAP` (`src/content/data.ts:110`) ; si vous souhaitez éviter sa double apparition dans Compétences et Certifications, le choix final doit être validé en phase C. Les certifications `Security+`, `BTL1`, `HTB CPTS` et `OSCP` restent sous « En préparation / In preparation », jamais dans la liste des certifications obtenues.

### Projets / Projects

```text
FR — projects.lede
Projets personnels, projets EPITECH et initiatives professionnelles, présentés avec leur état réel.

FR — projects.pageLede
Mes projets et initiatives, avec ce qui est vérifiable, ce qui est en cours et ce qui reste à confirmer. Les dépôts publics ne sont ajoutés que lorsqu’une URL exacte est vérifiée.

FR — projects.groups.professional.lede
Travaux réalisés dans un cadre professionnel ou de stage, sans affirmation de livraison client non vérifiée.

FR — projects.groups.personal.lede
Outils, prototypes et initiatives personnelles, à des degrés différents d’avancement.

FR — projects.groups.epitech.lede
Projets réalisés dans le cadre du cursus EPITECH ; le rôle personnel précis est indiqué quand il est vérifié.

FR — projects.items["soc-lite"]
kind : Prototype de SIEM
summary : Prototype de SIEM léger en Python pour l’analyse de journaux Apache, la détection de force brute par fenêtre glissante et un tableau de bord local Flask/Chart.js. Le dépôt est annoncé en v0.5 ; le support Nginx, les alertes et l’accès API figurent dans la roadmap. Aucune démo publique n’est vérifiée.

FR — projects.items.altyd
kind : Marque streetwear
summary : Marque de streetwear afro-inspirée basée à Cotonou, avec une identité visuelle et des créations. Le rôle exact de fondateur ou cofondateur, les premières ventes et toute expansion internationale sont à confirmer avant publication.

FR — projects.items.itsanctuary
kind : Entreprise fondée par David
summary : IT'S (Innovation Technologique Sanctuary) est une entreprise technologique fondée par David Tchegnimonhan. Le périmètre vérifié localement couvre le développement logiciel, l’IA et la cybersécurité ; les autres domaines annoncés dans le portfolio sont à confirmer. Il s’agit d’une structure et de services, pas d’un logiciel livré.

FR — projects.items["password-generator"]
kind : Outil en C, en cours
summary : Générateur de mots de passe écrit en C, avec évaluation de la robustesse. Le projet est en cours d’évolution. Le nom officiel GANSINU et un éventuel dépôt sont à confirmer ; ne pas confondre ce projet avec Password Lab ni avec Keychain Africa.

FR — projects.items["vartlab-platform"]
kind : Plateforme interne en cours
summary : Plateforme interne de suivi et de pilotage pour VARTLAB. Modules déclarés en cours : projets, objectifs, équipes, activités, prospects et clients, zones commerciales et indicateurs. Prévu : données agricoles et parcelles. Stack déclarée : React, TypeScript, Vite, FastAPI, PostgreSQL, SQLAlchemy, Alembic et Tailwind CSS. Dépôt, démo, nom officiel et périmètre livré à confirmer.

FR — projects.items.zappy
kind : Client graphique EPITECH
summary : Interface graphique du jeu réseau Zappy (G-YEP-400) : carte, ressources et joueurs affichés à partir du protocole serveur. Stack déclarée C++/SFML. Rôle personnel, dépôt et capture réelle à confirmer ; le visuel affiché est un schéma.

FR — projects.items.geoemploi
kind : Emploi géolocalisé EPITECH
summary : Mise en relation entre demandeurs d’emploi et employeurs sur une carte. Rôle déclaré : front-end et intégration des services d’adressage. Nom officiel à confirmer entre GéoEmploi et GéoEmploi / ChomageGo ; stack à harmoniser entre Leaflet/IGN et API Adresse. Dépôt à confirmer.

FR — projects.items.dashboard
kind : Module EPITECH
summary : Tableau de bord composé de widgets choisis et configurés par l’utilisateur. Intitulé officiel du module, code EPITECH, rôle personnel et dépôt à confirmer ; le visuel affiché est un schéma.
```

```text
EN — projects.lede
Personal projects, EPITECH projects and professional initiatives, shown with their actual state.

EN — projects.pageLede
My projects and initiatives, with what can be verified, what is in progress and what still needs confirmation. Public repositories are added only when an exact URL has been verified.

EN — projects.groups.professional.lede
Work carried out in a professional or internship setting, without claiming client delivery that cannot be verified.

EN — projects.groups.personal.lede
Personal tools, prototypes and initiatives at different stages of progress.

EN — projects.groups.epitech.lede
Projects completed as part of the EPITECH curriculum; the precise personal role is stated only when verified.

EN — projects.items["soc-lite"]
kind : SIEM prototype
summary : A lightweight Python SIEM prototype for parsing Apache logs, detecting brute-force attempts with a sliding window and displaying results in a local Flask/Chart.js dashboard. The repository describes v0.5; Nginx support, alerts and API access are on the roadmap. No public demo has been verified.

EN — projects.items.altyd
kind : Streetwear brand
summary : An African-inspired streetwear brand based in Cotonou, with a visual identity and original designs. The exact founder or co-founder role, first sales and any international expansion need confirmation before publication.

EN — projects.items.itsanctuary
kind : Company founded by David
summary : IT'S (Innovation Technologique Sanctuary) is a technology company founded by David Tchegnimonhan. The locally verified scope covers software development, AI and cybersecurity; other declared domains need confirmation. This is a company and a set of services, not a delivered software product.

EN — projects.items["password-generator"]
kind : C tool, in progress
summary : A password generator written in C with strength evaluation. The project is still evolving. The official GANSINU name and any repository need confirmation; do not confuse it with Password Lab or Keychain Africa.

EN — projects.items["vartlab-platform"]
kind : Internal platform, in progress
summary : An internal tracking and steering platform for VARTLAB. Modules declared as in progress: projects, goals, teams, activities, prospects and clients, commercial areas and indicators. Planned: farming data and plots. Declared stack: React, TypeScript, Vite, FastAPI, PostgreSQL, SQLAlchemy, Alembic and Tailwind CSS. Repository, demo, official name and delivered scope need confirmation.

EN — projects.items.zappy
kind : EPITECH graphical client
summary : Graphical interface for the Zappy network game (G-YEP-400): map, resources and players rendered from the server protocol. Declared stack: C++/SFML. Personal role, repository and a real screenshot need confirmation; the current visual is a diagram.

EN — projects.items.geoemploi
kind : EPITECH location-based jobs
summary : Connecting job seekers and employers on a map. Declared role: front end and integration of address services. Official name needs confirmation between GéoEmploi and GéoEmploi / ChomageGo; the stack needs alignment between Leaflet/IGN and API Adresse. Repository to confirm.

EN — projects.items.dashboard
kind : EPITECH module
summary : A dashboard made of widgets that each user picks and configures. Official module name, EPITECH code, personal role and repository need confirmation; the current visual is a diagram.
```

La carte SOC-Lite doit conserver son lien GitHub vérifié. La carte du générateur C doit conserver l’article Medium déclaré, sans prétendre que son contenu a été relu ici. Les autres cartes doivent utiliser le libellé existant « Détails sur demande / Details on request » tant qu’aucune URL n’est vérifiée ; cela évite de supprimer un projet faute d’informations.

### Créations, événements et certifications

```text
FR — creations.lede
Affiches, flyers et identités visuelles conservés dans le portfolio.

FR — creations.pageLede
Une sélection de visuels : affiches, flyers, supports pour les réseaux sociaux et identités. L’année n’est affichée que lorsqu’elle figure dans les données ; aucun titre ni commanditaire n’est reconstitué.

FR — creations.note proposée, à confirmer avant ajout
Les titres sont conservés tels qu’ils figurent dans les fichiers livrés. Si une traduction officielle ou un commanditaire existe, je peux l’ajouter.

FR — events.lede
Hackathons, compétitions et activités collectives en sécurité, technologie, robotique et communication.

FR — certifications.lede
Deux certifications déclarées, avec leurs identifiants et leurs liens de vérification lorsque disponibles.

FR — certifications.expired
Expirée le 24 octobre 2026

FR — certifications.roadmap
En préparation
```

```text
EN — creations.lede
Posters, flyers and visual identities kept in the portfolio.

EN — creations.pageLede
A selection of visuals: posters, flyers, social media assets and identities. The year is shown only when it exists in the data; no title or client is reconstructed.

EN — creations.note proposed, to confirm before adding
Titles are kept as they appear in the delivered files. If an official translation or client credit exists, it can be added.

EN — events.lede
Hackathons, competitions and collective activities across security, technology, robotics and communication.

EN — certifications.lede
Two declared certifications, with their credential IDs and verification links when available.

EN — certifications.expired
Expired on October 24, 2026

EN — certifications.roadmap
In preparation
```

Descriptions d’événements proposées, réécrites sans image littéraire ni résultat implicite. Chaque ligne reste **à confirmer** pour le rôle et la date lorsqu’ils ne reposent que sur la déclaration locale :

| Événement | FR proposé | EN proposed |
| --- | --- | --- |
| EPIHACK | Association d’étudiants d’EPITECH Bénin orientée vers la sécurité informatique. Membre [à confirmer]. | Epitech Benin student association focused on computer security. Member [to confirm]. |
| Flash Hackathon | Participation au Flash Hackathon 2025 avec présentation de Keychain Africa, plateforme de gestion et de stockage local de mots de passe et de données. | Took part in the 2025 Flash Hackathon and presented Keychain Africa, a platform for managing and storing passwords and data locally. |
| Hackathon du Novembre Numérique | Hackathon organisé par le gouvernement béninois dans le cadre du Novembre Numérique, en novembre 2024. | Hackathon organized by the Beninese government as part of Novembre Numérique, in November 2024. |
| Discovery 2026 | Participation au challenge d’innovation Discovery 2026 d’EPITECH Bénin, avec Africa Design School et Sèmè City. Édition « Smart Solutions » : concevoir des solutions d’IA pour des besoins d’entreprises partenaires. Avec l’équipe Blitzkrieg, présentation de LuxDev Automation. | Took part in Epitech Benin’s 2026 Discovery innovation challenge, with Africa Design School and Sèmè City. The “Smart Solutions” edition focused on AI solutions for partner-company needs. With the Blitzkrieg team, we presented LuxDev Automation. |
| Hackathon LeRobot | Participation en 2025 à la construction d’un bras robotique dans l’équipe électromécanique. | Took part in 2025 in building a robotic arm on the electromechanical team. |
| TRC Bénin | TRC Bénin 2025, dans l’équipe des Ninjas de l’ombre : modélisation 3D de pièces sous SolidWorks. Organisateur à confirmer. | TRC Benin 2025, on the Shadow Ninjas team: 3D modelling of parts in SolidWorks. Organizer to confirm. |
| Bitcoin Mastermind | Rencontre communautaire autour du Bitcoin au Bénin, en 2025. Organisateur à confirmer. | Community gathering around Bitcoin in Benin, in 2025. Organizer to confirm. |
| Tekbot | Association robotique d’EPITECH Bénin. Membre [à confirmer], année à confirmer. | Epitech Benin robotics association. Member [to confirm], year to confirm. |
| Squad Com | Équipe communication d’EPITECH Bénin : visuels et contenus pour la vie étudiante. Membre [à confirmer], année à confirmer. | Epitech Benin communication team: visuals and content for student life. Member [to confirm], year to confirm. |
| Campagne BDE The Bees | Porte-parole de la liste The Bees pendant la campagne du BDE : discours, débats et communication. La liste n’a pas été élue. Année à confirmer. | Spokesperson for The Bees during the student union campaign: speeches, debates and communication. The list was not elected. Year to confirm. |

La certification OPSWAT doit être affichée comme historique de formation, pas comme certification active. Le badge « Expirée le 24 octobre 2026 » doit apparaître à côté de la date. Si vous avez renouvelé la certification, fournissez la nouvelle date et le nouveau identifiant : la copie sera alors réécrite, pas devinée.

### Écriture / Writing

```text
FR — meta.description writing
Poèmes et textes écrits en français par David Tchegnimonhan, suivis d’articles publiés sur Medium.

FR — writing.lede
Des poèmes et des textes en français, ainsi que des articles publiés sur Medium.

FR — writing.list
Textes

FR — writing.poemsLabel
Poèmes

FR — writing.textsLabel
Textes

FR — writing.note
Poèmes et textes écrits en français.

FR — writing.noPoems
Les textes arrivent bientôt.
```

```text
EN — meta.description writing
Poems and texts written in French by David Tchegnimonhan, followed by articles published on Medium.

EN — writing.lede
Poems and texts written in French, plus articles published on Medium.

EN — writing.list
Texts

EN — writing.poemsLabel
Poems

EN — writing.textsLabel
Texts

EN — writing.note
Poems and texts are written in French.

EN — writing.noPoems
Texts coming soon.
```

Les corps des six textes restent en français, comme dans `src/content/fallback.ts:196-317`. Le panneau EN doit continuer à déclarer `lang="fr"` pour le corps du poème ou du texte : c’est une information correcte pour les lecteurs et les technologies d’assistance. La différence de miroir entre fallback et seed doit être corrigée en phase C : ajouter `La mangeoire` au seed avec `published = true` et `position = 6`, ou documenter explicitement qu’elle est réservée au fallback, selon votre choix.

### Contact

```text
FR — contact.lede
Stage, collaboration technique ou question : écrivez-moi.

FR — contact.publicProfile
Voir le profil Hack The Box

FR — contact.subjectPlaceholder
Stage, collaboration, question technique…

FR — contact.sent
Message envoyé. Je vous répondrai après en avoir pris connaissance.

FR — contact.direct
Ou directement

FR — contact.privacy
Message conservé dans le backoffice. Voir la politique de confidentialité.
```

```text
EN — contact.lede
Internship, technical collaboration or a question: write to me.

EN — contact.publicProfile
View Hack The Box profile

EN — contact.subjectPlaceholder
Internship, collaboration, technical question…

EN — contact.sent
Message sent. I will reply once I have read it.

EN — contact.direct
Or directly

EN — contact.privacy
Messages stay in the back office. See the privacy policy.
```

Ne pas afficher `@gargamell` sur le site tant que l’équivalence avec l’URL publique `https://profile.hackthebox.com/profile/019c52b5-6f5f-729d-b441-b4a907ffffc4` n’est pas confirmée. Le CV peut conserver le handle si vous confirmez qu’il est le même profil. Pour l’e-mail, choisissez une adresse canonique : `davidtchegnimonhan@gmail.com` sur le site et la politique de confidentialité, `david.tchegnimonhan@epitech.eu` dans le CV. Une formulation acceptable, si les deux sont valides, est « contact public » et « contact universitaire (CV) », mais elle doit être validée.

### CV imprimable FR/EN

```text
FR — CV.contact et headline
Nom : David Tchegnimonhan [À CONFIRMER : ordre officiel des prénoms]
Contact public : davidtchegnimonhan@gmail.com [À CONFIRMER comme adresse canonique]
Contact universitaire : david.tchegnimonhan@epitech.eu [à conserver seulement si vous le souhaitez dans le CV]
Tél. : +229 01 55 71 00 15 [À CONFIRMER]
GitHub : github.com/davidtchegnimonhan
Hack The Box : profil public [handle à confirmer]
TryHackMe : davidtchegnimonh

headline : Étudiant Tek3 Réseau, EPITECH Bénin · Cybersécurité défensive, SOC et sécurité des infrastructures
location : Cotonou / Abomey-Calavi, Bénin

FR — CV.profile
Étudiant en troisième année du Programme Grande École (Tek3 Réseau) à EPITECH Bénin, orienté vers la sécurité défensive. Je travaille l’analyse de journaux et la détection avec SOC-Lite, prototype en Python qui analyse des journaux Apache et détecte des tentatives de force brute. Le support Nginx est prévu dans la roadmap du dépôt. Mon expérience en développement web et logiciel me sert de base pour comprendre les systèmes à protéger. Je m’entraîne aussi sur Hack The Box et TryHackMe.

FR — CV.experience
Fondateur, IT'S — Cotonou, en cours [date de création à confirmer]
Structure technologique fondée par David Tchegnimonhan. Périmètre vérifié : développement logiciel, IA et cybersécurité [périmètre élargi à confirmer].

Développeur web et mobile freelance, VARTLAB — Abomey-Calavi, depuis août 2026
Développement d’une plateforme interne de suivi : projets, équipes, activités, clients et indicateurs [à confirmer]. Front-end, back-end, base de données et intégration des données [stack à confirmer]. Données agricoles et parcelles prévues [à confirmer].

Community manager, MLC / My English Hub — février à avril 2026
Animation des réseaux sociaux, création de visuels et préparation du calendrier de publication.

Stage académique, Market Options Center (MOC) — Abomey-Calavi, juillet à novembre 2025
Stage de cinq mois en développement web : intégration de maquettes Figma avec PHP, MySQL et Tailwind CSS.

FR — CV.projects
SOC-Lite — Personnel, depuis février 2026 [date à confirmer]
Prototype de SIEM en Python : analyse de journaux Apache, détection de force brute, tableau de bord Flask/Chart.js, Docker [à confirmer par le dépôt]. Le dépôt est en v0.5 ; Nginx est prévu. Les affirmations « plus de 20 tests », « 100 % de précision » et « pitch investisseur » ne sont pas reprises sans preuve.

IT'S (Innovation Technologique Sanctuary) — Initiative personnelle
Conception de services et de produits numériques dans le développement logiciel, l’IA et la cybersécurité [périmètre élargi à confirmer].

Password Generator — Projet personnel · C
Générateur de mots de passe avec évaluation de la robustesse, en cours d’évolution. Nom officiel GANSINU à confirmer.

Chocolatine — EPITECH, novembre 2024
Workflows GitHub Actions pour fiabiliser l’intégration continue [dépôt à confirmer].

FR — CV.skills
Cybersécurité : analyse de journaux, détection de force brute, notions de réseau et de durcissement, entraînement CTF [les exemples SUID, format string et vhost sont à confirmer avant publication].
Langages : Python, C, C++, JavaScript/Node.js, TypeScript, HTML/CSS/Tailwind, PHP, Rust, Haskell.
Outils : Git/GitHub, Docker, CSFML/SFML, SolidWorks.

FR — CV.certifications
Introduction to Critical Infrastructure Protection, OPSWAT Academy — obtenue le 24 octobre 2025, expirée le 24 octobre 2026 [renouvellement à confirmer].
Cybersecurity Fundamentals, IBM SkillsBuild — obtenue le 17 avril 2025.

FR — CV.education
Baccalauréat série D, Complexe Scolaire Évangélique Béraka — Cocotomey, juillet 2024.
Programme Grande École, première année (Tek1), EPITECH Bénin — Cotonou, septembre 2024 – 2025 [date de fin exacte à confirmer].
Programme Grande École, deuxième année (Tek2), EPITECH Bénin — Cotonou, 2025-2026.
Programme Grande École, troisième année (Tek3 Réseau), EPITECH Bénin — Cotonou, depuis septembre 2026.

FR — CV.more
Hackathons : Hackathon du Novembre Numérique (2024) ; Flash Hackathon (2025), projet Keychain Africa de gestion et de stockage local de données.
Langues : français, anglais, fon, chinois, espagnol.
Autres intérêts : design graphique, musique, lecture, écriture et tennis.
```

```text
EN — CV.contact et headline
Name : David Tchegnimonhan [TO CONFIRM: official order of given names]
Public contact : davidtchegnimonhan@gmail.com [TO CONFIRM as canonical address]
University contact : david.tchegnimonhan@epitech.eu [keep only if desired in the CV]
Phone : +229 01 55 71 00 15 [TO CONFIRM]
GitHub : github.com/davidtchegnimonhan
Hack The Box : public profile [handle to confirm]
TryHackMe : davidtchegnimonh

headline : EPITECH Benin Tek3 Networking student · Defensive security, SOC and infrastructure security
location : Cotonou / Abomey-Calavi, Benin

EN — CV.profile
A third-year student in EPITECH Benin’s Grande École program (Tek3 Networking), focused on defensive security. I work on log analysis and detection with SOC-Lite, a Python prototype that parses Apache logs and detects brute-force attempts. Nginx support is listed in the repository roadmap. My web and software development experience gives me a foundation for understanding the systems to protect. I also practise on Hack The Box and TryHackMe.

EN — CV.experience
Founder, IT'S — Cotonou, ongoing [start date to confirm]
Technology company founded by David Tchegnimonhan. Verified scope: software development, AI and cybersecurity [wider scope to confirm].

Freelance web and mobile developer, VARTLAB — Abomey-Calavi, since August 2026
Building an internal tracking platform for projects, teams, activities, clients and indicators [to confirm]. Front end, back end, database and data integration [stack to confirm]. Farming data and plots planned [to confirm].

Community manager, MLC / My English Hub — February to April 2026
Managed social media, created visuals and planned the publishing calendar.

Academic internship, Market Options Center (MOC) — Abomey-Calavi, July to November 2025
A five-month web development internship: implementing Figma mockups with PHP, MySQL and Tailwind CSS.

EN — CV.projects
SOC-Lite — Personal, since February 2026 [date to confirm]
Python SIEM prototype: Apache log analysis, brute-force detection, Flask/Chart.js dashboard, Docker [to confirm from the repository]. The repository is at v0.5; Nginx is planned. Claims such as “20+ tests”, “100% precision” and “investor pitch” are not repeated without evidence.

IT'S (Innovation Technologique Sanctuary) — Personal initiative
Designing digital services and products in software development, AI and cybersecurity [wider scope to confirm].

Password Generator — Personal project · C
Password generator with strength evaluation, still in progress. Official GANSINU name to confirm.

Chocolatine — EPITECH, November 2024
GitHub Actions workflows to make continuous integration more reliable [repository to confirm].

EN — CV.skills
Cybersecurity: log analysis, brute-force detection, networking and hardening fundamentals, CTF practice [SUID, format string and vhost examples to confirm before publication].
Languages: Python, C, C++, JavaScript/Node.js, TypeScript, HTML/CSS/Tailwind, PHP, Rust, Haskell.
Tools: Git/GitHub, Docker, CSFML/SFML, SolidWorks.

EN — CV.certifications
Introduction to Critical Infrastructure Protection, OPSWAT Academy — earned October 24, 2025, expired October 24, 2026 [renewal to confirm].
Cybersecurity Fundamentals, IBM SkillsBuild — earned April 17, 2025.

EN — CV.education
Baccalaureate, Science stream (D), Complexe Scolaire Évangélique Béraka — Cocotomey, July 2024.
Grande École program, first year (Tek1), EPITECH Benin — Cotonou, September 2024 – 2025 [exact end date to confirm].
Grande École program, second year (Tek2), EPITECH Benin — Cotonou, 2025-2026.
Grande École program, third year (Tek3 Networking), EPITECH Benin — Cotonou, since September 2026.

EN — CV.more
Hackathons: Novembre Numérique Hackathon (2024); Flash Hackathon (2025), Keychain Africa for local password and data storage.
Languages: French, English, Fon, Chinese, Spanish.
Other interests: graphic design, music, reading, writing and tennis.
```

La coquille relevée dans la note source a été corrigée en « Générateur de mots de passe » dans la copie finale.

### JSON-LD, llms.txt et métadonnées hors CMS

```text
FR — JSON-LD Person.description
Étudiant en informatique à EPITECH Bénin, parcours Tek3 Réseau, David Tchegnimonhan travaille sur l’analyse de journaux, la détection et la sécurité des infrastructures. Il construit SOC-Lite comme prototype et se présente en apprentissage, pas comme expert confirmé.

FR — JSON-LD Person.hasOccupation.name
Étudiant en informatique et fondateur d’IT'S

FR — JSON-LD Organization IT'S.description
Entreprise technologique fondée par David Tchegnimonhan. Le périmètre vérifié localement couvre le développement logiciel, l’IA et la cybersécurité ; les autres domaines déclarés sont à confirmer. Les produits propriétaires et l’écosystème d’innovation sont des ambitions futures, pas des réalisations.

FR — JSON-LD Organization ALTYD.description
Marque de streetwear afro-inspirée basée à Cotonou, avec une identité visuelle et des créations. Le rôle exact de fondateur ou cofondateur et les ventes sont à confirmer.
```

```text
EN — JSON-LD Person.description
A computer science student at EPITECH Benin on the Tek3 Networking track, David Tchegnimonhan works on log analysis, detection and infrastructure security. He builds SOC-Lite as a prototype and presents himself as learning, not as an established expert.

EN — JSON-LD Person.hasOccupation.name
Computer science student and founder of IT'S

EN — JSON-LD Organization IT'S.description
Technology company founded by David Tchegnimonhan. The locally verified scope covers software development, AI and cybersecurity; other declared domains need confirmation. Proprietary products and an innovation ecosystem are future ambitions, not achievements.

EN — JSON-LD Organization ALTYD.description
African-inspired streetwear brand based in Cotonou, with a visual identity and original designs. The exact founder or co-founder role and sales need confirmation.
```

```text
FR — /llms.txt identité, remplaçant les lignes 29, 32-35 et 45
David Tchegnimonhan est étudiant en informatique à EPITECH Bénin, parcours Tek3 Réseau. Il construit SOC-Lite, un prototype d’analyse de journaux et de détection de force brute, et apprend la sécurité défensive, le SOC et la sécurité des infrastructures. Il est fondateur d’IT'S (Innovation Technologique Sanctuary). [Fondateur et CEO : à confirmer.]

- IT'S (Innovation Technologique Sanctuary) : entreprise technologique fondée par David Tchegnimonhan. Périmètre vérifié localement : développement logiciel, IA et cybersécurité. Périmètre élargi déclaré : développement web, design graphique, production vidéo, formation technologique, robotique et produits numériques [à confirmer]. Les produits propriétaires et l’écosystème d’innovation sont des ambitions, pas des résultats.
- ALTYD : marque de streetwear afro-inspirée à Cotonou, avec identité visuelle et créations. Rôle exact et ventes à confirmer.

Axes : comprendre les systèmes, construire des solutions, sécuriser les infrastructures. Développement logiciel, réseau, analyse de journaux, SOC et entrepreneuriat technologique.
```

```text
EN — /llms.txt proposal if a bilingual endpoint is approved
David Tchegnimonhan is a computer science student at EPITECH Benin on the Tek3 Networking track. He builds SOC-Lite, a prototype for log analysis and brute-force detection, and is learning defensive security, SOC work and infrastructure security. He is the founder of IT'S (Innovation Technologique Sanctuary). [Founder and CEO: to confirm.]

- IT'S (Innovation Technologique Sanctuary): technology company founded by David Tchegnimonhan. Locally verified scope: software development, AI and cybersecurity. Wider declared scope: web development, graphic design, video production, technology training, robotics and digital products [to confirm]. Proprietary products and an innovation ecosystem are ambitions, not results.
- ALTYD: African-inspired streetwear brand based in Cotonou, with a visual identity and original designs. Exact role and sales to confirm.

Focus: understand systems, build solutions, secure infrastructures. Software development, networking, log analysis, SOC and technology entrepreneurship.
```

Le endpoint `/llms.txt` est actuellement en français uniquement (`src/app/llms.txt/route.ts:23-62`). La version anglaise ci-dessus est une proposition ; l’ajouter changerait légèrement le contenu public de ce endpoint, donc elle doit être validée explicitement en phase C.

## Checklist finale avant implémentation et questions prioritaires

La phase C n’est pas lancée. Le tableau suivant est donc une **prévisualisation du livrable final**, avec des cases non cochées ; il ne rapporte ni modifications appliquées ni tests réussis. Le livrable demandé comprendra : le rapport d’audit, la liste des textes corrigés, les descriptions finales FR/EN, la liste des projets avec liens GitHub vérifiés, les informations manquantes, la liste des fichiers modifiés et les résultats des tests.

| Livrable ou contrôle | État avant validation |
| --- | --- |
| Rapport d’audit Phase A avec statuts CONFIRMED / MISSING / CONTRADICTORY / UNVERIFIED | Fourni dans ce document, sans modification source. |
| Proposition éditoriale Phase B FR/EN | Fournie ci-dessus ; éléments `à confirmer` non publiables. |
| Phase C après validation explicite | **Non exécutée.** |
| ESLint | **Non exécuté** sur des modifications éditoriales ; commande prévue : `npm run lint` (`package.json:9`). |
| TypeScript | **Non exécuté** sur des modifications éditoriales ; commande prévue : `npx tsc --noEmit` (script dédié absent de `package.json:5-10`). |
| Build | **Non exécuté** sur des modifications éditoriales ; commande prévue : `npm run build` (`package.json:7`). |
| Vérification des liens | Partielle : GitHub vérifié selon notes ; Credly, Medium, Instagram, Vercel, HTB et THM restent **UNVERIFIED**. |
| Parité FR/EN et pages | **Non exécutée** ; contrôle prévu sur `/fr`, `/en`, `/fr/projects`, `/en/projects`, `/fr/writing`, `/en/writing`, `/api/cv/fr`, `/api/cv/en`, `/llms.txt`. |
| Secrets | Aucun secret lu, reproduit ou modifié ; seuls les noms de variables sont connus des notes. |

Questions prioritaires, du plus bloquant au plus utile :

1. Confirmez l’intitulé exact : « Fondateur d’IT’S » ou « Fondateur et CEO d’IT’S ». Cette réponse conditionne les métadonnées, le hero, le JSON-LD, le CV et `llms.txt`.
2. Confirmez l’ordre officiel du nom complet et l’adresse e-mail canonique : Gmail public, adresse EPITECH, ou les deux avec des libellés distincts.
3. Confirmez l’identifiant Hack The Box affiché : `@gargamell`, le profil opaque actuel, ou une autre identité.
4. Pour SOC-Lite : confirmez la date de début (janvier ou février 2026), les sources de logs réellement implémentées (Apache seul, Nginx, syslog/auth), la présence et le résultat des tests, l’usage réel de Docker, le rôle exact, le nombre de contributeurs et l’existence d’une démo publique.
5. Pour GANSINU : confirmez le nom officiel exact, le dépôt éventuel, le lien de l’article Medium et la distinction avec Password Lab et Keychain Africa.
6. Pour VARTLAB : confirmez le nom officiel du produit, la date exacte de début, le statut freelance, les modules déjà livrés, les modules prévus, la stack réellement utilisée et l’existence d’un dépôt ou d’une démo.
7. Pour IT’S : confirmez la date de création, le périmètre officiel complet, les services réellement proposés, les projets réalisés par la structure, le site éventuel et le nom d’organisation GitHub correct.
8. Pour ALTYD : confirmez « fondateur » ou « cofondateur », l’existence de premières ventes, un éventuel site boutique et le statut de l’expansion internationale.
9. Pour Zappy, GéoEmploi et Dashboard : fournissez les codes EPITECH, les noms officiels, vos rôles exacts et les dépôts ou captures autorisées. Le cas échéant, précisez si `GéoEmploi / ChomageGo` est le nom retenu.
10. Pour les certifications : confirmez si OPSWAT a été renouvelée après le 24 octobre 2026, et fournissez de nouvelles dates/identifiants si oui. Les liens Credly doivent être testés en phase D si vous voulez conserver la phrase de vérifiabilité.
11. Décidez du traitement de `Security+`, `BTL1`, `HTB CPTS` et `OSCP` : une seule section ou deux emplacements actuels.
12. Pour l’Écriture : décidez si `La mangeoire` doit rester synchronisée dans le seed et si les textes doivent rester uniquement en français.
13. Autorisez ou refusez l’ajout d’une section anglaise dans `/llms.txt`.
14. Fournissez un accès en lecture aux documents Supabase `site_documents` et aux tables publiées, ou confirmez que les valeurs TS/SQL actuelles sont celles à publier.
15. Confirmez le domaine de production définitif entre `https://davidtchegnimonhan.vercel.app` (défaut local) et `https://portfolio-azure-nu-77.vercel.app` (homepage GitHub vérifiée).

Les fichiers à modifier en phase C, uniquement après ces validations, seront : `src/i18n/dictionaries/fr.ts` et `src/i18n/dictionaries/en.ts` ; `src/content/data.ts` ; `src/content/cv.ts` ; `src/content/fallback.ts` et `supabase/seed.sql` ; `src/app/[lang]/layout.tsx` ; `src/app/[lang]/writing/page.tsx` ; `src/app/llms.txt/route.ts` ; `src/components/Certifications.tsx` ; `src/components/Contact.tsx` ; `src/app/[lang]/privacy/page.tsx` ; `README.md` ; et, si vous utilisez déjà un backoffice, les lignes correspondantes de `site_documents`, `certifications`, `events`, `creations` et `poems`. La stack, l’architecture, le design, les traductions structurelles, les fonctionnalités et la sécurité/auth doivent rester inchangés.

## Conclusion

Le vrai problème éditorial n’est pas un manque de polish : c’est une superposition de régimes de vérité. Le code dit « étudiant en formation », les métadonnées disent « entrepreneur établi », les cartes disent « prototype » et le CV ajoute des chiffres précis sans source. La reconstruction la plus crédible consiste donc à garder le design et le cadre bilingue, mais à faire parler chaque section à son niveau de preuve : dépôt vérifié pour SOC-Lite, déclaration locale pour VARTLAB, ambition pour IT’S, historique pour OPSWAT.

Une fois les quinze points ci-dessus arbitrés, la phase C pourra être mécanique : remplacer les chaînes, harmoniser le seed et le fallback, ajouter le badge d’expiration, réécrire le CV, puis lancer ESLint, TypeScript, le build et une revue FR/EN/page par page. Tant que ces arbitrages ne sont pas faits, publier la copie proposée avec ses mentions `à confirmer`reviendrait à échanger une imprécision contre une autre. La véracité prime sur l’esthétique, et c’est précisément ce qui rendra le portfolio plus professionnel.

## Phase C/D — état final après implémentation (26 novembre 2026)

La phase C a été exécutée après validation de la phase B et des précisions utilisateur suivantes : IT'S est bien Innovation Technologique Sanctuary avec David comme fondateur et CEO ; GANSINU est le nom du générateur C ; TEKBOT est l'association robotique d'EPITECH Bénin et David en a intégré l'équipe électromécanique. Les faits non confirmés restent formulés avec prudence, sans URL ni chiffre inventé.

Corrections appliquées :

- `src/i18n/dictionaries/fr.ts` et `src/i18n/dictionaries/en.ts` : identité, hero, parcours, expérience, compétences, projets, créations, événements, certifications, écriture et contact ; SOC-Lite est un prototype v0.5 avec analyse Apache, détection par fenêtre glissante, dashboard local et Nginx en roadmap ; ALTYD reste une marque locale sans vente ni expansion affirmée.
- `src/content/data.ts` : lien GitHub conservé pour SOC-Lite, périmètre officiel d'IT'S élargi, GANSINU renommé, stack VARTLAB complétée sans exagération.
- `src/content/cv.ts` : profil étudiant apprenti, fondateur et CEO d'IT'S, SOC-Lite v0.5, GANSINU, compétences défensives prudentes et Tek1 daté septembre 2024-2025.
- `src/content/fallback.ts` et `supabase/seed.sql` : TEKBOT précisé comme équipe électromécanique, poème `La mangeoire` ajouté au seed pour parité avec le fallback.
- `src/components/Certifications.tsx` et `src/lib/content.ts` : statut « Expirée / Expired » calculé côté lecture des données, affiché uniquement pour les certifications avec date d'expiration dépassée.
- `src/app/[lang]/layout.tsx` et `src/app/[lang]/writing/page.tsx` : JSON-LD, métadonnées et descriptions alignés sur l'identité étudiante, IT'S fondée et CEO, ALTYD prudent.
- `src/app/llms.txt/route.ts` : identité, axes d'apprentissage, IT'S et ALTYD alignés ; le endpoint reste en français, aucune version anglaise n'a été ajoutée sans validation explicite.

Non modifiés volontairement : `src/components/Contact.tsx`, `src/app/[lang]/privacy/page.tsx` et `README.md` ne contenaient pas d'affirmation éditoriale contradictoire à corriger. Les tableaux Supabase hébergés peuvent contenir des documents plus anciens que les valeurs TypeScript et SQL livrées ; leur synchronisation reste une opération de déploiement séparée.

Contrôles exécutés : `npm run lint`, `npx tsc --noEmit` et `npm run build` réussis ; `git diff --check` sans erreur ; aucune valeur de secret détectée dans les lignes ajoutées. Vérification HTTP locale : `/fr`, `/en`, `/fr/projects`, `/en/projects`, `/fr/writing`, `/en/writing`, `/api/cv/fr`, `/api/cv/en` et `/llms.txt` répondent 200. Les chaînes obsolètes `Password Generator`, `Apache/Nginx`, `20+ tests`, `pitch investisseur`, « entrepreneur béninois, fondateur d'IT'S et d'ALTYD » et « founder of IT'S and ALTYD » ne subsistent pas dans le code source applicatif.

Les quinze questions de la section précédente restent ouvertes pour les éléments non fournis par l'utilisateur ; la copie publiée ne les transforme pas en affirmations. En particulier : e-mail canonique, identifiant HTB, dates exactes, dépôts privés éventuels, renouvellement OPSWAT, rôle ALTYD et domaine de production définitif.
