# Portfolio de David Tchegnimonhan

Next.js 16, Tailwind CSS 4, framer-motion, Lenis, lucide-react, Supabase (base, stockage, connexion),
Nodemailer (Gmail), @react-pdf/renderer (CV). Polices Anton, Inter et JetBrains Mono via `next/font`.

```bash
npm install
cp .env.example .env.local   # puis renseigner les valeurs
npm run dev                  # http://localhost:3000 (redirige vers /fr ou /en)
npm run build && npm run lint
```

Sans variables Supabase, le site public fonctionne quand même : les sections alimentées par la base
(créations, événements, certifications, poèmes) affichent simplement « à venir ».

## Ce que contient le site

| Route | Contenu |
| --- | --- |
| `/fr`, `/en` | Accueil : À propos (langues et intérêts), Parcours, Compétences, Projets, Créations, aperçu des Événements dépliable, Certifications, Contact |
| `/fr/projects` | Espace Projets : personnels et EPITECH, filtrables |
| `/fr/creations` | Espace Créations : flyers, affiches, identités, visionneuse plein écran |
| `/fr/writing` | Espace Écriture : poèmes, textes et articles Medium |
| `/api/cv/fr`, `/api/cv/en` | CV en PDF, avec lien et QR code vers le portfolio |
| `/fr/privacy`, `/en/privacy` | Données collectées, finalités et durées |
| `/robots.txt`, `/sitemap.xml`, `/llms.txt` | Découverte SEO, alternatives linguistiques et résumé lisible par des assistants |
| `/admin/login` | Connexion au backoffice (MFA TOTP requise) |
| `/admin/security` | Centre SOC, accessible après connexion admin |

## Tableau de bord (`/admin`)

Depuis le domaine du portfolio, ouvre `/admin/login` (par exemple `https://ton-domaine/admin/login`),
connecte-toi avec le compte administrateur créé dans Supabase, puis termine la vérification MFA.
Le centre SOC se trouve dans `/admin/security` (ou via « Sécurité » dans la navigation du backoffice).
La première connexion exige la configuration d’une application TOTP. Ces pages ne sont accessibles
qu’après configuration de Supabase et des variables d’environnement décrites ci-dessous.

- **Messages** : tout ce qui arrive par le formulaire de contact. Ouvrir un message le marque comme lu ;
  on y répond directement (l'e-mail part au correspondant, sans notification ni copie à David), on archive
  ou on supprime.
- **Créations, Poèmes, Certifications, Événements** : ajouter, modifier, publier ou masquer, supprimer.
  Les images et PDF sont envoyés directement au stockage Supabase. Chaque modification met le site
  public à jour immédiatement.
- **Contenus du site** : modifier les textes français et anglais et les données des sections (compétences,
  identité, navigation, liens, parcours, formation, langues, intérêts, projets et contenu du CV). L'éditeur JSON
  vérifie la structure, les tailles et les URL.
- **Centre SOC** : consulter les routes vues, les méthodes, le navigateur déclaré, la provenance, les accès admin
  refusés, les échecs de connexion, les sondes connues, les messages entrants et les actions éditoriales. Bloquer
  une IP IPv4/IPv6 pour une heure, 24 heures, 7 jours ou jusqu’à révocation ; le motif et l’historique sont conservés.
  Si la page signale que `public.ip_bans` est introuvable, exécuter
  `supabase/migrations/20261113070000_ip_bans.sql` dans le SQL Editor Supabase puis recharger le SOC.

Les messages restent dans Supabase et ne déclenchent aucun envoi entrant vers la boîte personnelle.
Une réponse envoyée depuis le backoffice part uniquement au correspondant. Le formulaire utilise un champ
piège, un délai minimal, une vérification d'origine et une limite atomique de 3 messages par IP toutes les
15 minutes ; l'empreinte est HMACée et l'IP n'est pas stockée en clair.

Les IP du centre SOC sont chiffrées AES-256-GCM et accessibles uniquement aux comptes admin avec MFA.
La collecte d'IP et de pays est activée uniquement sur Vercel, à partir de ses en-têtes de confiance ; ailleurs,
ces champs restent vides. Les événements sont purgés quotidiennement après 30 jours. Le navigateur déclaré
n'identifie pas l'ordinateur physique, et les sondes repérées ne constituent pas une preuve d'intrusion.
Ce centre n'est ni un WAF ni un IDS réseau, et aucune protection ne rend un site impossible à pirater.
Le bannissement est appliqué au niveau applicatif, sur les requêtes servies par Vercel ; il n’arrête pas le trafic
avant qu’il atteigne l’application. La vérification s’appuie sur Supabase : si la base est indisponible, la requête
est autorisée et une erreur est journalisée. Pour un blocage réseau/edge ou des plages CIDR, compléter avec le
pare-feu du fournisseur d’hébergement. Une IP partagée ou dynamique peut toucher d’autres visiteurs et empêcher
l'accès à l'administrateur depuis cette adresse. Les IP des bannissements actifs sont conservées jusqu'à révocation
ou expiration ; leur historique est purgé après 30 jours.

## Présence sur Google

Le site fournit des métadonnées bilingues, des données structurées sur David, IT'S et ALTYD, des données
`Poem`/`CreativeWork` pour les écrits publiés, ainsi que `/robots.txt`, `/sitemap.xml` et un `/llms.txt`
qui présente les entreprises, les ambitions clairement comme des objectifs et les poèmes. Après publication
sur le domaine définitif, ajoute le site dans Google Search Console,
valide-en la propriété puis soumets `https://ton-domaine/sitemap.xml`. Cela aide Google à découvrir
les pages, sans garantir une position donnée : les résultats varient selon les requêtes, les lieux,
les personnes et le temps.

Une fiche Google Business Profile est indépendante du portfolio. Crée-la seulement si IT'S est
éligible selon les règles Google en vigueur, notamment si l’entreprise rencontre des clients en
personne. Utilise son nom et ses coordonnées réels, puis termine la vérification demandée par Google.
Ne publie pas d’adresse personnelle si elle n’est pas destinée à recevoir des clients.

## Mise en production (une seule fois)

### 1. Supabase

1. Sur [supabase.com](https://supabase.com), se connecter avec GitHub. Au premier accès, Supabase demande
   de créer une **organisation** : c'est juste le dossier qui contiendra les projets.
   - Name : `David Tchegnimonhan`
   - Type : `Personal`
   - Plan : `Free`
2. Dans cette organisation, **New project** :
   - Name : `portfolio`
   - Database password : en générer un, le garder dans un gestionnaire de mots de passe (il ne sert pas au site)
   - Region : la plus proche, par exemple `West EU (London)` ou `Central EU (Frankfurt)`
   - La création prend une ou deux minutes.
3. **SQL Editor** : exécuter dans l'ordre `supabase/migrations/20260917120000_portfolio.sql`,
   `supabase/migrations/20261112070000_security_and_cms.sql`,
   `supabase/migrations/20261113070000_ip_bans.sql`,
   `supabase/migrations/20261114070000_content_deduplication.sql`, puis `supabase/seed.sql`.
   Si les migrations précédentes et le seed ont déjà été exécutés, exécuter les migrations IP bans et déduplication,
   puis relancer le seed si nécessaire.
4. **Authentication > Users > Add user** : créer `davidtchegnimonhan@gmail.com` avec un mot de passe
   long et unique, en cochant « Auto confirm ».
5. **Authentication > Sign In / Providers** : désactiver « Allow new users to sign up » et activer les facteurs
   TOTP MFA. Seul un e-mail de `ADMIN_EMAILS` avec une session AAL2 peut ouvrir le backoffice.
   À la première connexion, le site guide la création d'un facteur TOTP ; conserve le secret dans un gestionnaire
   sécurisé et garde l'application d'authentification disponible.
6. **Project Settings > API** : récupérer l'URL, la clé `anon` et la clé `service_role`.

### 2. Gmail

1. Activer la validation en deux étapes sur le compte Google.
2. [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) : créer un mot de passe
   d'application « Portfolio ». Ses 16 caractères vont dans `SMTP_PASS`.

### 3. Vercel

1. Importer le dépôt, puis renseigner les variables de `.env.example` dans les réglages du projet.
   Générer des secrets indépendants : `openssl rand -hex 32` pour `IP_HASH_SALT`,
   `SECURITY_LOG_ENCRYPTION_KEY` et `CRON_SECRET`. Ne change pas `IP_HASH_SALT` tant qu’il existe
   des bannissements actifs ; ne change pas la clé de chiffrement tant que des journaux ou bannissements
   créés avec elle sont encore à conserver, sinon leurs IP ne seront plus déchiffrables.
   Configure aussi `SUPABASE_SERVICE_ROLE_KEY`, désactivée côté navigateur.
2. Nommer le projet `davidtchegnimonhan` pour obtenir `davidtchegnimonhan.vercel.app`. Si l'adresse
   finale est différente, mettre à jour `NEXT_PUBLIC_SITE_URL` et redéployer : le CV et son QR code
   sont régénérés à chaque build.

## Secrets

Les vraies valeurs vont dans `.env.local` (ignoré par git) et dans les variables de Vercel.
`.env.example` est versionné : il ne doit contenir que des exemples vides. La clé `service_role`
donne un accès complet à la base, sans les règles de sécurité : elle ne sort jamais du serveur.
`SECURITY_LOG_ENCRYPTION_KEY` chiffre les IP collectées par Vercel. `CRON_SECRET` autorise le cron
Vercel `/api/cron/security-retention` à supprimer quotidiennement les événements vieux de plus de 30 jours.

## Créations, poèmes et textes

Les visuels livrés avec le site sont dans `public/creations/` (WebP). La section Écriture distingue les
poèmes (vers, acrostiches mis en valeur avec `**P**ar`) et les textes en prose (paragraphes). Tout cela
se modifie ensuite depuis le tableau de bord.

## Articles Medium

La section Écriture lit le flux RSS public de Medium : les nouveaux articles apparaissent seuls en
moins d'une heure, et tout de suite avec le bouton « Actualiser maintenant » du tableau de bord.
Medium ne publie que les dix derniers articles dans son flux. Si le flux est indisponible, la page
affiche un message et conserve un lien direct vers le profil Medium.

## Synchronisation GitHub

La page Projets lit l’API publique GitHub côté serveur toutes les 15 minutes. Un nouveau dépôt est
ajouté s’il est public, non forké, non archivé et marqué avec le topic `portfolio`. Les projets déjà
présentés sont rapprochés par nom ou URL afin d’éviter les doublons.

Pour mettre en avant un déploiement, renseigner son URL HTTPS dans le champ **Website** du dépôt GitHub :
le portfolio ouvre cette URL en priorité et conserve le dépôt comme solution de repli. Aucun token GitHub
n’est nécessaire. Les requêtes API et données Supabase restent côté serveur ; les téléversements d’images
admin utilisent toutefois une requête directe vers le stockage Supabase via une URL signée, visible dans
l’onglet Réseau du navigateur mais sans clé service-role ni requête SQL exposée.

Les write-ups HTB ne sont pas encore synchronisés : aucun lien public de write-up n’a été fourni. Lorsqu’ils
seront publiés sur un dépôt public, un blog ou un flux RSS, il sera possible de les ajouter à Écriture.

## Où modifier quoi

- `src/i18n/dictionaries/fr.ts` et `en.ts` : valeurs éditoriales par défaut et structure bilingue.
- `src/content/data.ts` : valeurs par défaut ; compétences, langues, parcours et projets se modifient ensuite
  depuis **Contenus du site** dans le backoffice.
- `src/content/cms-documents.ts` : validation de forme des documents et des liens avant publication.
- `src/content/fallback.ts` : certifications, événements et poèmes affichés tant que Supabase n'est pas
  branché. Ce fichier est le miroir de `supabase/seed.sql` : modifier les deux ensemble.
- `src/content/cv.ts` : contenu du CV (FR et EN).
- `supabase/` : schéma de la base et données initiales (certifications, événements, poèmes).
- `src/app/globals.css` : les deux thèmes, sous forme de rôles de couleur.
- `src/app/robots.ts`, `src/app/sitemap.ts` et le layout localisé : robots, sitemap, métadonnées, Open Graph
  et données structurées Schema.org pour les moteurs de recherche et les assistants de réponse.

Règle de rédaction : aucun tiret cadratin.

## Favicon

`src/app/icon.svg` et `src/app/apple-icon.png` (iOS, 180 px). Pour changer le sceau, écraser `icon.svg`
puis régénérer l'icône iOS avec sharp, déjà installé par Next.
