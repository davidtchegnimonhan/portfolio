-- Contenu initial. Appliquer d'abord les migrations, puis ce seed peut être relancé sans doublonner.

insert into public.certifications (name, issuer, issued_on, expires_on, credential_id, verify_url, badge_path, file_path, position)
values
  (
    'Cybersecurity Fundamentals',
    'IBM SkillsBuild',
    '2025-04-17',
    null,
    '092f65d9-206f-48c4-a8e3-ed36e4873530',
    'https://www.credly.com/badges/092f65d9-206f-48c4-a8e3-ed36e4873530',
    '/certifications/badge-ibm-cybersecurity.png',
    '/certifications/certificat-ibm-cybersecurity-fundamentals.pdf',
    2
  ),
  (
    'Introduction to Critical Infrastructure Protection',
    'OPSWAT Academy',
    '2025-10-24',
    '2026-10-24',
    'PE5t94vJ-g',
    'https://www.credly.com/badges/1f26f12d-68ed-4703-9bb1-8811a1412068',
    '/certifications/badge-opswat-icip.png',
    'https://learn.opswatacademy.com/certificate/PE5t94vJ-g',
    1
  )
on conflict do nothing;

insert into public.events (title, kind, year, month, organizer, role_fr, role_en, description_fr, description_en, photo_path, link, position)
values
  (
    'Flash Hackathon',
    'hackathon',
    2025, null,
    'Communauté des développeurs Bitcoin de Cotonou',
    'Participant',
    'Participant',
    'Nous y avons construit et présenté Keychain Africa, une plateforme décentralisée de gestion et de stockage de mots de passe et de données en local.',
    'We built and pitched Keychain Africa, a decentralized platform for managing and storing passwords and data locally.',
    '/events/flash-hackathon.jpg',
    null,
    2
  ),
  (
    'Hackathon LeRobot',
    'hackathon',
    2025, null,
    'Hugging Face',
    'Équipe électromécanique',
    'Electromechanical team',
    'Construction d’un bras robotique. J’étais dans l’équipe électromécanique, là où le code rencontre la matière.',
    'Building a robotic arm. I was on the electromechanical team, where code meets physical parts.',
    null,
    null,
    5
  ),
  (
    'TRC Bénin',
    'competition',
    2025, null,
    'Bénin',
    'Équipe des Ninjas de l’ombre',
    'Shadow Ninjas team',
    'Dans l’équipe des Ninjas de l’ombre, j’ai travaillé la modélisation 3D des pièces sous SolidWorks.',
    'On the Shadow Ninjas team, I worked on 3D modeling of parts in SolidWorks.',
    null,
    null,
    6
  ),
  (
    'Bitcoin Mastermind',
    'community',
    2025, null,
    null,
    'Participant',
    'Participant',
    'Rencontre communautaire autour du Bitcoin et de ce qui se construit avec au Bénin.',
    'A community gathering around Bitcoin and what is being built with it in Benin.',
    null,
    null,
    7
  ),
  (
    'Hackathon du Novembre Numérique',
    'hackathon',
    2024, 11,
    'Gouvernement béninois',
    'Participant',
    'Participant',
    'Hackathon organisé par le gouvernement béninois dans le cadre du Novembre Numérique.',
    'Hackathon organized by the Beninese government as part of Novembre Numérique.',
    null,
    null,
    3
  ),
  (
    'Squad Com',
    'association',
    null, null,
    'Epitech Bénin',
    'Membre',
    'Member',
    'L’équipe communication d’Epitech Bénin : visuels et contenus pour la vie étudiante.',
    'The communication team of Epitech Benin: visuals and content for student life.',
    '/creations/squad-com.webp',
    null,
    9
  ),
  (
    'EPIHACK',
    'association',
    null, null,
    'Epitech Bénin',
    'Membre',
    'Member',
    'L’association des étudiants d’Epitech Bénin tournés vers la sécurité informatique.',
    'The Epitech Benin student association focused on computer security.',
    null,
    null,
    1
  ),
  (
    'TEKBOT',
    'association',
    null, null,
    'Epitech Bénin',
    'Membre, équipe électromécanique',
    'Member, electromechanical team',
    'Association robotique d’Epitech Bénin. J’y ai participé au sein de l’équipe électromécanique.',
    'Epitech Benin robotics association. I took part in it as part of the electromechanical team.',
    null,
    null,
    8
  ),
  (
    'Discovery 2026',
    'competition',
    2026, null,
    'Epitech Bénin, Africa Design School et Sèmè City',
    'Participant, équipe Blitzkrieg',
    'Participant, Blitzkrieg team',
    'Le challenge d’innovation d’Epitech Bénin, avec Africa Design School et Sèmè City. Édition 2026, « Smart Solutions » : une semaine pour concevoir des solutions d’intelligence artificielle répondant à des besoins réels d’entreprises partenaires. Avec l’équipe Blitzkrieg, nous avons présenté LuxDev Automation.',
    'The innovation challenge of Epitech Benin, with Africa Design School and Sèmè City. The 2026 edition, « Smart Solutions », gave us a week to design artificial intelligence solutions answering real needs of partner companies. With the Blitzkrieg team, we presented LuxDev Automation.',
    null,
    'https://www.instagram.com/p/DUXwhZnjHG3/',
    4
  ),
  (
    'Campagne BDE The Bees',
    'campaign',
    null, null,
    'Epitech Bénin',
    'Porte-parole',
    'Spokesperson',
    'Porte-parole de la liste The Bees pendant la campagne pour le BDE : discours, débats et communication. La liste n’a pas été élue, mais j’y ai appris à porter une idée devant une salle.',
    'Spokesperson for The Bees during the student union campaign: speeches, debates and communication. We did not win, but I learned to carry an idea in front of a room.',
    null,
    null,
    10
  )
on conflict do nothing;

-- Poèmes et textes. Les lettres entre ** ** sont mises en valeur sur le site.
-- Les retours à la ligne des visuels d'origine, dus à la largeur de l'image,
-- ne sont pas repris : seuls les vers le sont.
insert into public.poems (title, kind, year, body, position, published)
values
  (
    'Pâques',
    'poem',
    null,
    E'**P**ar amour, il n’hésita nullement\n**A** se donner corps et âme pour que je sois sauvé de ce jugement.\n**Q**uoi que j’aie été indésirable, pour Lui, j’étais\n**U**nique et précieux.\n**E**nivré par son amour, je me\n**S**oumets pleinement à Sa volonté, car par amour, Il m’a sauvé.',
    1,
    true
  ),
  (
    'Dans son plan',
    'poem',
    null,
    E'À mes yeux, dans son plan, je n’avais qu’une place insignifiante.\nMais Lui, Il m’avait accordé un rôle important,\nRôle que je me vois incapable d’accomplir.\nMais Lui, Il me promet d’être avec moi pour agir.\nJamais je n’ai cru arriver là,\nJe me voyais vaciller ça et là,\nSans retrouver mon chemin, sans connaître ma place.\nEt Lui, Il vient m’éclairer, me montrant mon importance dans son plan\nEt m’aidant à toujours rester confiant. Père, maintenant,\nJe suis prêt pour ce rôle, vas-y, fais de moi ce que tu veux\nAfin que ce monde sache que tu es Dieu\nEt que tu m’as sorti des eaux salées où j’étais,\nEt tu m’as habillé\nPour m’introniser avec toi\nAfin que je puisse régner et impacter comme tu l’avais prévu dans ton plan tout tracé.',
    2,
    true
  ),
  (
    'Pour que nous soyons',
    'poem',
    null,
    E'**P**our que nous soyons\n**A**cquittés de nos péchés, Il\naccepta de mourir pour nous\nsur la croix afin que\n**Q**uiconque croit en Lui soit en\n**U**nité\nd’**E**sprit avec le Père',
    3,
    true
  ),
  (
    'Dieu',
    'prose',
    2023,
    E'Cher.e fils[fille],\n\nTu es mon fils[ma fille] que j’aime le plus et, pour toi, j’ai sacrifié mon fils unique pour ton salut et, par la foi en Lui, tu peux être sauvé. J’ai fait de mon mieux pour te montrer mon amour, et tu ne me fais pas confiance ? Je suis Elyon, le seul qui puisse te sauver.\n\nPour toi, j’ai envoyé mon fils unique mourir pour toi et, par la foi en Lui, tu es sauvé.e.\n\nTu es mon fils[ma fille] que j’aime le plus et, quand tu étais dépressif.ve, j’étais toujours à tes côtés pour te consoler et t’encourager ; lorsque tes amis.es, ta famille, tes proches t’abandonnaient dans les moments difficiles, moi, je restais là, à tes côtés. Je suis celui qui venait à tes côtés et qui te chicottait : « Ne t’inquiète pas, tout ira bien. » Je suis celui-là qui t’illuminait l’esprit.\n\nTu es mon fils[ma fille] et je suis ton papa. Quand tu pleures, souviens-toi que je serai toujours avec toi, je ne te laisserai jamais seul. Je ne peux pas te laisser seul. Viens à moi.\n\nOù que tu sois, je t’aime toujours.\nJe t’aime.\n\nÀ mon fils[ma fille] bien aimé.e, ton Père',
    4,
    true
  ),
  (
    'Cher croyant',
    'prose',
    null,
    E'J’espère que les miracles, le feu et la puissance ne nous ont pas obsédés et n’ont pas pris la place de l’heure ultime de votre conscience ?\n\nJ’espère que la joie, la douceur, la renommée et la fortune ne nous ont pas fait oublier l’essentiel. Les patriarches ont chanté dans nos oreilles : que la venue du Seigneur est proche.\n\nNous vivons tous nos jours pour ce moment. Nous endurons les épreuves et les tourments à cause d’un espoir éternel, cet espoir merveilleux et glorieux ! Le monde nous considère insensés.\n\nMais bénis sont les « fous », car ils sont sages aux yeux de Dieu et ils verront l’arrivée de Dieu.\n\nLe Seigneur vient ! Et bien que cela semble rusé, la vérité est là : les mortalités seront échangées pour l’immortalité ! Et ce, pour l’éternité !\n\nLe critère est toujours la sainteté. Nous devons vivre pour la justice !\n\nPécheurs, repentez-vous et rejoignez cette troupe ! Croyants, réjouissez-vous ! Nous verrons notre Dieu ! Il nous couronnera et sera notre récompense !\n\nPar conséquent, nous devons redresser nos chemins. Nous devons préparer nos cœurs, car Jésus ne plaisantait pas. Il vient vraiment !\n\nAu clavier, votre serviteur David Tchegnimonhan.',
    5,
    true
  ),
  (
    'La mangeoire',
    'prose',
    null,
    E'J’ai eu à faire des choix regrettables, mais pas celui de me confier en Celui qui est né dans une étable.\n\nNé dans une mangeoire, Il commençait déjà, depuis ce lieu d’humilité, à bouleverser le monde.\n\nUn monde qui, aujourd’hui encore, se détourne de Lui. Mais Lui ne détourne jamais Son regard de nous.\n\nEt cette mangeoire me rappelle une chose : c’est vers Lui que je dois me tourner pour me nourrir.\n\nCar Celui qui a été couché dans une mangeoire est devenu pour nous le Pain de Vie. Et chaque jour, Il se donne à tous ceux qui soupirent après Lui.\n\nAlors, malgré mes erreurs, mes mauvais choix et mes détours, il y a un choix que je veux continuer à faire :\n\nMe tourner vers Jésus. Me nourrir de Lui. Et ne jamais chercher ailleurs ce que Lui seul peut donner.',
    6,
    true
  )
on conflict do nothing;

-- Créations livrées avec le site (fichiers dans `public/creations/`).
insert into public.creations (title, category, year, image_path, width, height, position)
values
  ('Squad Com', 'posters', null, '/creations/squad-com.webp', 493, 694, 1),
  ('Bac and Chill', 'flyers', null, '/creations/bac-and-chill.webp', 493, 694, 2),
  ('Le cri de l’Esprit', 'flyers', 2025, '/creations/cri-de-lesprit.webp', 588, 697, 3),
  ('Séminaire des jeunes', 'flyers', 2024, '/creations/seminaire-des-jeunes.webp', 494, 696, 4),
  ('Nuit de prière', 'flyers', 2024, '/creations/nuit-de-priere.webp', 553, 696, 5),
  ('MLC, Pâques', 'social', null, '/creations/mlc-paques.webp', 560, 694, 6),
  ('MLC, Ascension', 'social', null, '/creations/mlc-ascension.webp', 560, 694, 7),
  ('MLC, Pentecôte', 'social', null, '/creations/mlc-pentecost.webp', 560, 694, 8),
  ('Jàngbokk', 'branding', null, '/creations/jangbokk.webp', 700, 694, 9),
  ('Adé Food’s, menu', 'other', null, '/creations/ade-foods-menu.webp', 498, 700, 10),
  ('First love', 'other', null, '/creations/first-love.webp', 390, 692, 11)
on conflict do nothing;
