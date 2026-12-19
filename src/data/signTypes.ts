/**
 * Sign types (plan 1, 6, 7.4). Text is DRAFT: general trade knowledge written for the
 * copywriter and the owner to correct. Nothing here is a claim about Medialux's own
 * capacity, prices or warranties: those stay as visible "à confirmer" tags on the pages.
 * `lifespan` rows are typical industry figures (LED ratings, materials, energy at about
 * 0,11 $/kWh, the Hydro-Québec small-business rate), not Medialux guarantees.
 */
import type { ImageMetadata } from 'astro';
import type { DiagramKind } from '../components/OptionDiagram.astro';
import alAmine from '../assets/projects/al-amine/pizza.jpg';
import centreDib from '../assets/projects/centre-dib/pylon.jpg';
import crustys from '../assets/projects/crustys/logo.jpg';
import espressoNight from '../assets/projects/hotel-espresso/night.webp';
import julietteChocolat from '../assets/projects/juliette-chocolat/fascia.webp';
import loftClubBeaute from '../assets/projects/loft-club-beaute/blade.webp';
import type { RouteKey } from '../i18n/routes';

type L = { fr: string; en: string };
type LL = { fr: string[]; en: string[] };

export type SignTypeId =
  | 'channel-letters'
  | 'led-logo'
  | 'fascia'
  | 'neon'
  | 'light-boxes'
  | 'pylons'
  | 'blade'
  | 'interior';

interface SignTypeBase {
  id: SignTypeId;
  slug: L;
  name: L;
  short: L;
  intro: L;
  /** `diagram`: the shop drawing shown above the option (OptionDiagram.astro) */
  variants?: { name: L; text: L; diagram?: DiagramKind }[];
  choose?: { pros: LL; cons: LL };
  /** Typical lifespan and energy use, as spec rows */
  lifespan?: { label: L; value: L }[];
  priceFactors?: LL;
  faq?: { q: L; a: L }[];
  photoCaption: L;
  /** A real project photo for the page and the list; the caption becomes its alt text */
  photo?: ImageMetadata;
  /** Kept in the data but left off the site (no page, not in any list or form) */
  hidden?: boolean;
}

/** Own page (and route) only for the main sign types; the others link to the quote form. */
export type SignType = SignTypeBase &
  ({ page: true; route: RouteKey } | { page: false; route?: never });
export type PagedSignType = Extract<SignType, { page: true }>;
export const hasPage = (s: SignType): s is PagedSignType => s.page;

const allSignTypes: SignType[] = [
  {
    id: 'channel-letters',
    route: 'channelLetters',
    page: true,
    slug: { fr: 'lettres-lumineuses', en: 'channel-letters' },
    name: { fr: 'Lettres lumineuses', en: 'Channel letters' },
    short: {
      fr: 'Des lettres en relief, une par une, éclairées de l’intérieur ou de l’arrière.',
      en: 'Individual 3D letters, lit from inside or from behind.',
    },
    intro: {
      fr: 'Chaque lettre est une petite boîte : un fond, des côtés en aluminium plié (les « retours »), des modules DEL à l’intérieur et une face en acrylique. Montées une à une sur la façade, elles se lisent de loin, le jour comme la nuit.',
      en: 'Each letter is a small box: a back, bent aluminum sides (the “returns”), LED modules inside and an acrylic face. Mounted one by one on the façade, they read from a distance, day and night.',
    },
    variants: [
      {
        name: { fr: 'Éclairage frontal', en: 'Front-lit' },
        diagram: 'front-lit',
        text: {
          fr: 'La face en acrylique laisse passer la lumière. C’est l’option la plus lisible la nuit.',
          en: 'Light shines through the acrylic face. The most legible option at night.',
        },
      },
      {
        name: { fr: 'Rétroéclairage (halo)', en: 'Halo-lit (back-lit)' },
        diagram: 'halo-lit',
        text: {
          fr: 'La face est opaque et la lumière sort par l’arrière : elle dessine un halo sur le mur. Un rendu plus discret, souvent choisi pour les cliniques, les bureaux et les boutiques.',
          en: 'The face is opaque and light comes out the back, drawing a halo on the wall. A quieter look, often chosen by clinics, offices and boutiques.',
        },
      },
      {
        name: { fr: 'Frontal et halo', en: 'Front and halo-lit' },
        diagram: 'front-halo',
        text: {
          fr: 'Les deux à la fois : une face lumineuse et un halo sur le mur.',
          en: 'Both at once: a lit face and a halo on the wall.',
        },
      },
      {
        name: { fr: 'Non lumineuses', en: 'Non-lit' },
        diagram: 'non-lit',
        text: {
          fr: 'Des lettres en relief sans éclairage, découpées en aluminium, en acrylique ou en PVC.',
          en: 'Dimensional letters without lighting, cut from aluminum, acrylic or PVC.',
        },
      },
      {
        name: { fr: 'Fixation directe ou sur rail', en: 'Direct mount or raceway' },
        diagram: 'mount',
        text: {
          fr: 'Fixées directement au mur, ou montées sur un rail (raceway) qui cache le filage et limite le nombre de trous dans la façade.',
          en: 'Fixed straight to the wall, or mounted on a raceway that hides the wiring and limits the number of holes in the façade.',
        },
      },
    ],
    choose: {
      pros: {
        fr: [
          'Très lisibles de loin, de jour comme de nuit.',
          'Chaque lettre est séparée : elles s’adaptent aux façades irrégulières.',
          'Un rendu haut de gamme qui reprend exactement le lettrage du logo.',
        ],
        en: [
          'Highly legible from a distance, day and night.',
          'Each letter is separate, so they fit irregular façades.',
          'A premium look that matches the logo lettering exactly.',
        ],
      },
      cons: {
        fr: [
          'Plus coûteuses qu’un caisson lumineux de même taille.',
          'En fixation directe, chaque lettre demande un passage de fil dans le mur.',
        ],
        en: [
          'Cost more than a light box of the same size.',
          'Direct-mounted letters each need a wire passage through the wall.',
        ],
      },
    },
    lifespan: [
      {
        label: { fr: 'Modules DEL', en: 'LED modules' },
        value: {
          fr: 'Environ 50 000 heures, soit une dizaine d’années allumées 12 h par jour',
          en: 'About 50,000 hours, roughly 10 years lit 12 hours a day',
        },
      },
      {
        label: { fr: 'Bloc d’alimentation', en: 'Power supply' },
        value: {
          fr: '5 à 10 ans; c’est généralement la première pièce à remplacer',
          en: '5 to 10 years; usually the first part to replace',
        },
      },
      {
        label: { fr: 'Lettres', en: 'Letters' },
        value: {
          fr: 'Aluminium et acrylique : 15 à 20 ans et plus',
          en: 'Aluminum and acrylic: 15 to 20+ years',
        },
      },
      {
        label: { fr: 'Consommation', en: 'Energy use' },
        value: {
          fr: 'Environ 10 à 25 W par lettre de 60 cm. Dix lettres allumées 12 h par jour : environ 50 à 120 $ d’électricité par année',
          en: 'About 10 to 25 W per 60 cm (24") letter. Ten letters lit 12 hours a day: about $50 to $120 of electricity a year',
        },
      },
    ],
    priceFactors: {
      fr: [
        'Le nombre de lettres et leur hauteur',
        'Le type d’éclairage (frontal, halo, les deux)',
        'Les couleurs et les matériaux de la face',
        'La fixation (directe ou sur rail) et la hauteur d’installation',
        'Les permis exigés par la municipalité',
      ],
      en: [
        'The number of letters and their height',
        'The type of lighting (front, halo, both)',
        'Face colours and materials',
        'Mounting (direct or raceway) and installation height',
        'Permits required by the city',
      ],
    },
    faq: [
      {
        q: {
          fr: 'Combien de temps durent les modules DEL?',
          en: 'How long do the LED modules last?',
        },
        a: {
          fr: 'Les fabricants évaluent généralement leurs modules à des dizaines de milliers d’heures. La durée réelle dépend de la qualité des modules, du bloc d’alimentation et de la chaleur.',
          en: 'Manufacturers usually rate their modules for tens of thousands of hours. Real life depends on module quality, the power supply and heat.',
        },
      },
      {
        q: {
          fr: 'Peut-on réutiliser des lettres lors d’un déménagement?',
          en: 'Can letters be reused when we move?',
        },
        a: {
          fr: 'Souvent, oui : les lettres se démontent et se réinstallent. Il faut vérifier leur état et les exigences du nouvel emplacement.',
          en: 'Often, yes: letters can be taken down and reinstalled. Their condition and the new location’s rules need checking.',
        },
      },
    ],
    photoCaption: {
      fr: 'Lettres lumineuses verticales de l’Hôtel Espresso, allumées de nuit',
      en: 'Hôtel Espresso vertical channel letters, lit at night',
    },
    photo: espressoNight,
  },
  {
    id: 'led-logo',
    route: 'ledLogo',
    page: true,
    slug: { fr: 'logos-lumineux-del', en: 'led-logo-signs' },
    name: { fr: 'Logos lumineux DEL', en: 'LED logo signs' },
    short: {
      fr: 'Le logo découpé et éclairé comme une forme, seul ou avec des lettres.',
      en: 'The logo cut and lit as a shape, alone or with letters.',
    },
    intro: {
      fr: 'Un logo lumineux reprend la forme exacte de votre symbole : découpé, monté en relief et éclairé par DEL. Il se combine souvent avec des lettres lumineuses, à l’extérieur comme à l’intérieur, à l’accueil d’un bureau ou d’une clinique.',
      en: 'A lit logo follows the exact shape of your symbol: cut, built in relief and lit with LEDs. It is often combined with channel letters, outdoors or indoors, at an office or clinic reception.',
    },
    variants: [
      {
        name: { fr: 'Logo en boîtier découpé', en: 'Shaped logo cabinet' },
        diagram: 'logo-cabinet',
        text: {
          fr: 'Un boîtier qui suit le contour du logo, avec une face en acrylique éclairée.',
          en: 'A cabinet that follows the logo outline, with a lit acrylic face.',
        },
      },
      {
        name: { fr: 'Logo en relief rétroéclairé', en: 'Halo-lit dimensional logo' },
        diagram: 'logo-halo',
        text: {
          fr: 'Le logo est opaque et la lumière l’entoure d’un halo sur le mur.',
          en: 'The logo is opaque and light surrounds it with a halo on the wall.',
        },
      },
      {
        name: { fr: 'Logo d’accueil intérieur', en: 'Indoor reception logo' },
        diagram: 'logo-indoor',
        text: {
          fr: 'Un logo en relief, lumineux ou non, derrière le comptoir d’accueil.',
          en: 'A dimensional logo, lit or not, behind the reception desk.',
        },
      },
    ],
    choose: {
      pros: {
        fr: [
          'Votre symbole devient reconnaissable même sans texte.',
          'Fonctionne à l’intérieur comme à l’extérieur.',
        ],
        en: ['Your symbol becomes recognisable even without text.', 'Works indoors and outdoors.'],
      },
      cons: {
        fr: ['Les logos très détaillés demandent d’être simplifiés pour rester lisibles de loin.'],
        en: ['Very detailed logos need simplifying to stay legible from a distance.'],
      },
    },
    lifespan: [
      {
        label: { fr: 'Modules DEL', en: 'LED modules' },
        value: {
          fr: 'Environ 50 000 heures, soit une dizaine d’années allumées 12 h par jour',
          en: 'About 50,000 hours, roughly 10 years lit 12 hours a day',
        },
      },
      {
        label: { fr: 'Bloc d’alimentation', en: 'Power supply' },
        value: {
          fr: '5 à 10 ans; c’est généralement la première pièce à remplacer',
          en: '5 to 10 years; usually the first part to replace',
        },
      },
      {
        label: { fr: 'Face en acrylique', en: 'Acrylic face' },
        value: {
          fr: '10 ans et plus; une face imprimée peut pâlir plus tôt au soleil',
          en: '10+ years; a printed face can fade sooner in direct sun',
        },
      },
      {
        label: { fr: 'Consommation', en: 'Energy use' },
        value: {
          fr: 'Environ 50 à 100 W par mètre carré de face éclairée. Un logo de 1 m² allumé 12 h par jour : environ 25 à 50 $ par année',
          en: 'About 50 to 100 W per square metre of lit face. A 1 m² logo lit 12 hours a day: about $25 to $50 a year',
        },
      },
    ],
    priceFactors: {
      fr: [
        'La taille et la complexité du contour',
        'Le nombre de couleurs',
        'L’éclairage (face, halo, les deux)',
        'L’emplacement : intérieur ou extérieur',
      ],
      en: [
        'Size and outline complexity',
        'Number of colours',
        'Lighting (face, halo, both)',
        'Location: indoors or outdoors',
      ],
    },
    faq: [
      {
        q: {
          fr: 'Mon logo n’existe qu’en image. Est-ce un problème?',
          en: 'My logo only exists as an image. Is that a problem?',
        },
        a: {
          fr: 'Non. Notre studio de design peut redessiner votre logo en fichier vectoriel avant la fabrication.',
          en: 'No. Our design studio can redraw your logo as a vector file before fabrication.',
        },
      },
    ],
    photoCaption: {
      fr: 'Enseigne lumineuse en forme de pointe de pizza de la Boulangerie Al-Amine',
      en: 'Boulangerie Al-Amine’s pizza-slice LED sign',
    },
    photo: alAmine,
  },
  {
    id: 'fascia',
    route: 'fascia',
    page: true,
    slug: { fr: 'enseignes-de-facade', en: 'fascia-signs' },
    name: { fr: 'Enseignes de façade', en: 'Fascia signs' },
    short: {
      fr: 'Un panneau ou un ensemble de lettres sur la façade, au-dessus de l’entrée.',
      en: 'A panel or letter set on the façade, above the entrance.',
    },
    intro: {
      fr: 'L’enseigne de façade occupe le bandeau au-dessus de votre vitrine. Elle peut être un panneau en aluminium composite avec lettrage, un panneau qui porte des lettres lumineuses ou un caisson éclairé, selon la façade, le budget et les exigences du propriétaire.',
      en: 'A fascia sign sits in the band above your storefront. It can be an aluminum composite panel with lettering, a panel carrying channel letters, or a lit cabinet, depending on the façade, the budget and the landlord’s requirements.',
    },
    variants: [
      {
        name: { fr: 'Panneau avec lettrage', en: 'Panel with lettering' },
        diagram: 'fascia-panel',
        text: {
          fr: 'Un panneau en aluminium composite avec vinyle imprimé ou lettres découpées.',
          en: 'An aluminum composite panel with printed vinyl or cut letters.',
        },
      },
      {
        name: { fr: 'Panneau et lettres lumineuses', en: 'Panel with channel letters' },
        diagram: 'fascia-letters',
        text: {
          fr: 'Le panneau sert de fond et cache le filage des lettres lumineuses.',
          en: 'The panel acts as a backdrop and hides the channel letter wiring.',
        },
      },
      {
        name: { fr: 'Éclairage extérieur', en: 'External lighting' },
        diagram: 'fascia-lit',
        text: {
          fr: 'Un panneau non lumineux éclairé par des projecteurs, une solution économique.',
          en: 'A non-lit panel lit by projectors, an economical option.',
        },
      },
    ],
    choose: {
      pros: {
        fr: [
          'Utilise l’espace prévu par l’immeuble pour l’affichage.',
          'Plusieurs niveaux de budget possibles.',
        ],
        en: [
          'Uses the space the building sets aside for signage.',
          'Works at several budget levels.',
        ],
      },
      cons: {
        fr: ['Les dimensions sont souvent imposées par le propriétaire et la municipalité.'],
        en: ['Dimensions are often set by the landlord and the city.'],
      },
    },
    lifespan: [
      {
        label: { fr: 'Panneau en aluminium composite', en: 'Aluminum composite panel' },
        value: { fr: '15 à 20 ans et plus', en: '15 to 20+ years' },
      },
      {
        label: { fr: 'Vinyle imprimé ou découpé', en: 'Printed or cut vinyl' },
        value: {
          fr: 'Vinyle coulé : 7 à 10 ans à l’extérieur; vinyle calandré : 3 à 5 ans',
          en: 'Cast vinyl: 7 to 10 years outdoors; calendered vinyl: 3 to 5 years',
        },
      },
      {
        label: { fr: 'Éclairage DEL', en: 'LED lighting' },
        value: {
          fr: 'Lettres lumineuses ou projecteurs : environ 50 000 heures',
          en: 'Channel letters or projectors: about 50,000 hours',
        },
      },
      {
        label: { fr: 'Consommation', en: 'Energy use' },
        value: {
          fr: 'Projecteurs DEL : environ 30 à 50 W chacun; un bandeau de 6 m en demande souvent deux ou trois',
          en: 'LED projectors: about 30 to 50 W each; a 6 m (20 ft) band often needs two or three',
        },
      },
    ],
    priceFactors: {
      fr: [
        'La longueur du bandeau',
        'Le type de panneau et de lettrage',
        'L’éclairage choisi',
        'L’accès à la façade pour l’installation',
      ],
      en: [
        'The length of the sign band',
        'Panel and lettering type',
        'The chosen lighting',
        'Access to the façade for installation',
      ],
    },
    faq: [
      {
        q: {
          fr: 'Le propriétaire doit-il approuver l’enseigne?',
          en: 'Does the landlord need to approve the sign?',
        },
        a: {
          fr: 'Dans la plupart des centres commerciaux et immeubles, oui. Nous pouvons préparer les dessins à soumettre.',
          en: 'In most plazas and buildings, yes. We can prepare the drawings to submit.',
        },
      },
    ],
    photoCaption: {
      fr: 'Enseigne de façade de Juliette & Chocolat, au-dessus de la vitrine',
      en: 'Juliette & Chocolat fascia sign, above the storefront',
    },
    photo: julietteChocolat,
  },
  {
    id: 'neon',
    route: 'neon',
    page: true,
    // Hidden until there is a photo of a client's neon sign (owner request, 2026-12-18)
    hidden: true,
    slug: { fr: 'neon', en: 'neon-signs' },
    name: { fr: 'Néons', en: 'Neon signs' },
    short: {
      fr: 'Le néon de verre, ou le néon DEL flexible qui en reprend l’effet.',
      en: 'Glass neon, or flexible LED neon that gives the same look.',
    },
    intro: {
      fr: 'Le néon trace une ligne de lumière continue : une signature, un mot, un dessin. On le fabrique aujourd’hui surtout en néon DEL, un tube souple en silicone éclairé par des DEL, plus léger et plus robuste que le verre. Il s’installe à l’intérieur comme à l’extérieur.',
      en: 'Neon draws a continuous line of light: a signature, a word, a drawing. Today it is mostly made with LED neon, a flexible silicone tube lit by LEDs, lighter and tougher than glass. It works indoors and outdoors.',
    },
    variants: [
      {
        name: { fr: 'Néon DEL', en: 'LED neon' },
        diagram: 'neon-led',
        text: {
          fr: 'Basse tension, peu énergivore, résistant aux chocs. Monté sur un panneau d’acrylique transparent.',
          en: 'Low voltage, energy-efficient, shock-resistant. Mounted on a clear acrylic backer.',
        },
      },
      {
        name: { fr: 'Néon de verre', en: 'Glass neon' },
        diagram: 'neon-glass',
        text: {
          fr: 'Des tubes de verre pliés à la main et remplis de gaz. Une lueur unique, mais plus fragile.',
          en: 'Glass tubes bent by hand and filled with gas. A unique glow, but more fragile.',
        },
      },
    ],
    choose: {
      pros: {
        fr: [
          'Un effet chaleureux, idéal pour les restaurants, bars et vitrines.',
          'Le néon DEL se plie à presque n’importe quel dessin.',
        ],
        en: [
          'A warm effect, ideal for restaurants, bars and windows.',
          'LED neon bends to almost any drawing.',
        ],
      },
      cons: {
        fr: ['Les lignes très fines ou les petits détails se lisent mal de loin.'],
        en: ['Very thin lines or small details read poorly from a distance.'],
      },
    },
    lifespan: [
      {
        label: { fr: 'Néon DEL', en: 'LED neon' },
        value: { fr: '30 000 à 50 000 heures', en: '30,000 to 50,000 hours' },
      },
      {
        label: { fr: 'Néon de verre', en: 'Glass neon' },
        value: {
          fr: 'Tubes : 8 à 15 ans; transformateur : 5 à 10 ans',
          en: 'Tubes: 8 to 15 years; transformer: 5 to 10 years',
        },
      },
      {
        label: { fr: 'Consommation, néon DEL', en: 'Energy use, LED neon' },
        value: {
          fr: 'Environ 8 à 15 W par mètre de tube',
          en: 'About 8 to 15 W per metre of tube',
        },
      },
      {
        label: { fr: 'Consommation, néon de verre', en: 'Energy use, glass neon' },
        value: {
          fr: 'Environ 3 à 5 fois plus que le néon DEL, pour le même dessin',
          en: 'About 3 to 5 times more than LED neon, for the same drawing',
        },
      },
    ],
    priceFactors: {
      fr: [
        'La longueur totale de tube',
        'Le nombre de couleurs',
        'Le panneau de support et la fixation',
        'Intérieur ou extérieur',
      ],
      en: [
        'Total tube length',
        'Number of colours',
        'Backer panel and mounting',
        'Indoor or outdoor',
      ],
    },
    faq: [
      {
        q: {
          fr: 'Le néon DEL ressemble-t-il vraiment au néon de verre?',
          en: 'Does LED neon really look like glass neon?',
        },
        a: {
          fr: 'De loin, l’effet est très proche. De près, la lumière du néon DEL est plus uniforme.',
          en: 'From a distance the effect is very close. Up close, LED neon light is more even.',
        },
      },
    ],
    photoCaption: { fr: 'Néon DEL allumé sur un mur', en: 'Lit LED neon on a wall' },
  },
  {
    id: 'light-boxes',
    route: 'lightBoxes',
    page: true,
    slug: { fr: 'caissons-lumineux', en: 'light-boxes' },
    name: { fr: 'Caissons lumineux', en: 'Light boxes' },
    short: {
      fr: 'Un boîtier éclairé avec une face translucide imprimée.',
      en: 'A lit cabinet with a printed translucent face.',
    },
    intro: {
      fr: 'Le caisson lumineux est un boîtier en aluminium éclairé de l’intérieur par des DEL et fermé par une face translucide imprimée. C’est la façon la plus économique d’avoir une grande enseigne lumineuse, et la face se remplace facilement quand l’image change.',
      en: 'A light box is an aluminum cabinet lit from inside by LEDs and closed with a printed translucent face. It is the most economical way to get a large lit sign, and the face is easy to replace when the branding changes.',
    },
    variants: [
      {
        name: { fr: 'Simple face', en: 'Single-sided' },
        diagram: 'box-single',
        text: {
          fr: 'Fixé à plat sur la façade, avec une seule face éclairée.',
          en: 'Mounted flat on the façade, with one lit face.',
        },
      },
      {
        name: { fr: 'Double face, en drapeau', en: 'Double-sided, projecting' },
        diagram: 'box-double',
        text: {
          fr: 'Perpendiculaire au mur, sur une potence : on le voit des deux côtés du trottoir.',
          en: 'Perpendicular to the wall on a bracket, so it is seen from both directions along the sidewalk.',
        },
      },
      {
        name: { fr: 'Lettres poussées', en: 'Push-through letters' },
        diagram: 'box-pushthrough',
        text: {
          fr: 'Une face en aluminium découpée que traversent des lettres en acrylique : seule l’écriture s’allume. Un rendu plus haut de gamme.',
          en: 'A routed aluminum face with acrylic letters pushed through it, so only the lettering lights up. A more upscale look.',
        },
      },
    ],
    choose: {
      pros: {
        fr: [
          'Le format lumineux le moins coûteux, à taille égale.',
          'Une grande surface pour un logo, des couleurs ou une image.',
          'La face se remplace sans changer le caisson.',
        ],
        en: [
          'The least expensive lit format for the size.',
          'A large surface for a logo, colours or an image.',
          'The face can be replaced without changing the cabinet.',
        ],
      },
      cons: {
        fr: [
          'Un rendu plus « boîte » que des lettres détachées.',
          'Certaines municipalités et certains propriétaires limitent les caissons à face pleine.',
        ],
        en: [
          'A boxier look than individual letters.',
          'Some cities and landlords restrict full-face light boxes.',
        ],
      },
    },
    lifespan: [
      {
        label: { fr: 'Modules DEL', en: 'LED modules' },
        value: {
          fr: 'Environ 50 000 heures, soit une dizaine d’années allumées 12 h par jour',
          en: 'About 50,000 hours, roughly 10 years lit 12 hours a day',
        },
      },
      {
        label: { fr: 'Bloc d’alimentation', en: 'Power supply' },
        value: {
          fr: '5 à 10 ans; c’est généralement la première pièce à remplacer',
          en: '5 to 10 years; usually the first part to replace',
        },
      },
      {
        label: { fr: 'Face', en: 'Face' },
        value: {
          fr: 'Polycarbonate ou acrylique : 7 à 10 ans; l’impression peut pâlir plus tôt au soleil',
          en: 'Polycarbonate or acrylic: 7 to 10 years; the print can fade sooner in direct sun',
        },
      },
      {
        label: { fr: 'Consommation', en: 'Energy use' },
        value: {
          fr: 'Environ 50 à 100 W par mètre carré de face. Un caisson de 1 × 3 m allumé 12 h par jour : environ 70 à 145 $ par année',
          en: 'About 50 to 100 W per square metre of face. A 1 × 3 m box lit 12 hours a day: about $70 to $145 a year',
        },
      },
    ],
    priceFactors: {
      fr: [
        'Les dimensions du caisson',
        'Simple ou double face',
        'Le type de face : imprimée, découpée ou à lettres poussées',
        'La fixation : murale ou sur potence',
        'L’accès à la façade pour l’installation',
      ],
      en: [
        'Cabinet size',
        'Single or double-sided',
        'Face type: printed, routed or push-through',
        'Mounting: on the wall or on a bracket',
        'Access to the façade for installation',
      ],
    },
    faq: [
      {
        q: {
          fr: 'Peut-on changer seulement la face?',
          en: 'Can we replace just the face?',
        },
        a: {
          fr: 'Oui. Le caisson reste en place : on imprime et on pose une nouvelle face, par exemple après un changement de logo ou de commerce.',
          en: 'Yes. The cabinet stays in place: we print and fit a new face, for example after a new logo or a new business moves in.',
        },
      },
      {
        q: {
          fr: 'Un caisson en drapeau demande-t-il un permis?',
          en: 'Does a projecting light box need a permit?',
        },
        a: {
          fr: 'Presque toujours, puisqu’il dépasse au-dessus du trottoir. La municipalité impose aussi une hauteur libre minimale sous l’enseigne. Nous préparons les dessins à soumettre.',
          en: 'Almost always, since it hangs over the sidewalk. The city also sets a minimum clearance under the sign. We prepare the drawings to submit.',
        },
      },
    ],
    photoCaption: {
      fr: 'Enseigne du Loft Club Beauté, dans le Vieux-Montréal',
      en: 'Loft Club Beauté sign, in Old Montréal',
    },
    photo: loftClubBeaute,
  },
  {
    id: 'pylons',
    route: 'pylons',
    page: true,
    slug: { fr: 'pylones', en: 'pylons' },
    name: { fr: 'Pylônes', en: 'Pylons' },
    short: {
      fr: 'Une enseigne autoportante, visible de la route.',
      en: 'A freestanding sign, visible from the road.',
    },
    intro: {
      fr: 'Le pylône est une enseigne autoportante, montée sur sa propre fondation en béton. On le voit de la route et de loin : c’est le choix des centres commerciaux, des stations-service, des concessionnaires et des commerces en retrait de la rue.',
      en: 'A pylon is a freestanding sign on its own concrete footing. It is seen from the road and from a distance, which makes it the choice of plazas, gas stations, dealerships and businesses set back from the street.',
    },
    variants: [
      {
        name: { fr: 'Pylône pour un commerce', en: 'Single-business pylon' },
        diagram: 'pylon-single',
        text: {
          fr: 'Un caisson lumineux ou des lettres en haut d’une colonne habillée.',
          en: 'A light box or letters on top of a clad column.',
        },
      },
      {
        name: { fr: 'Pylône multilocataires', en: 'Multi-tenant pylon' },
        diagram: 'pylon-multi',
        text: {
          fr: 'Un en-tête pour le centre et un panneau par locataire, qui se remplace quand un commerce change.',
          en: 'A header for the plaza and one panel per tenant, replaced when a tenant changes.',
        },
      },
      {
        name: { fr: 'Enseigne monument', en: 'Monument sign' },
        diagram: 'pylon-monument',
        text: {
          fr: 'Une enseigne basse et large sur une base pleine, souvent en maçonnerie, à l’entrée d’un terrain.',
          en: 'A low, wide sign on a solid base, often masonry, at the entrance to a property.',
        },
      },
    ],
    choose: {
      pros: {
        fr: [
          'Visible de loin, même quand la façade est cachée ou en retrait.',
          'Regroupe plusieurs commerces sur une seule structure.',
        ],
        en: [
          'Seen from a distance, even when the façade is hidden or set back.',
          'Groups several businesses on one structure.',
        ],
      },
      cons: {
        fr: [
          'Demande un permis et, souvent, des plans de structure signés par un ingénieur.',
          'La hauteur et la surface sont limitées par le règlement de zonage.',
        ],
        en: [
          'Needs a permit and, often, structural drawings stamped by an engineer.',
          'Height and sign area are limited by the zoning bylaw.',
        ],
      },
    },
    lifespan: [
      {
        label: { fr: 'Structure', en: 'Structure' },
        value: {
          fr: 'Acier galvanisé ou peint : 25 ans et plus',
          en: 'Galvanized or painted steel: 25+ years',
        },
      },
      {
        label: { fr: 'Faces et panneaux', en: 'Faces and panels' },
        value: {
          fr: '7 à 10 ans; les panneaux de locataires se changent un par un',
          en: '7 to 10 years; tenant panels are replaced one at a time',
        },
      },
      {
        label: { fr: 'Modules DEL', en: 'LED modules' },
        value: {
          fr: 'Environ 50 000 heures, soit une dizaine d’années allumées 12 h par jour',
          en: 'About 50,000 hours, roughly 10 years lit 12 hours a day',
        },
      },
      {
        label: { fr: 'Consommation', en: 'Energy use' },
        value: {
          fr: 'Comme un caisson : environ 50 à 100 W par mètre carré de face éclairée, pour chaque côté',
          en: 'Like a light box: about 50 to 100 W per square metre of lit face, for each side',
        },
      },
    ],
    priceFactors: {
      fr: [
        'La hauteur et la surface d’affichage',
        'Le nombre de faces et de panneaux',
        'La fondation : excavation, béton et ancrages',
        'L’habillage de la colonne',
        'Les permis et les plans d’ingénieur',
        'Le raccordement électrique jusqu’au pylône',
      ],
      en: [
        'Height and sign area',
        'Number of faces and panels',
        'The footing: excavation, concrete and anchors',
        'Column cladding',
        'Permits and engineering drawings',
        'Running power out to the pylon',
      ],
    },
    faq: [
      {
        q: {
          fr: 'Faut-il un permis pour un pylône?',
          en: 'Does a pylon need a permit?',
        },
        a: {
          fr: 'Oui, presque toujours : un permis de la municipalité, des plans de structure et de fondation, et le respect des distances par rapport à la rue et aux fils électriques.',
          en: 'Yes, almost always: a city permit, structural and footing drawings, and the required distances from the street and power lines.',
        },
      },
      {
        q: {
          fr: 'Peut-on réutiliser la structure d’un pylône existant?',
          en: 'Can an existing pylon structure be reused?',
        },
        a: {
          fr: 'Souvent, oui. Si la structure est en bon état, on remplace seulement les caissons ou les faces.',
          en: 'Often, yes. If the structure is sound, we replace only the cabinets or the faces.',
        },
      },
    ],
    photoCaption: {
      fr: 'Pylône multilocataires du Centre DIB, à Laval',
      en: 'Centre DIB multi-tenant pylon, in Laval',
    },
    photo: centreDib,
  },
  {
    id: 'blade',
    route: 'blade',
    page: true,
    slug: { fr: 'enseignes-en-drapeau', en: 'blade-signs' },
    name: { fr: 'Enseignes en drapeau', en: 'Blade signs' },
    short: {
      fr: 'Un panneau en saillie, perpendiculaire à la façade, vu des deux côtés du trottoir.',
      en: 'A projecting panel set at right angles to the façade, seen from both directions along the sidewalk.',
    },
    intro: {
      fr: 'L’enseigne en drapeau est fixée perpendiculairement au mur, souvent suspendue à une potence. Les passants la voient en marchant des deux côtés de la rue : un classique des rues commerçantes et des quartiers historiques.',
      en: 'A blade sign is mounted at right angles to the wall, often hanging from a bracket. People see it as they walk along the street from either direction: a classic on shopping streets and in historic districts.',
    },
    variants: [
      {
        name: { fr: 'Panneau suspendu', en: 'Hanging panel' },
        diagram: 'blade-hanging',
        text: {
          fr: 'Un panneau en aluminium découpé, imprimé ou lettré en vinyle, suspendu à une potence. Sans électricité : simple à poser et à entretenir.',
          en: 'A cut aluminum panel, printed or lettered in vinyl, hanging from a bracket. No power needed: simple to install and maintain.',
        },
      },
      {
        name: { fr: 'Caisson lumineux en drapeau', en: 'Lit projecting box' },
        diagram: 'box-double',
        text: {
          fr: 'Un caisson double face éclairé aux DEL, fixé sur une potence : visible des deux côtés, de jour comme de nuit.',
          en: 'A double-sided LED light box on a bracket: seen from both directions, day and night.',
        },
      },
    ],
    choose: {
      pros: {
        fr: [
          'Vue par les piétons des deux côtés de la rue.',
          'Idéale pour les vitrines étroites et les quartiers historiques.',
          'La version non lumineuse coûte peu et ne demande aucun branchement.',
        ],
        en: [
          'Seen by people walking from both directions.',
          'Ideal for narrow storefronts and historic districts.',
          'The non-lit version costs little and needs no wiring.',
        ],
      },
      cons: {
        fr: [
          'Demande presque toujours un permis, puisqu’elle surplombe le trottoir.',
          'La ville fixe une hauteur libre minimale et une saillie maximale.',
        ],
        en: [
          'Almost always needs a permit, since it hangs over the sidewalk.',
          'The city sets a minimum clearance and a maximum projection.',
        ],
      },
    },
    lifespan: [
      {
        label: { fr: 'Panneau en aluminium', en: 'Aluminum panel' },
        value: { fr: '15 à 20 ans et plus', en: '15 to 20+ years' },
      },
      {
        label: { fr: 'Vinyle imprimé ou découpé', en: 'Printed or cut vinyl' },
        value: {
          fr: 'Vinyle coulé : 7 à 10 ans à l’extérieur',
          en: 'Cast vinyl: 7 to 10 years outdoors',
        },
      },
      {
        label: { fr: 'Potence', en: 'Bracket' },
        value: {
          fr: 'Acier galvanisé ou peint : 20 ans et plus',
          en: 'Galvanized or painted steel: 20+ years',
        },
      },
      {
        label: { fr: 'Consommation', en: 'Energy use' },
        value: {
          fr: 'Panneau suspendu : aucune. Caisson double face de 60 × 75 cm : environ 45 à 90 W, soit 20 à 45 $ par année allumé 12 h par jour',
          en: 'Hanging panel: none. A 60 × 75 cm (2 × 2.5 ft) double-sided box: about 45 to 90 W, $20 to $45 a year lit 12 hours a day',
        },
      },
    ],
    priceFactors: {
      fr: [
        'Les dimensions et la forme du panneau',
        'Lumineuse ou non',
        'Le fini : imprimé, lettrage en vinyle ou découpé',
        'La potence : standard ou sur mesure',
        'Le type de mur et la hauteur de pose',
        'Le permis',
      ],
      en: [
        'Size and shape of the panel',
        'Lit or not',
        'Finish: printed, vinyl lettering or routed',
        'The bracket: standard or custom',
        'The wall and the mounting height',
        'The permit',
      ],
    },
    faq: [
      {
        q: {
          fr: 'Faut-il un permis pour une enseigne en drapeau?',
          en: 'Does a blade sign need a permit?',
        },
        a: {
          fr: 'Presque toujours, puisqu’elle surplombe le trottoir. La ville fixe une hauteur libre minimale sous l’enseigne et une saillie maximale; dans un secteur patrimonial comme le Vieux-Montréal, son apparence peut aussi être révisée. Nous préparons les dessins à soumettre.',
          en: 'Almost always, since it hangs over the sidewalk. The city sets a minimum clearance under the sign and a maximum projection; in a heritage district like Old Montréal, its look may also be reviewed. We prepare the drawings to submit.',
        },
      },
      {
        q: {
          fr: 'Peut-on éclairer un panneau suspendu?',
          en: 'Can a hanging panel be lit?',
        },
        a: {
          fr: 'Oui, sans le changer en caisson : un petit projecteur DEL fixé sur la potence éclaire les deux faces.',
          en: 'Yes, without turning it into a light box: a small LED projector on the bracket lights both faces.',
        },
      },
    ],
    photoCaption: {
      fr: 'Enseigne en drapeau du Loft Club Beauté, dans le Vieux-Montréal',
      en: 'Loft Club Beauté blade sign, in Old Montréal',
    },
    photo: loftClubBeaute,
  },
  {
    id: 'interior',
    route: 'interior',
    page: true,
    slug: { fr: 'signalisation-interieure', en: 'interior-signage' },
    name: { fr: 'Signalisation intérieure', en: 'Interior signage' },
    short: {
      fr: 'Logos en relief, lettrage et décor pour l’accueil, la salle ou les bureaux.',
      en: 'Dimensional logos, lettering and décor for the reception, dining room or offices.',
    },
    intro: {
      fr: 'À l’intérieur, l’enseigne fait partie du décor : un logo en relief derrière le comptoir, du lettrage sur un mur, une signalétique qui guide les clients. Sans contraintes de météo, on peut jouer davantage sur les matériaux et les couleurs.',
      en: 'Indoors, the sign is part of the décor: a dimensional logo behind the counter, lettering on a wall, wayfinding that guides customers. Without the weather to contend with, there is more room to play with materials and colour.',
    },
    variants: [
      {
        name: { fr: 'Logo et lettres en relief', en: 'Dimensional logo and letters' },
        diagram: 'logo-indoor',
        text: {
          fr: 'Découpés dans l’acrylique, l’aluminium ou le PVC et posés sur le mur, à plat ou sur entretoises, derrière le comptoir ou à l’accueil.',
          en: 'Cut from acrylic, aluminum or PVC and mounted on the wall, flat or on standoffs, behind the counter or at reception.',
        },
      },
      {
        name: { fr: 'Logo lumineux', en: 'Lit logo' },
        diagram: 'logo-halo',
        text: {
          fr: 'Un logo en relief éclairé par l’arrière : la lumière se pose sur le mur et le logo se détache, même dans une salle tamisée.',
          en: 'A dimensional logo lit from behind: the light falls on the wall and the logo stands out, even in a dim room.',
        },
      },
      {
        name: { fr: 'Néon DEL décoratif', en: 'Decorative LED neon' },
        diagram: 'neon-led',
        text: {
          fr: 'Un mot, une signature ou un dessin en néon DEL, pour un mur de salle, un coin photo ou une vitrine vue de l’intérieur.',
          en: 'A word, a signature or a drawing in LED neon, for a dining room wall, a photo corner or a window seen from inside.',
        },
      },
    ],
    choose: {
      pros: {
        fr: [
          'Porte l’image de l’entreprise là où les clients passent du temps.',
          'À l’abri de la météo : plus de choix de matériaux, de finis et de couleurs.',
          'En général, pas de permis municipal à demander.',
        ],
        en: [
          'Carries the brand where customers spend their time.',
          'Out of the weather: more choice of materials, finishes and colours.',
          'Usually no city permit to apply for.',
        ],
      },
      cons: {
        fr: [
          'Vue seulement par les clients déjà entrés.',
          'Un logo lumineux ou un néon demande une prise ou un raccordement près du mur.',
        ],
        en: [
          'Seen only by customers who are already inside.',
          'A lit logo or neon needs an outlet or a power feed near the wall.',
        ],
      },
    },
    lifespan: [
      {
        label: { fr: 'Logo et lettres en relief', en: 'Dimensional logo and letters' },
        value: {
          fr: 'Acrylique, aluminium ou PVC à l’intérieur : 20 ans et plus, sans soleil ni gel',
          en: 'Acrylic, aluminum or PVC indoors: 20+ years, with no sun or frost',
        },
      },
      {
        label: { fr: 'Vinyle mural', en: 'Wall vinyl' },
        value: {
          fr: '10 ans et plus à l’intérieur, loin du soleil direct',
          en: '10+ years indoors, away from direct sun',
        },
      },
      {
        label: { fr: 'Éclairage DEL', en: 'LED lighting' },
        value: {
          fr: 'Environ 50 000 heures, soit une dizaine d’années allumé 12 h par jour',
          en: 'About 50,000 hours, roughly 10 years lit 12 hours a day',
        },
      },
      {
        label: { fr: 'Consommation', en: 'Energy use' },
        value: {
          fr: 'Logo lumineux de 1 m : environ 20 à 40 W. Néon DEL : environ 10 W par mètre, soit environ 25 $ par année pour 5 m allumés 12 h par jour',
          en: 'A 1 m (3 ft) lit logo: about 20 to 40 W. LED neon: about 10 W per metre, about $25 a year for 5 m lit 12 hours a day',
        },
      },
    ],
    priceFactors: {
      fr: [
        'Les dimensions du logo ou du lettrage',
        'Les matériaux et les finis',
        'Lumineux ou non',
        'Le type de mur : gypse, brique, verre ou bois',
        'Le nombre de pièces à poser',
      ],
      en: [
        'Size of the logo or lettering',
        'Materials and finishes',
        'Lit or not',
        'The wall: drywall, brick, glass or wood',
        'The number of pieces to install',
      ],
    },
    faq: [
      {
        q: {
          fr: 'Faut-il un permis pour une enseigne intérieure?',
          en: 'Does an interior sign need a permit?',
        },
        a: {
          fr: 'En général, non : les règlements municipaux visent l’affichage extérieur. Si l’enseigne se voit de la rue à travers la vitrine, les règles de la Loi 96 sur le français peuvent s’appliquer.',
          en: 'Usually not: city bylaws cover outdoor signs. If the sign can be seen from the street through the window, Bill 96’s French-language rules may apply.',
        },
      },
      {
        q: {
          fr: 'Sur quel mur peut-on poser un logo en relief?',
          en: 'What wall can a dimensional logo go on?',
        },
        a: {
          fr: 'Presque tous : gypse, brique, béton, bois ou verre. On choisit la fixation selon le mur et le poids : ancrages, entretoises, ou adhésif pour les pièces légères.',
          en: 'Almost any: drywall, brick, concrete, wood or glass. The fixing depends on the wall and the weight: anchors, standoffs, or adhesive for light pieces.',
        },
      },
    ],
    photoCaption: {
      fr: 'Logo 3D de Crusty’s, sur le mur du restaurant',
      en: 'Crusty’s 3D logo, on the restaurant wall',
    },
    photo: crustys,
  },
];

/** The sign types shown on the site: every page, list, filter and form uses this. */
export const signTypes = allSignTypes.filter((s) => !s.hidden);

export const signTypeById = Object.fromEntries(allSignTypes.map((s) => [s.id, s])) as Record<
  SignTypeId,
  SignType
>;
