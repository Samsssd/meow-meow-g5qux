export type Breed = {
  slug: string;
  name: string;
  origin: string;
  tagline: string;
  description: string;
  characteristics: {
    taille: string;
    poids: string;
    esperanceVie: string;
    pelage: string;
    robe: string;
  };
  temperament: {
    affection: number;
    energie: number;
    sociabilite: number;
    intelligence: number;
    vocalisation: number;
    entretien: number;
  };
  temperamentText: string;
  soins: string[];
  anecdote: string;
  couleurs: string[];
  accent: string;
};

export const breeds: Breed[] = [
  {
    slug: "maine-coon",
    name: "Maine Coon",
    origin: "États-Unis",
    tagline: "Le gentil géant des forêts du Maine",
    description:
      "Le Maine Coon est l'une des plus grandes races de chats domestiques. Doté d'une silhouette puissante, d'une queue en panache et de pinceaux lynx aux oreilles, il conjugue la majesté d'un félin sauvage à la douceur d'un compagnon de salon. C'est un chat patient, joueur et profondément attaché à sa famille.",
    characteristics: {
      taille: "Grande",
      poids: "5 à 11 kg",
      esperanceVie: "12 à 15 ans",
      pelage: "Mi-long, soyeux",
      robe: "Très variée",
    },
    temperament: {
      affection: 5,
      energie: 4,
      sociabilite: 4,
      intelligence: 5,
      vocalisation: 3,
      entretien: 4,
    },
    temperamentText:
      "Surnommé le « chat-chien », le Maine Coon suit ses humains de pièce en pièce sans être envahissant. Il adore l'eau, les jeux d'intelligence et la compagnie des enfants comme des autres animaux.",
    soins: [
      "Brossage deux fois par semaine pour éviter les nœuds",
      "Vérification régulière des dents et des oreilles",
      "Espaces verticaux et arbres à chat robustes",
      "Rationnement alimentaire : prone à l'embonpoint",
    ],
    anecdote:
      "Un Maine Coon nommé Stewie détient le record du monde de la plus grande longueur de chat, avec 123 cm de la truffe à la queue.",
    couleurs: ["roux", "écaille de tortue", "bleu", "noir", "blanc"],
    accent: "var(--moss)",
  },
  {
    slug: "siamois",
    name: "Siamois",
    origin: "Thaïlande",
    tagline: "L'aristocrate bavard au regard saphir",
    description:
      "Élégant et sculptural, le Siamois se reconnaît à son corps svelte, ses marques colorées et ses yeux bleus intenses. C'est un chat d'une intelligence vive, extrêmement vocal et fusionnel avec son humain de cœur. Il ne supporte ni la solitude ni l'indifférence.",
    characteristics: {
      taille: "Moyenne",
      poids: "3 à 5 kg",
      esperanceVie: "15 à 20 ans",
      pelage: "Court, fin",
      robe: "Point coloré",
    },
    temperament: {
      affection: 5,
      energie: 5,
      sociabilite: 4,
      intelligence: 5,
      vocalisation: 5,
      entretien: 2,
    },
    temperamentText:
      "Le Siamois converse. Il commente la journée, réclame l'attention et participe activement à la vie du foyer. C'est un compagnon exigeant mais d'une loyauté touchante.",
    soins: [
      "Brossage hebdomadaire léger",
      "Stimulation mentale quotidienne : puzzles, clicker",
      "Présence ou compagnie pour éviter l'ennui",
      "Litière impeccable : très sensible à la propreté",
    ],
    anecdote:
      "Au royaume de Siam, les Siamois étaient gardiens des temples royaux et héritaient de l'âme des défunts souverains.",
    couleurs: ["seal point", "blue point", "chocolate point", "lilac point"],
    accent: "var(--rose)",
  },
  {
    slug: "british-shorthair",
    name: "British Shorthair",
    origin: "Royaume-Uni",
    tagline: "Le teddy bear à l'aplomb britannique",
    description:
      "Rond, compact et digne, le British Shorthair incarne le calme britannique. Sa fourrure dense comme un pelage de peluche et son visage plein lui donnent un air de ours en peluche. C'est un compagnon équilibré, idéal pour la vie en appartement.",
    characteristics: {
      taille: "Moyenne à grande",
      poids: "4 à 8 kg",
      esperanceVie: "14 à 20 ans",
      pelage: "Court, très dense",
      robe: "Bleue le plus souvent",
    },
    temperament: {
      affection: 3,
      energie: 2,
      sociabilite: 3,
      intelligence: 3,
      vocalisation: 2,
      entretien: 3,
    },
    temperamentText:
      "Indépendant mais fidèle, le British Shorthair préfère les caresses aux bras. Il observe le monde avec une sérénité souveraine et s'entend avec tout le monde, enfants compris.",
    soins: [
      "Brossage hebdomadaire, plus fréquent en mue",
      "Surveiller le poids : tendance à l'embonpoint",
      "Jeux calmes et sessions courtes",
      "Alimentation mesurée et équilibrée",
    ],
    anecdote:
      "Le British Shorthair bleu est l'une des races qui auraient inspiré le sourire du Chat de Chester dans Alice au pays des merveilles.",
    couleurs: ["bleu", "lilac", "cinnamon", "fawn", "colorpoint"],
    accent: "var(--amber)",
  },
  {
    slug: "ragdoll",
    name: "Ragdoll",
    origin: "États-Unis",
    tagline: "La poupée de chiffon qui s'abandonne",
    description:
      "Le Ragdoll doit son nom à une particularité unique : il se relâche totalement quand on le porte. Ce chat au pelage mi-long et aux yeux bleus est d'une douceur exceptionnelle. C'est un compagnon câlin, docile et parfaitement adapté à la vie familiale.",
    characteristics: {
      taille: "Grande",
      poids: "4,5 à 9 kg",
      esperanceVie: "12 à 17 ans",
      pelage: "Mi-long, soyeux",
      robe: "Colorpoint",
    },
    temperament: {
      affection: 5,
      energie: 2,
      sociabilite: 5,
      intelligence: 3,
      vocalisation: 2,
      entretien: 4,
    },
    temperamentText:
      "Le Ragdoll suit son humain partout, accueille les visiteurs à la porte et adore être porté. Il s'adapte aux enfants et aux autres animaux avec une patience rare.",
    soins: [
      "Brossage deux fois par semaine",
      "Éviter les sorties non surveillées : trop confiant",
      "Arbre à chat solide adapté à son gabarit",
      "Bains occasionnels bien acceptés",
    ],
    anecdote:
      "La race fut développée dans les années 1960 par Ann Baker, à Riverside, Californie, à partir d'une chatte nommée Josephine.",
    couleurs: ["seal", "blue", "chocolate", "lilac", "red", "cream"],
    accent: "var(--amber-soft)",
  },
  {
    slug: "bengal",
    name: "Bengal",
    origin: "États-Unis",
    tagline: "Le léopard miniature au feu intérieur",
    description:
      "Le Bengal est un chat athlétique au pelage tacheté ou marbré qui évoque un félin sauvage. Issu de croisements avec le chat léopard du Bengale, il conserve une énergie explosive et une intelligence redoutable. C'est un compagnon pour foyers actifs.",
    characteristics: {
      taille: "Moyenne à grande",
      poids: "4 à 7 kg",
      esperanceVie: "12 à 16 ans",
      pelage: "Court, soyeux, brillant",
      robe: "Spotted ou marbré",
    },
    temperament: {
      affection: 4,
      energie: 5,
      sociabilite: 4,
      intelligence: 5,
      vocalisation: 4,
      entretien: 2,
    },
    temperamentText:
      "Le Bengal grimpe, court, saute et joue dans l'eau. Il faut l'occuper ou il occupe la maison. C'est un athlète brillant qui apprend des tours et ouvre les portes.",
    soins: [
      "Stimulation physique intense quotidienne",
      "Parcours d'agilité et arbres à chat hauts",
      "Jeux d'intelligence et d'apprentissage",
      "Accès à l'eau : fontaines et bassines",
    ],
    anecdote:
      "Le Bengal est l'une des rares races à aimer l'eau : nombreux sont ceux qui rejoignent leur humain sous la douche.",
    couleurs: ["brown spotted", "snow", "silver", "blue", "charcoal"],
    accent: "var(--amber)",
  },
  {
    slug: "persan",
    name: "Persan",
    origin: "Iran",
    tagline: "Le prince de velours au regard d'or",
    description:
      "Le Persan est l'archétype du chat de salon : majestueux, tranquille et d'une élégance intemporelle. Son visage aplati, ses yeux grands et sa fourrure somptueuse en font une créature d'apparence royale. Il vit posément et aime les environnements calmes.",
    characteristics: {
      taille: "Moyenne",
      poids: "3 à 6 kg",
      esperanceVie: "12 à 17 ans",
      pelage: "Long, dense",
      robe: "Très variée",
    },
    temperament: {
      affection: 4,
      energie: 1,
      sociabilite: 3,
      intelligence: 3,
      vocalisation: 1,
      entretien: 5,
    },
    temperamentText:
      "Le Persan est un contemplatif. Il préfère les canapés aux acrobaties et les caresses lentes aux jeux frénétiques. Paisible, il convient parfaitement aux foyers calmes.",
    soins: [
      "Brossage quotidien indispensable",
      "Lavage du visage pour les yeux qui coulent",
      "Climatisation en été : sensible à la chaleur",
      "Alimentation adaptée pour la digestion",
    ],
    anecdote:
      "Le Persan fut introduit en Europe au XVIIe siècle par Pietro della Valle, qui rapporta plusieurs spécimens depuis Ispahan.",
    couleurs: ["blanc", "noir", "bleu", "red", "creme", "tortie"],
    accent: "var(--rose)",
  },
  {
    slug: "sphynx",
    name: "Sphynx",
    origin: "Canada",
    tagline: "Le chat nu au cœur chaud",
    description:
      "Le Sphynx est immédiatement reconnaissable à sa peau nue, plissée et chaude. Sous son apparence extraterrestre se cache un chat d'une affection débordante, vif, curieux et toujours présent. C'est un véritable petit calorifère social.",
    characteristics: {
      taille: "Moyenne",
      poids: "3 à 5 kg",
      esperanceVie: "9 à 15 ans",
      pelage: "Nu / duvet fin",
      robe: "Toutes couleurs de peau",
    },
    temperament: {
      affection: 5,
      energie: 4,
      sociabilite: 5,
      intelligence: 5,
      vocalisation: 4,
      entretien: 5,
    },
    temperamentText:
      "Le Sphynx ne supporte pas la solitude. Il se love contre son humain pour sa chaleur, participe à tout et accueille les invités comme des amis de longue date.",
    soins: [
      "Bain mensuel pour retirer le sébum",
      "Nettoyage des oreilles et des plis",
      "Protection contre le froid et le soleil",
      "Alimentation riche : dépense énergétique élevée",
    ],
    anecdote:
      "La race est née en 1966 à Toronto, d'une portée de chats ordinaires dont un chaton présentait une mutation naturelle de nudité.",
    couleurs: ["rose", "noir", "chocolat", "seal", "tortue"],
    accent: "var(--amber-soft)",
  },
  {
    slug: "norvegien",
    name: "Norvégien",
    origin: "Norvège",
    tagline: "Le chat des Vikings, robuste et forestier",
    description:
      "Le Norvégien est un chat puissant et rustique, adapté aux hivers scandinaves grâce à son pelage imperméable et sa queue touffue. C'est un grimpeur hors pair, agile et curieux, au caractère équilibré entre indépendance et tendresse.",
    characteristics: {
      taille: "Grande",
      poids: "4,5 à 9 kg",
      esperanceVie: "14 à 16 ans",
      pelage: "Mi-long, double, imperméable",
      robe: "Très variée",
    },
    temperament: {
      affection: 4,
      energie: 4,
      sociabilite: 4,
      intelligence: 4,
      vocalisation: 3,
      entretien: 3,
    },
    temperamentText:
      "Le Norvégien aime grimper en hauteur, observer son territoire et chasser des jouets. Il est patient avec les enfants et fidèle à sa famille sans être envahissant.",
    soins: [
      "Brossage hebdomadaire, plus en période de mue",
      "Arbres à chat hauts et solides",
      "Accès aux hauteurs : étagères et hamacs",
      "Espaces de jeu et d'exploration",
    ],
    anecdote:
      "Selon la mythologie nordique, le Norvégien tirait le chariot de la déesse Freyja à travers les cieux.",
    couleurs: ["brown tabby", "bleu tabby", "tortie", "blanc", "red"],
    accent: "var(--moss)",
  },
];

export function getBreedBySlug(slug: string): Breed | undefined {
  return breeds.find((b: Breed) => b.slug === slug);
}

export function getRelatedBreeds(slug: string, count: number = 3): Breed[] {
  return breeds.filter((b: Breed) => b.slug !== slug).slice(0, count);
}

export const traitLabels: { key: keyof Breed["temperament"]; label: string }[] = [
  { key: "affection", label: "Affection" },
  { key: "energie", label: "Énergie" },
  { key: "sociabilite", label: "Sociabilité" },
  { key: "intelligence", label: "Intelligence" },
  { key: "vocalisation", label: "Vocalisation" },
  { key: "entretien", label: "Entretien" },
];
