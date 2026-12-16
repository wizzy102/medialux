/**
 * Sign types (plan 1, 6, 7.4). Text is DRAFT: general trade knowledge written for the
 * copywriter and the owner to correct. Nothing here is a claim about Medialux's own
 * capacity, prices or warranties: those stay as visible "à confirmer" tags on the pages.
 */
import type { RouteKey } from '../i18n/routes';

type L = { fr: string; en: string };
type LL = { fr: string[]; en: string[] };

export type SignTypeId =
  | 'channel-letters'
  | 'led-logo'
  | 'fascia'
  | 'neon'
  | 'light-boxes'
  | 'pylons';

export interface SignType {
  id: SignTypeId;
  route: RouteKey;
  /** Own page only when the plan's rule allows (main sign types). */
  page: boolean;
  slug: L;
  name: L;
  short: L;
  intro: L;
  variants?: { name: L; text: L }[];
  choose?: { pros: LL; cons: LL };
  priceFactors?: LL;
  faq?: { q: L; a: L }[];
  photoCaption: L;
}

export const signTypes: SignType[] = [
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
        text: {
          fr: 'La face en acrylique laisse passer la lumière. C’est l’option la plus lisible la nuit.',
          en: 'Light shines through the acrylic face. The most legible option at night.',
        },
      },
      {
        name: { fr: 'Rétroéclairage (halo)', en: 'Halo-lit (back-lit)' },
        text: {
          fr: 'La face est opaque et la lumière sort par l’arrière : elle dessine un halo sur le mur. Un rendu plus discret, souvent choisi pour les cliniques, les bureaux et les boutiques.',
          en: 'The face is opaque and light comes out the back, drawing a halo on the wall. A quieter look, often chosen by clinics, offices and boutiques.',
        },
      },
      {
        name: { fr: 'Frontal et halo', en: 'Front and halo-lit' },
        text: {
          fr: 'Les deux à la fois : une face lumineuse et un halo sur le mur.',
          en: 'Both at once: a lit face and a halo on the wall.',
        },
      },
      {
        name: { fr: 'Non lumineuses', en: 'Non-lit' },
        text: {
          fr: 'Des lettres en relief sans éclairage, découpées en aluminium, en acrylique ou en PVC.',
          en: 'Dimensional letters without lighting, cut from aluminum, acrylic or PVC.',
        },
      },
      {
        name: { fr: 'Fixation directe ou sur rail', en: 'Direct mount or raceway' },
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
      fr: 'Lettres lumineuses installées, de nuit',
      en: 'Installed channel letters, at night',
    },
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
        text: {
          fr: 'Un boîtier qui suit le contour du logo, avec une face en acrylique éclairée.',
          en: 'A cabinet that follows the logo outline, with a lit acrylic face.',
        },
      },
      {
        name: { fr: 'Logo en relief rétroéclairé', en: 'Halo-lit dimensional logo' },
        text: {
          fr: 'Le logo est opaque et la lumière l’entoure d’un halo sur le mur.',
          en: 'The logo is opaque and light surrounds it with a halo on the wall.',
        },
      },
      {
        name: { fr: 'Logo d’accueil intérieur', en: 'Indoor reception logo' },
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
        en: [
          'Your symbol becomes recognisable even without text.',
          'Works indoors and outdoors.',
        ],
      },
      cons: {
        fr: [
          'Les logos très détaillés demandent d’être simplifiés pour rester lisibles de loin.',
        ],
        en: ['Very detailed logos need simplifying to stay legible from a distance.'],
      },
    },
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
      fr: 'Logo lumineux en relief, à l’intérieur',
      en: 'Lit dimensional logo, indoors',
    },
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
        text: {
          fr: 'Un panneau en aluminium composite avec vinyle imprimé ou lettres découpées.',
          en: 'An aluminum composite panel with printed vinyl or cut letters.',
        },
      },
      {
        name: { fr: 'Panneau et lettres lumineuses', en: 'Panel with channel letters' },
        text: {
          fr: 'Le panneau sert de fond et cache le filage des lettres lumineuses.',
          en: 'The panel acts as a backdrop and hides the channel letter wiring.',
        },
      },
      {
        name: { fr: 'Éclairage extérieur', en: 'External lighting' },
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
        en: ['Uses the space the building sets aside for signage.', 'Works at several budget levels.'],
      },
      cons: {
        fr: [
          'Les dimensions sont souvent imposées par le propriétaire et la municipalité.',
        ],
        en: ['Dimensions are often set by the landlord and the city.'],
      },
    },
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
      fr: 'Enseigne de façade au-dessus d’une vitrine',
      en: 'Fascia sign above a storefront',
    },
  },
  {
    id: 'neon',
    route: 'neon',
    page: true,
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
        text: {
          fr: 'Basse tension, peu énergivore, résistant aux chocs. Monté sur un panneau d’acrylique transparent.',
          en: 'Low voltage, energy-efficient, shock-resistant. Mounted on a clear acrylic backer.',
        },
      },
      {
        name: { fr: 'Néon de verre', en: 'Glass neon' },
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
    page: false,
    slug: { fr: 'caissons-lumineux', en: 'light-boxes' },
    name: { fr: 'Caissons lumineux', en: 'Light boxes' },
    short: {
      fr: 'Un boîtier éclairé avec une face translucide imprimée.',
      en: 'A lit cabinet with a printed translucent face.',
    },
    intro: { fr: '', en: '' },
    photoCaption: { fr: 'Caisson lumineux', en: 'Light box' },
  },
  {
    id: 'pylons',
    route: 'pylons',
    page: false,
    slug: { fr: 'pylones', en: 'pylons' },
    name: { fr: 'Pylônes', en: 'Pylons' },
    short: {
      fr: 'Une enseigne autoportante, visible de la route.',
      en: 'A freestanding sign, visible from the road.',
    },
    intro: { fr: '', en: '' },
    photoCaption: { fr: 'Pylône', en: 'Pylon' },
  },
];

export const signTypeById = Object.fromEntries(signTypes.map((s) => [s.id, s])) as Record<
  SignTypeId,
  SignType
>;
