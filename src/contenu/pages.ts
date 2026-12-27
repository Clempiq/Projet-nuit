import type { Niveau, UniversId } from './types';

export interface PageUnivers { titre: string; description: string; chapo: string; paragraphes: string[]; tresor: string[]; ambiance: string[]; gouter: string }

export const PAGES_UNIVERS: Record<UniversId, PageUnivers> = {
  pirates: {
    titre: 'Chasse au trésor pirate à imprimer', description: 'Une chasse au trésor pirate gratuite à imprimer, de 4 à 12 ans, avec carte, énigmes en rimes et carnet des réponses pour les parents.',
    chapo: 'Le capitaine Barbe-Moussue a laissé un coffre dans votre salon et son perroquet a semé les indices. Il ne manque plus qu’un équipage.',
    paragraphes: ['Le thème pirate marche à tous les âges, parce que tout le monde connaît les règles : une carte, une croix, un coffre. Les enfants entrent dans l’histoire en trente secondes, et vous n’avez presque rien à expliquer.',
      'Pour les plus jeunes, jouez surtout sur les voix : un adulte lit, grogne et tape du pied. Pour les grands, laissez-les lire seuls et gardez le rôle du perroquet qui donne de faux conseils.'],
    tresor: ['Pièces en chocolat', 'Un coffre en carton rempli de billes ou de perles', 'Un bandeau et un cache-œil par enfant', 'Une carte au trésor vierge à dessiner chez soi'],
    ambiance: ['Froissez les cartes et passez un sachet de thé humide sur les bords, puis laissez sécher à plat.', 'Tendez un drap bleu au sol : c’est la mer, on ne marche pas dessus.', 'Donnez une longue-vue (un rouleau d’essuie-tout peint) à celui qui lit.'],
    gouter: 'Un gâteau rectangulaire devient un coffre avec deux biscuits en couvercle. Des quartiers de melon plantés d’une voile en papier font une flotte entière.',
  },
  dinosaures: {
    titre: 'Chasse au trésor dinosaure à imprimer', description: 'Une chasse au trésor dinosaure gratuite à imprimer, de 4 à 12 ans : un œuf perdu, des empreintes et des énigmes à résoudre à la maison.',
    chapo: 'Un œuf de soixante-six millions d’années a roulé jusque chez vous. Vos petits paléontologues ont une heure pour le retrouver avant l’éclosion.',
    paragraphes: ['Les passionnés de dinosaures aiment être pris au sérieux. Donnez-leur un carnet de fouilles et un pinceau : épousseter chaque carte avant de la lire devient un rituel, et ça ralentit gentiment les plus pressés.',
      'L’œuf fait un excellent trésor. Un ballon de baudruche recouvert de papier mâché, vidé puis rempli de surprises, tient très bien ce rôle. Prévoyez deux jours de séchage.'],
    tresor: ['Un gros œuf en papier mâché à casser ensemble', 'Des figurines de dinosaures', 'Des œufs surprises', 'De petits fossiles en pâte à sel, fabriqués la veille'],
    ambiance: ['Découpez des empreintes à trois doigts dans du papier et collez-les au sol entre deux cachettes.', 'Sortez toutes les plantes vertes de la maison dans la même pièce.', 'Un bruit de pas lourds dans une enceinte suffit à faire frissonner.'],
    gouter: 'Un gâteau au chocolat en forme de volcan, avec un coulis de fruits rouges qui déborde. Autour, des biscuits en forme d’os.',
  },
  licornes: {
    titre: 'Chasse au trésor licorne à imprimer', description: 'Une chasse au trésor licorne gratuite à imprimer, dès 4 ans : retrouvez les couleurs de l’arc-en-ciel d’énigme en énigme.',
    chapo: 'L’arc-en-ciel est devenu gris et ses couleurs se sont envolées jusque dans votre maison. Les licornes demandent un coup de sabot.',
    paragraphes: ['Cette histoire se joue sans gagnants ni perdants : tout le groupe répare l’arc-en-ciel ensemble. C’est un bon choix pour les anniversaires où les enfants ne se connaissent pas tous.',
      'Vous pouvez glisser un ruban ou une feuille de couleur avec chaque carte. À la fin, les enfants posent les couleurs côte à côte et l’arc-en-ciel réapparaît sous leurs yeux.'],
    tresor: ['Des bracelets à monter soi-même', 'Des bonbons de toutes les couleurs dans un bocal', 'Des craies ou des feutres pailletés', 'Une corne de licorne en carton par enfant'],
    ambiance: ['Accrochez des rubans aux poignées de porte pour marquer l’entrée de la forêt.', 'Cachez une paillette ou une gommette étoile près de chaque carte.', 'Choisissez un mot magique que tout le groupe prononce avant d’ouvrir une énigme.'],
    gouter: 'Des brochettes de fruits rangés dans l’ordre de l’arc-en-ciel : fraise, clémentine, ananas, kiwi, myrtille, raisin. Deux petits tas de chantilly font les nuages.',
  },
  espace: {
    titre: 'Chasse au trésor espace à imprimer', description: 'Une chasse au trésor espace et fusée gratuite à imprimer, de 4 à 12 ans : retrouvez le moteur perdu et faites redécoller la fusée.',
    chapo: 'La fusée Cacahuète s’est posée en catastrophe sur votre toit. Sans son moteur à étoiles, le commandant ratera le dîner.',
    paragraphes: ['Une mission spatiale donne tout de suite un rôle à chacun : pilote, radio, responsable de l’oxygène. Distribuez les postes avant la première carte, et faites tourner à chaque énigme.',
      'Le compte à rebours est votre meilleur outil. Annoncez « décollage dans dix minutes » quand le groupe s’éparpille : tout le monde se remet au travail.'],
    tresor: ['Des bonbons emballés dans du papier aluminium, façon météorites', 'Des étoiles phosphorescentes', 'Un badge de mission par enfant', 'De petites fusées à ballon à faire décoller dehors'],
    ambiance: ['Fermez les volets et donnez une lampe de poche par équipe.', 'Recouvrez un carton de papier aluminium : c’est le poste de contrôle.', 'Terminez chaque message par « terminé » : les enfants l’adoptent aussitôt.'],
    gouter: 'Des pancakes décorés en planètes, une grande crêpe pour la Lune, et des pailles baptisées tuyaux à oxygène.',
  },
  detectives: {
    titre: 'Chasse au trésor détective à imprimer', description: 'Une enquête policière gratuite à imprimer pour enfants de 4 à 12 ans : qui a volé le gâteau ? Indices, codes et réponses pour les parents.',
    chapo: 'Le goûter a disparu cette nuit, et le coupable s’amuse à laisser des messages. Toute la maison est suspecte, à commencer par le chat.',
    paragraphes: ['C’est le thème préféré des 8-12 ans, parce qu’il transforme chaque énigme en pièce à conviction. Les codes secrets y trouvent naturellement leur place : morse, messages chiffrés, écriture miroir.',
      'Gardez le gâteau d’anniversaire comme trésor : la chasse se termine alors exactement au moment du goûter, sans temps mort et sans négociation.'],
    tresor: ['Le gâteau d’anniversaire lui-même', 'Une loupe par enfant', 'Des carnets et des crayons à papier', 'De l’encre invisible (un feutre et sa petite lampe)'],
    ambiance: ['Semez de vraies miettes devant la première cachette.', 'Préparez un tampon encreur pour relever les empreintes de tous les invités.', 'Tendez une laine rouge entre deux chaises avec des photos de la famille : voilà le tableau des suspects.'],
    gouter: 'Des biscuits croqués d’un seul côté servent de preuves. Numérotez-les avec de petites étiquettes avant de les laisser manger.',
  },
  chevaliers: {
    titre: 'Chasse au trésor chevalier à imprimer', description: 'Une chasse au trésor chevaliers et dragon gratuite à imprimer, de 4 à 12 ans, avec énigmes en rimes et épreuves de courage.',
    chapo: 'Atchoum le dragon a pris la couronne du roi. Il la rendra volontiers, à condition que quelqu’un joue enfin avec lui.',
    paragraphes: ['Ici, le dragon n’est pas à combattre mais à comprendre. Les plus sensibles jouent sans avoir peur, et les plus remuants ont leurs épreuves : les défis entre deux cartes sont faits pour eux.',
      'Commencez par une cérémonie. Chaque enfant met un genou à terre, choisit son nom de chevalier et reçoit une tape sur l’épaule avec une cuillère en bois. Deux minutes suffisent, et ils s’en souviennent longtemps.'],
    tresor: ['Une couronne en carton doré à décorer', 'Des pièces en chocolat dans une bourse en tissu', 'Un blason autocollant par enfant', 'Un parchemin qui les nomme membres de la Table ronde'],
    ambiance: ['Un drap gris sur deux chaises fait un pont-levis très honorable.', 'Laissez un mouchoir géant près d’une cachette : le dragon est passé.', 'Fermez chaque carte avec une gommette rouge en guise de sceau.'],
    gouter: 'Un gâteau carré, quatre cornets de glace retournés aux coins, et voilà un château. Servez le jus de pomme dans une grande cruche.',
  },
  paques: {
    titre: 'Chasse au trésor de Pâques à imprimer', description: 'Une chasse aux œufs avec énigmes, gratuite à imprimer, de 4 à 12 ans : aidez le lapin de Pâques à retrouver son grand panier.',
    chapo: 'Le lapin de Pâques a caché son grand panier, puis il a oublié où. Heureusement, il avait tout noté. En énigmes.',
    paragraphes: ['Une chasse aux œufs classique dure quatre minutes et favorise toujours le plus rapide. Avec des énigmes, tout le monde avance ensemble et le chocolat arrive à la fin, en une seule fois, facile à partager équitablement.',
      'S’il pleut, tout se joue dedans. S’il fait beau, choisissez l’arbre, le pot de fleurs et le banc. Les cachettes du jardin restent groupées dans le parcours, pour ne remettre ses chaussures qu’une fois.'],
    tresor: ['Un grand panier de chocolats à partager', 'Des œufs en bois ou en plastique à remplir', 'Un sachet de graines à planter ensemble', 'Un petit livre par enfant'],
    ambiance: ['Glissez un petit œuf avec chaque carte : le chemin devient aussi gourmand que l’arrivée.', 'Dessinez des pattes de lapin à la farine, avec un pochoir.', 'Attention aux animaux : le chocolat est toxique pour les chiens et les chats, placez-le en hauteur.'],
    gouter: 'Un nid en céréales et chocolat fondu, garni de trois petits œufs. C’est prêt en dix minutes et les enfants peuvent le faire.',
  },
  halloween: {
    titre: 'Chasse au trésor Halloween à imprimer', description: 'Une chasse au trésor Halloween gratuite à imprimer, drôle et pas trop effrayante, de 4 à 12 ans : aidez Gaston le fantôme.',
    chapo: 'Gaston est un fantôme qui a peur du noir. Il a besoin d’enfants courageux pour retrouver sa marmite de bonbons.',
    paragraphes: ['Tous les enfants n’ont pas envie d’avoir peur. Ici, c’est le fantôme qui tremble, et ce sont eux qui le rassurent. On garde l’ambiance d’Halloween sans les cauchemars du soir.',
      'C’est aussi une bonne solution quand il pleut ou quand le quartier ne se prête pas à la tournée des sonnettes. La récolte de bonbons se fait à la maison, au sec.'],
    tresor: ['Une marmite de bonbons', 'Des bracelets lumineux', 'Des tatouages éphémères', 'De la pâte gluante faite maison'],
    ambiance: ['Éteignez les lumières et donnez une lampe de poche à chaque équipe. Dégagez le passage avant.', 'Des ballons blancs avec deux yeux au feutre font une foule de fantômes.', 'Remplacez les bougies par des lampes à pile : les cartes sont en papier.'],
    gouter: 'Des clémentines épluchées avec un brin de menthe deviennent des citrouilles, et des demi-bananes avec deux pépites de chocolat, des fantômes.',
  },
  noel: {
    titre: 'Chasse au trésor de Noël à imprimer', description: 'Une chasse au trésor de Noël gratuite à imprimer, de 4 à 12 ans : retrouvez le paquet égaré par un lutin très étourdi.',
    chapo: 'Gribouille le lutin a perdu un paquet en survolant votre maison. Il a semé des énigmes pour s’en souvenir, et l’une d’elles est arrivée jusqu’à vous.',
    paragraphes: ['Idéal pour offrir un gros cadeau autrement, ou pour occuper les cousins pendant que le repas se termine. Comptez une demi-heure, juste ce qu’il faut entre la bûche et le café.',
      'Vous pouvez aussi cacher un cadeau différent pour chaque enfant au même endroit, avec les prénoms sur les paquets. Personne n’ouvre avant que tout le monde soit arrivé.'],
    tresor: ['Le cadeau trop gros pour le sapin', 'Un jeu de société à essayer tout de suite', 'Des places de cinéma ou de spectacle', 'Une boîte de biscuits à partager'],
    ambiance: ['Une pincée de farine et une petite chaussure suffisent pour les traces de lutin.', 'Accrochez un grelot près de la dernière cachette.', 'Mettez un bonnet à celui qui lit, et faites-le circuler.'],
    gouter: 'Du chocolat chaud, des sablés et une clémentine par lutin. Le reste de bûche fait aussi très bien l’affaire.',
  },
};

export interface PageAge { url: string; ages: string; niveau: Niveau; titre: string; description: string; h1: string; chapo: string; duree: string; etapes: string; enfants: string; sections: { h: string; p: string[] }[] }

export const PAGES_AGE: PageAge[] = [
  {
    url: 'chasse-au-tresor-5-ans', ages: '4 à 6 ans', niveau: 'petits',
    titre: 'Chasse au trésor 5 ans gratuite à imprimer (PDF)', h1: 'Une chasse au trésor pour les 4, 5 et 6 ans',
    description: 'Chasses au trésor gratuites à imprimer en PDF pour enfants de 4, 5 et 6 ans : rimes courtes, ombres et images. Aucune lecture nécessaire.',
    chapo: 'À cet âge, on ne lit pas encore, mais on court très vite. Un adulte dit deux petites rimes, les enfants devinent, et tout le monde file à la cachette suivante.',
    duree: '15 à 25 minutes', etapes: '4 à 6 étapes', enfants: '6 enfants, un adulte',
    sections: [
      { h: 'Ce qui marche à 5 ans', p: ['Des énigmes à écouter ou à regarder, jamais à lire. Une ombre à reconnaître, un labyrinthe à suivre du doigt, une image coupée en morceaux.', 'Des cachettes à leur hauteur et déjà connues : le lit, le doudou, le frigo. Laissez dépasser un coin de la carte : trouver tout de suite fait partie du plaisir.'] },
      { h: 'Ce qui marche moins bien', p: ['Plus de six étapes, l’attention s’envole. Et une course avec un premier et un dernier finit souvent en larmes : gardez un seul groupe, et faites ouvrir une carte à chacun.', 'Évitez aussi les cachettes en hauteur, derrière un radiateur ou près de la cuisinière. À cet âge, ils grimpent avant de réfléchir.'] },
    ],
  },
  {
    url: 'chasse-au-tresor-8-ans', ages: '7 à 9 ans', niveau: 'moyens',
    titre: 'Chasse au trésor 7, 8 et 9 ans gratuite à imprimer (PDF)', h1: 'Une chasse au trésor pour les 7, 8 et 9 ans',
    description: 'Chasses au trésor gratuites à imprimer en PDF pour enfants de 7, 8 et 9 ans : devinettes en rimes, voyelles envolées et réponses pour les parents.',
    chapo: 'C’est l’âge d’or de la chasse au trésor. Ils lisent, ils cherchent, ils adorent les codes secrets, et ils croient encore un peu au perroquet.',
    duree: '30 à 45 minutes', etapes: '6 à 9 étapes', enfants: '8 enfants, ou deux équipes de 5',
    sections: [
      { h: 'Ce qui marche à 8 ans', p: ['Varier. Une devinette, puis un code, puis un labyrinthe : chaque enfant a son moment, le matheux comme le bavard. Faites tourner la lecture pour que personne ne garde les cartes.', 'Les messages à écrire en miroir et les lettres mélangées font toujours leur effet. Prévoyez un crayon par enfant, sinon les disputes commencent là.'] },
      { h: 'À partir de huit invités, deux équipes', p: ['Au-delà de six ou sept enfants, les derniers n’entendent plus rien. Deux équipes de quatre règlent la question, si elles suivent les mêmes cachettes dans un ordre différent.', 'C’est ce que prépare la grande chasse de Farfouillo : deux parcours qui ne se croisent pas et un seul trésor à l’arrivée.'] },
    ],
  },
  {
    url: 'chasse-au-tresor-10-ans', ages: '10 à 12 ans', niveau: 'grands',
    titre: 'Chasse au trésor 10, 11 et 12 ans gratuite à imprimer (PDF)', h1: 'Une chasse au trésor pour les 10, 11 et 12 ans',
    description: 'Chasses au trésor gratuites à imprimer en PDF pour enfants de 10, 11 et 12 ans : énigmes à double sens, code de César et corrigé.',
    chapo: 'Ne leur dites pas « chasse au trésor », dites « enquête » ou « mission ». Ensuite, donnez-leur un code vraiment difficile et regardez-les oublier leur téléphone.',
    duree: '45 à 70 minutes', etapes: '8 à 12 étapes', enfants: '2 à 6 joueurs par équipe',
    sections: [
      { h: 'Ce qui marche à 10 ans', p: ['La résistance. Une énigme trop simple les vexe, une énigme qui les bloque deux minutes les passionne. Le code de César, le morse et les mots mêlés à message caché sont à leur niveau.', 'Le double sens leur plaît aussi. « Quand on chante faux, on dit mon nom » : celui qui trouve la casserole savoure sa victoire.'] },
      { h: 'Laissez-les seuls, ou presque', p: ['Donnez un seul coup de pouce par équipe, à utiliser quand elle veut. Ils le gardent précieusement, et souvent ne s’en servent pas.', 'Pour les plus compétitifs, chronométrez. Pour les autres, comptez plutôt les fous rires.'] },
    ],
  },
];

export const QUESTIONS_ACCUEIL: [string, string][] = [
  ['C’est vraiment gratuit ?', 'Oui, la petite chasse est gratuite : tous les thèmes, trois niveaux d’âge, jusqu’à cinq étapes et le carnet des réponses, sans inscription.'],
  ['Comment les énigmes connaissent-elles ma maison ?', 'Vous cochez vos cachettes parmi une soixantaine d’objets, du réfrigérateur à la balançoire. Chacun a ses propres énigmes, écrites pour trois niveaux d’âge. Farfouillo les met dans le bon ordre et ajoute l’histoire.'],
  ['Que devient le prénom de mon enfant ?', 'Il reste dans votre navigateur. Le PDF est fabriqué sur votre appareil, rien n’est envoyé sur un serveur et il n’y a pas de compte à créer.'],
  ['Combien de temps faut-il pour tout préparer ?', 'Quelques minutes pour choisir, le temps d’imprimer et de couper les cartes, puis un tour de la maison pour les cacher. Le carnet des parents indique où va chaque carte.'],
  ['Et si les enfants restent bloqués ?', 'Le carnet des parents donne la réponse et un coup de pouce pour chaque énigme. Sur la page d’impression, vous pouvez aussi remplacer une énigme ou écrire la vôtre.'],
  ['Je n’ai pas d’imprimante, je fais comment ?', 'Téléchargez le PDF et portez-le sur une clé USB chez un imprimeur, dans une papeterie ou au supermarché. Le noir et blanc fonctionne aussi très bien.'],
];

// Six cachettes différentes d'un thème à l'autre, pour que chaque page apporte ses propres énigmes
export const INDICES: Record<UniversId, string[]> = {
  pirates: ['baignoire', 'lit', 'escalier', 'arbre', 'valise', 'evier'], dinosaures: ['plante', 'arrosoir', 'aspirateur', 'cabane', 'jouets', 'tapis'], licornes: ['miroir', 'fleurs', 'rideau', 'doudou', 'oreiller', 'balancoire'],
  espace: ['lampe', 'microondes', 'tele', 'reveil', 'machine', 'telecommande'], detectives: ['armoire', 'photo', 'linge', 'manteau', 'livre', 'horloge'], chevaliers: ['fauteuil', 'porte', 'table', 'balai', 'casserole', 'portail'],
  paques: ['fleurs', 'arbre', 'lettres', 'arrosoir', 'chaussures', 'fruits'], halloween: ['balai', 'miroir', 'casserole', 'escalier', 'rideau', 'horloge'], noel: ['chaussettes', 'frigo', 'manteau', 'jeux', 'canape', 'coussin'],
};
