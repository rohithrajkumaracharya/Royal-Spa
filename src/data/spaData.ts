export interface SpaService {
  id: string;
  name: string;
  shortName: string;
  price: string;
  duration: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  alt: string;
}

export interface HairShade {
  id: string;
  name: string;
  label: string;
  swatchClass: string;
  image: string;
  alt: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  image: string;
  alt: string;
}

export const SALON_INFO = {
  brandName: 'Royal Beautician Spa',
  eyebrow: 'Chamrajpura, Mysuru · Hair & Spa Sanctuary',
  heroTagline:
    'Mysuru’s newest destination for hair in motion, bespoke colour, and restorative spa rituals. Move your cursor or finger to part the strands.',
  phoneDisplay: '090369 95282',
  phoneHref: 'tel:+919036995282',
  whatsappNumber: '919036995282',
  address:
    'Republic Sports, Jagan Mohan Palace, near Deshika Road, Subbarayanakere, Chamrajpura, Mysuru, Karnataka 570004',
  mapsUrl: 'https://maps.app.goo.gl/Er747V4nznSFMGnY7?g_st=aw',
  hours: 'Mon – Sun: 9:00 AM – 8:30 PM',
  instagramHandle: '@royalbeauticianspa.mysuru',
  offerEndIso: '2026-12-31T23:59:59+05:30',
} as const;

export const SERVICES: SpaService[] = [
  {
    id: 'deep-tissue',
    name: 'Deep Tissue Massage',
    shortName: 'Deep Tissue Massage',
    price: '₹499 – ₹3,599',
    duration: '60 / 90 min',
    shortDesc: 'Targeted tension & muscle release.',
    fullDesc:
      'Targeted deep-pressure bodywork to release chronic muscle tension, ease knots across the shoulders and lower back, and restore mobility.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDa_REpPy4sLEQ_QTkQjrx3NuBZ1IL0fLb9WLrGh2M-Ba-Twketa6BLTtBm6YotruXt_pBmTqhk0vMZ2g94uCRXoGOEHwIodrh0HKOpz1d-ea2lhGXZtGlnUL7hkFUkFgKOiF3E6xgwWqKfiXW-U4lKvwW54qYctfhfSBl8QmCvcsqjacDn0d_FjcBSzzu5_SeJDM0G7p2NM3CR-F6BqNlxoA2CVlUf8nDh-O7taQCHsym50As',
    alt: 'Deep Tissue Massage ritual at Royal Beautician Spa',
  },
  {
    id: 'thai',
    name: 'Dry Thai Massage',
    shortName: 'Dry Thai Massage',
    price: '₹999 – ₹2,999',
    duration: '60 / 90 min',
    shortDesc: 'Acupressure & guided stretching.',
    fullDesc:
      'Traditional oil-free assisted stretching and rhythmic palm acupressure along energy lines to unlock stiffness and revive posture.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrArNpseyrzuXlLfqCYMlaqpTEsYjNrLLSQJhbByAFB6TVBHq9JcqYbmOOj61mgc7XI7U-4Zxc5-f2kO5lIAhFLBWObWgDeIFxmO1Baq1Y_uSikgJU195VtSXWpPLdhAWfPAKHT-zPOqZIeihKeFIcw-xGGaSslAT1qNjmt5IdYOM7KCkOJIPhVP6pO1IN6DPCS-vaIhgI9hMG6SBZlyKEoWVY18hcDG4JcSPxKxTJTLnbFm0js',
    alt: 'Dry Thai Massage at Royal Beautician Spa',
  },
  {
    id: 'balinese',
    name: 'Balinese Massage',
    shortName: 'Balinese Massage',
    price: '₹1,299 – ₹4,599',
    duration: '60 / 90 min',
    shortDesc: 'Holistic oil & gentle stretch ritual.',
    fullDesc:
      'Full-body holistic ritual combining gentle stretches, skin rolling, and warm aromatic botanical oils to soothe fatigue and deepen calm.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCbbpWug1TNTmnfpADvusvLUKURn1OzpsMd-2T_eTyWbRvP3QvsbH1Jr3mpYlmedmWofagYu_ePN_x3aUZfEKUocsKe7jpgn_rPhQQVllVaZa09_rwcyEQ-fhY9NfrNURfJgNeeMx9QBjK4i0Kowsmvc0z2dz9IdVtjVhqbmgiWtGfwREbzRxCal31ebewBRRJKdfPWXbTK9lT49QXaHufgi5UNCiThuIguS8oDNoM9LCSXmN-S',
    alt: 'Balinese Massage and relaxation ritual',
  },
  {
    id: 'aroma',
    name: 'Aroma & Swedish Massage',
    shortName: 'Aroma & Swedish',
    price: '₹900 – ₹3,599',
    duration: '60 / 90 min',
    shortDesc: 'Botanical oils & flowing strokes.',
    fullDesc:
      'Calming botanical essential oils paired with long, flowing Swedish strokes to quiet the nervous system and boost circulation.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrABSgGFzL7Z8AaJjRB9a4dtmTv2QI0YIJnUL8gPocJAh6eEk8PrldnLHOcNoyZv_gLbmAA_P_ckXyVtZ_mZ9lHUskB35Cb7vwjjkM6WqSTxhjFX-xzErD_7KgkIZATorqKpv7OGKLG5hfs4FEldZLRhGviy3s0SnhhzJ-ExHCZgK5C0rXmswpB0rjemQcEOUBBT4qY_KKjKpdpV2tB7ei93v1RgoEDtOoP-KCSopNYZenz_jYmozfd6ww',
    alt: 'Aroma and Swedish massage ritual',
  },
  {
    id: 'hot-stone',
    name: 'Hot Stone Massage',
    shortName: 'Hot Stone Massage',
    price: '₹999 – ₹2,599',
    duration: '75 min',
    shortDesc: 'Heated basalt stones & deep calm.',
    fullDesc:
      'Smooth heated basalt stones placed along key energy points and glided with warm oil to melt deep-seated muscular fatigue.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDxQ4Lmm_44yu5MFeFs5aoL8T2fggw5JtTc4LKDFa0LFeZj7DI60g0OcJpjr6DTBjyVkKXqRanPeWfoaaF_Bze5wRXNcW6lNCbvHR71t9-gBjCldeqasG9LVES-pEZCngHVZ9xIIrkl0aDYpaX2TQk5oiaB0uDqYu73slUutYLSJJuctwgBW4TsOIyFGdwU2tDvgG1Z_SVpkJnmOOZ6pOz-ADzN1Ly6cbvkx9nU8JDRIK8xSJOF0vCC',
    alt: 'Hot Stone Massage ritual',
  },
];

export const TRANSFORMATION_IMAGES = {
  after:
    'https://lh3.googleusercontent.com/aida/ALJJyrCaba0Urb370f31KVMAfTQMfDK25JIaRNnk9uYFJ5NnzOJTFvF0ySgJIsfe7eStGb8W4bhSrzkpGywWnI2TaLyJnKJur-FWTsFczLy38i_DTbkbwEUuXLOpcXofC2PPG4n424TAIQqGM3aqSkroBn1K1P6drFBBCgvXZYoDdfBJIMRqoqgfD718_YJ4a2GI5uwNa72_fYKRjNl_lxtZRqHHZ4wQ4eflg0Tc2jgsbmimtJaySgPn9aktdw',
  afterAlt: 'After treatment: glossy smooth dark hair',
  before:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3PqKjh_IeiCWn958OAk4d6FoUHXYqQLPApH0QiMHjE1uGD2Co6tVHQQPKnuLvg4wV42l64e8Au3HIn4s8gC0n5g7vQqCNJojC2WHwoQsn7TfJv160r24GDB9FR4dc0MtiCwbWnDIOgSfUG49kkYJfvREzai6_GMFy-FvIStT2NCmYQZfy4LaUyBLhUbL_I1--Ujq0gkebUwGnS3vj31IhL5Z1XZqpxU2NFadLfqW_ZS8g7Bvkb1R7IQ',
  beforeAlt: 'Before treatment: natural unstyled hair',
} as const;

export const SHADES: HairShade[] = [
  {
    id: 'deep-aubergine',
    name: 'Deep Aubergine',
    label: 'Aubergine',
    swatchClass: 'bg-deep-aubergine',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrABSgGFzL7Z8AaJjRB9a4dtmTv2QI0YIJnUL8gPocJAh6eEk8PrldnLHOcNoyZv_gLbmAA_P_ckXyVtZ_mZ9lHUskB35Cb7vwjjkM6WqSTxhjFX-xzErD_7KgkIZATorqKpv7OGKLG5hfs4FEldZLRhGviy3s0SnhhzJ-ExHCZgK5C0rXmswpB0rjemQcEOUBBT4qY_KKjKpdpV2tB7ei93v1RgoEDtOoP-KCSopNYZenz_jYmozfd6ww',
    alt: 'Model showcasing Deep Aubergine hair colour',
  },
  {
    id: 'orchid-rose',
    name: 'Orchid Rose',
    label: 'Orchid Rose',
    swatchClass: 'bg-orchid',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCbbpWug1TNTmnfpADvusvLUKURn1OzpsMd-2T_eTyWbRvP3QvsbH1Jr3mpYlmedmWofagYu_ePN_x3aUZfEKUocsKe7jpgn_rPhQQVllVaZa09_rwcyEQ-fhY9NfrNURfJgNeeMx9QBjK4i0Kowsmvc0z2dz9IdVtjVhqbmgiWtGfwREbzRxCal31ebewBRRJKdfPWXbTK9lT49QXaHufgi5UNCiThuIguS8oDNoM9LCSXmN-S',
    alt: 'Model showcasing Orchid Rose hair colour',
  },
  {
    id: 'espresso-gloss',
    name: 'Espresso Gloss',
    label: 'Espresso',
    swatchClass: 'bg-on-surface-variant',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDxQ4Lmm_44yu5MFeFs5aoL8T2fggw5JtTc4LKDFa0LFeZj7DI60g0OcJpjr6DTBjyVkKXqRanPeWfoaaF_Bze5wRXNcW6lNCbvHR71t9-gBjCldeqasG9LVES-pEZCngHVZ9xIIrkl0aDYpaX2TQk5oiaB0uDqYu73slUutYLSJJuctwgBW4TsOIyFGdwU2tDvgG1Z_SVpkJnmOOZ6pOz-ADzN1Ly6cbvkx9nU8JDRIK8xSJOF0vCC',
    alt: 'Model showcasing Espresso Gloss hair colour',
  },
  {
    id: 'caramel-honey',
    name: 'Caramel Honey',
    label: 'Caramel Honey',
    swatchClass: 'bg-amber-300',
    image: '/src/assets/images/shade_honey_1798522378746.jpg',
    alt: 'Model showcasing Caramel Honey balayage hair colour',
  },
];

export const STYLISTS: Stylist[] = [
  {
    id: 'ananya-rao',
    name: 'Ananya Rao',
    role: 'Senior Hair Stylist & Blowout Lead',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCkifl5wJnxAjQ0ayTYYX-Y8falglUjQv7_pFycxU5tU5DNHXBSj9e7QTq_4kJNLlr997qYdy7jirpBPSFmfC6Kw9BzVD759n1lfivmhPlBao6bLQvgOwpVXsHHlcC_SsmPd1OPfMTc9qf9i-Qb8yhULKXeYYrOkBmQkoRM-Pzwe8zckqlKFA03XV10G02nrOzHsUhDILjrO-YV9URt7TUBmnp4FZtoRwMgWzbYcKw64NcoQA',
    alt: 'Ananya Rao — Senior Hair Stylist and Blowout Lead',
  },
  {
    id: 'meera-nair',
    name: 'Meera Nair',
    role: 'Master Colourist',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBqW2S0k05g6_857KYu5fAo6ztymqoSrgsOyxY8FlKI1yh782EAN8dn8d_djMezg1ZWNe07kQcWWrxloa-YtR4lwdWwSOU9FKqtJIGHQP0w_kXyhQMM_ZrzKfiI39Av5se1MrkK5lgQs36yKdllHpe7rev1JWkraAVbkqwD_5QvxTFjWQSlmvDiUTqzNHLKMvtisJDSHdzsS_7jYrSp8vsddOyETd6wV4Rqk6TkR1it_quciXE',
    alt: 'Meera Nair — Master Colourist',
  },
  {
    id: 'kavya-kulkarni',
    name: 'Kavya Kulkarni',
    role: 'Lead Spa & Ritual Therapist',
    image: '/src/assets/images/stylist_three_1798522380517.jpg',
    alt: 'Kavya Kulkarni — Lead Spa and Ritual Therapist',
  },
];

export const TIME_SLOTS = [
  '10:30 AM',
  '12:00 PM',
  '02:30 PM',
  '04:30 PM',
  '06:00 PM',
] as const;

export const BOOKING_STORAGE_KEY = 'royal_beautician_spa_booking_v1';
