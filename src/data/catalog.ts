import heroPraiaImg from '../assets/images/hero_praia_casual_vivant_1797353325791.jpg';
import indonesiaImg from '../assets/images/oculos_vivant_indonesia_1797353326172.jpg';
import itacareImg from '../assets/images/oculos_vivant_itacare_1797353326295.jpg';
import tiriricaImg from '../assets/images/oculos_vivant_tiririca_flat_1797353340791.jpg';
import prainhaImg from '../assets/images/oculos_vivant_prainha_1797353326442.jpg';
import conchaImg from '../assets/images/oculos_vivant_concha_1797353341233.jpg';
import jeribucacuImg from '../assets/images/oculos_vivant_jeribucacu_1797353341034.jpg';
import kitPraiaImg from '../assets/images/kit_vivant_praia_casual_1797353341107.jpg';
import praiaCasualItacareImg from '../assets/images/praia_casual_itacare_1797353342251.jpg';
import casualDiaSolarImg from '../assets/images/casual_dia_solar_1797353342981.jpg';
import praiaFimTardeImg from '../assets/images/praia_fim_tarde_casual_1797353356701.jpg';

export type ProductCategoryFilter = 'todos' | 'acetato' | 'metal' | 'casual';

export interface ProductVariant {
  id: string;
  name: string;
  frameColorName: string;
  lensColorName: string;
  swatchHex: string;
  photoFilterClass: string;
  vlt: string;
  uvProtection: string;
}

export interface EyewearProduct {
  id: string;
  name: string;
  subtitle: string;
  categoryLabel: string;
  filterKey: Exclude<ProductCategoryFilter, 'todos'>;
  imageSrc: string;
  imageAlt: string;
  pricePix: number;
  priceCard: number;
  installments: number;
  weightGrams: number;
  fitWidth: string;
  occasionTag: string;
  editorialTag?: string;
  shortDescription: string;
  variants: ProductVariant[];
}

export interface LightCondition {
  id: string;
  title: string;
  contextLabel: string;
  vltRange: string;
  vltPercent: number;
  uvRating: string;
  lensRecommendation: string;
  summary: string;
  overlayOpacity: number;
}

export interface QuemViveStory {
  id: string;
  title: string;
  place: string;
  modelUsed: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export interface BrazilShippingRegion {
  id: string;
  regionName: string;
  statesLabel: string;
  deliveryDays: string;
  baseFee: number;
  freeThreshold: number;
  carrierNote: string;
}

export const BRAND_NAME = 'VIVANT';
export const BRAND_FULL_NAME = 'Use Vivant';
export const BRAND_SLOGAN = 'Viva intensamente';
export const INSTAGRAM_HANDLE = '@usvivant';
export const INSTAGRAM_URL = 'https://www.instagram.com/usvivant/';
export const WHATSAPP_NUMBER = '5573999004210';
export const WHATSAPP_DISPLAY = '(73) 99900-4210';
export const ORIGIN_CITY = 'Itacaré, BA';
export const FREE_SHIPPING_THRESHOLD = 349;

export const HERO_ASSETS = {
  beachLifestyleSrc: heroPraiaImg,
  beachLifestyleAlt:
    'Pessoa caminhando em passarela de praia em dia casual de sol usando óculos pretos Vivant',
  kitFlatlaySrc: kitPraiaImg,
  kitFlatlayAlt:
    'Kit completo Vivant na pedra costeira com óculos pretos, caixa branca rígida, case de veludo preto e paninho de microfibra cinza',
};

export const CATALOG_FILTERS: { key: ProductCategoryFilter; label: string }[] = [
  { key: 'todos', label: 'Todos os modelos' },
  { key: 'acetato', label: 'Acetato Praia & Sol' },
  { key: 'casual', label: 'Casual Atemporal' },
  { key: 'metal', label: 'Metal Leve' },
];

export const PRODUCTS: EyewearProduct[] = [
  {
    id: 'vivant-indonesia',
    name: 'Vivant Indonésia',
    subtitle: 'Quadrado em acetato para praia e dia a dia',
    categoryLabel: 'Acetato Praia & Sol',
    filterKey: 'acetato',
    imageSrc: indonesiaImg,
    imageAlt: 'Óculos reais Vivant Indonésia pretos foscos em base off-white',
    pricePix: 219,
    priceCard: 239,
    installments: 6,
    weightGrams: 31,
    fitWidth: '142 mm',
    occasionTag: 'Praia & Pós-praia',
    editorialTag: 'Destaque Itacaré',
    shortDescription:
      'Armação geométrica de presença marcante para acompanhar da areia da praia ao encontro casual na cidade.',
    variants: [
      {
        id: 'indonesia-preto',
        name: 'Preto Fosco',
        frameColorName: 'Acetato Preto Fosco',
        lensColorName: 'Cinza Fumê UV400',
        swatchHex: '#18181B',
        photoFilterClass: 'brightness-100 contrast-100',
        vlt: '12% VLT',
        uvProtection: 'UV400 Polarizado',
      },
      {
        id: 'indonesia-grafite',
        name: 'Cinza Grafite',
        frameColorName: 'Acetato Cinza Escuro',
        lensColorName: 'Fumê Neutro UV400',
        swatchHex: '#52525B',
        photoFilterClass: 'brightness-105 contrast-95 grayscale',
        vlt: '15% VLT',
        uvProtection: 'UV400 Certificado',
      },
      {
        id: 'indonesia-brilho',
        name: 'Preto Piano',
        frameColorName: 'Acetato Preto Brilho',
        lensColorName: 'Preto Total UV400',
        swatchHex: '#09090B',
        photoFilterClass: 'brightness-95 contrast-110',
        vlt: '11% VLT',
        uvProtection: 'UV400 Polarizado',
      },
    ],
  },
  {
    id: 'vivant-itacare',
    name: 'Vivant Itacaré',
    subtitle: 'Redondo clássico de visual descomplicado',
    categoryLabel: 'Casual Atemporal',
    filterKey: 'casual',
    imageSrc: itacareImg,
    imageAlt: 'Óculos reais Vivant Itacaré redondos sobre pedra off-white',
    pricePix: 199,
    priceCard: 219,
    installments: 6,
    weightGrams: 28,
    fitWidth: '138 mm',
    occasionTag: 'Uso Casual & Orla',
    editorialTag: 'Mais pedido',
    shortDescription:
      'Silhueta arredondada leve e versátil que combina naturalmente com camiseta básica, linho e dias de sol na costa.',
    variants: [
      {
        id: 'itacare-carvao',
        name: 'Escuro Marmorizado',
        frameColorName: 'Acetato Escuro Marmorizado',
        lensColorName: 'Cinza Escuro UV400',
        swatchHex: '#27272A',
        photoFilterClass: 'brightness-100 contrast-100',
        vlt: '14% VLT',
        uvProtection: 'UV400 Certificado',
      },
      {
        id: 'itacare-cinza',
        name: 'Cinza Urbano',
        frameColorName: 'Cinza Translúcido',
        lensColorName: 'Fumê Suave UV400',
        swatchHex: '#71717A',
        photoFilterClass: 'grayscale contrast-105 brightness-105',
        vlt: '20% VLT',
        uvProtection: 'UV400 Certificado',
      },
    ],
  },
  {
    id: 'vivant-tiririca',
    name: 'Vivant Tiririca',
    subtitle: 'Retangular essencial em preto puro',
    categoryLabel: 'Acetato Praia & Sol',
    filterKey: 'acetato',
    imageSrc: tiriricaImg,
    imageAlt: 'Óculos reais Vivant Tiririca pretos com lentes cinza em base branca',
    pricePix: 209,
    priceCard: 229,
    installments: 6,
    weightGrams: 29,
    fitWidth: '140 mm',
    occasionTag: 'Sol Intenso & Cidade',
    shortDescription:
      'Linhas limpas e corte retangular atemporal em preto absoluto com lentes cinza-escuras para alta claridade.',
    variants: [
      {
        id: 'tiririca-preto',
        name: 'Preto Clássico',
        frameColorName: 'Acetato Preto Polido',
        lensColorName: 'Cinza Fumê UV400',
        swatchHex: '#111111',
        photoFilterClass: 'brightness-100 contrast-100',
        vlt: '12% VLT',
        uvProtection: 'UV400 Certificado',
      },
      {
        id: 'tiririca-grafite',
        name: 'Grafite Fosco',
        frameColorName: 'Acetato Cinza Chumbo',
        lensColorName: 'Cinza Degradê UV400',
        swatchHex: '#3F3F46',
        photoFilterClass: 'brightness-110 contrast-90',
        vlt: '18% VLT',
        uvProtection: 'UV400 Certificado',
      },
    ],
  },
  {
    id: 'vivant-prainha',
    name: 'Vivant Prainha',
    subtitle: 'Armação metálica leve com lente degradê',
    categoryLabel: 'Metal Leve',
    filterKey: 'metal',
    imageSrc: prainhaImg,
    imageAlt: 'Óculos reais Vivant Prainha metálicos cinza prata com lente degradê',
    pricePix: 229,
    priceCard: 249,
    installments: 6,
    weightGrams: 19,
    fitWidth: '139 mm',
    occasionTag: 'Fim de Tarde & Casual',
    editorialTag: 'Ultralight 19g',
    shortDescription:
      'Estrutura fina em metal escovado resistente à maresia com lentes degradê em cinza suave para todo o dia.',
    variants: [
      {
        id: 'prainha-prata',
        name: 'Prata Escovado',
        frameColorName: 'Metal Prata Acetinado',
        lensColorName: 'Cinza Degradê UV400',
        swatchHex: '#A1A1AA',
        photoFilterClass: 'brightness-100 contrast-100',
        vlt: '26% VLT',
        uvProtection: 'UV400 Certificado',
      },
      {
        id: 'prainha-grafite',
        name: 'Grafite Escuro',
        frameColorName: 'Metal Chumbo',
        lensColorName: 'Fumê Polarizado',
        swatchHex: '#52525B',
        photoFilterClass: 'brightness-90 contrast-110',
        vlt: '16% VLT',
        uvProtection: 'UV400 Polarizado',
      },
    ],
  },
  {
    id: 'vivant-concha',
    name: 'Vivant Concha',
    subtitle: 'Off-white escultórico com contraste escuro',
    categoryLabel: 'Casual Atemporal',
    filterKey: 'casual',
    imageSrc: conchaImg,
    imageAlt: 'Óculos reais Vivant Concha off-white com lentes escuras em pedra cinza',
    pricePix: 215,
    priceCard: 235,
    installments: 6,
    weightGrams: 27,
    fitWidth: '137 mm',
    occasionTag: 'Praia & Look Resort',
    shortDescription:
      'Armação em acetato off-white marfim que ilumina o visual sob a luz natural da praia sem abrir mão do filtro solar.',
    variants: [
      {
        id: 'concha-offwhite',
        name: 'Off-White Marfim',
        frameColorName: 'Acetato Off-White',
        lensColorName: 'Carvão Escuro UV400',
        swatchHex: '#E7E5E4',
        photoFilterClass: 'brightness-100 contrast-100',
        vlt: '14% VLT',
        uvProtection: 'UV400 Certificado',
      },
      {
        id: 'concha-cinza-gelo',
        name: 'Cinza Gelo',
        frameColorName: 'Acetato Cinza Claro',
        lensColorName: 'Fumê Total UV400',
        swatchHex: '#D4D4D8',
        photoFilterClass: 'grayscale brightness-95 contrast-105',
        vlt: '13% VLT',
        uvProtection: 'UV400 Certificado',
      },
    ],
  },
  {
    id: 'vivant-jeribucacu',
    name: 'Vivant Jeribucaçu',
    subtitle: 'Ponte dupla em aço e preto para sol forte',
    categoryLabel: 'Metal Leve',
    filterKey: 'metal',
    imageSrc: jeribucacuImg,
    imageAlt: 'Óculos reais Vivant Jeribucaçu estilo navegador em metal grafite e preto',
    pricePix: 235,
    priceCard: 255,
    installments: 6,
    weightGrams: 24,
    fitWidth: '144 mm',
    occasionTag: 'Beira-mar & Estrada',
    shortDescription:
      'Ampla cobertura para dias de claridade intensa na praia ou estrada, unindo aço escovado grafite e hastes pretas.',
    variants: [
      {
        id: 'jeribucacu-grafite',
        name: 'Aço Grafite',
        frameColorName: 'Metal Grafite Escovado',
        lensColorName: 'Cinza Polarizado UV400',
        swatchHex: '#3F3F46',
        photoFilterClass: 'brightness-100 contrast-100',
        vlt: '11% VLT',
        uvProtection: 'UV400 Polarizado',
      },
      {
        id: 'jeribucacu-preto',
        name: 'Preto Fosco',
        frameColorName: 'Metal Preto Anodizado',
        lensColorName: 'Fumê Total UV400',
        swatchHex: '#18181B',
        photoFilterClass: 'brightness-90 contrast-115',
        vlt: '10% VLT',
        uvProtection: 'UV400 Polarizado',
      },
    ],
  },
];

export const LIGHT_CONDITIONS: LightCondition[] = [
  {
    id: 'sol-praia',
    title: 'Sol pleno na praia',
    contextLabel: 'Areia branca & reflexo do mar · 11h–15h',
    vltRange: '11% – 14% VLT',
    vltPercent: 14,
    uvRating: 'Bloqueio 100% UVA / UVB (UV400)',
    lensRecommendation: 'Fumê Total ou Cinza Polarizado',
    summary:
      'Reduz o brilho intenso refletido pela areia e pela água mantendo leitura nítida e zero fadiga visual.',
    overlayOpacity: 0.36,
  },
  {
    id: 'fim-de-tarde',
    title: 'Fim de tarde casual',
    contextLabel: 'Orla, calçadão & bares ao ar livre · 16h–18h',
    vltRange: '20% – 28% VLT',
    vltPercent: 26,
    uvRating: 'Proteção UV400 contínua até 400nm',
    lensRecommendation: 'Cinza Degradê Suave',
    summary:
      'Degradê equilibrado que protege contra a luz baixa do entardecer sem escurecer ambientes sombreados.',
    overlayOpacity: 0.18,
  },
  {
    id: 'dia-a-dia',
    title: 'Uso casual & cidade',
    contextLabel: 'Caminhadas, direção e rotina urbana',
    vltRange: '15% – 20% VLT',
    vltPercent: 18,
    uvRating: 'UV400 com camada antirrisco',
    lensRecommendation: 'Cinza Neutro UV400',
    summary:
      'Neutraliza reflexos de vidro e asfalto com fidelidade de contraste para usar o dia inteiro.',
    overlayOpacity: 0.25,
  },
];

export const QUEM_VIVE_STORIES: QuemViveStory[] = [
  {
    id: 'story-praia-itacare',
    title: 'Dia de praia em Itacaré',
    place: 'Itacaré, BA · Praia & Brisa',
    modelUsed: 'Vivant Itacaré · Escuro',
    caption:
      'Armações pensadas para sair direto da areia para um almoço casual sem perder leveza nem estilo.',
    imageSrc: praiaCasualItacareImg,
    imageAlt: 'Homem em roupa casual off-white usando óculos Vivant na praia com coqueiros e mar ao fundo',
  },
  {
    id: 'story-entardecer',
    title: 'Entardecer na areia',
    place: 'Costa do Cacau · Uso Casual',
    modelUsed: 'Vivant Itacaré · Cinza Urbano',
    caption:
      'Conforto óptico real durante toda a tarde à beira-mar com proteção UV400 certificada.',
    imageSrc: praiaFimTardeImg,
    imageAlt: 'Mulher sentada em tronco na praia ao entardecer usando óculos escuros Vivant e camisa cinza de linho',
  },
  {
    id: 'story-orla-urbana',
    title: 'Da orla ao ritmo casual',
    place: 'Calçadão & Cidade · Brasil',
    modelUsed: 'Vivant Tiririca · Preto Clássico',
    caption:
      'Design limpo em preto, off-white e cinza que acompanha produções casuais em qualquer estação.',
    imageSrc: casualDiaSolarImg,
    imageAlt: 'Mulher caminhando no calçadão à beira-mar usando blazer cinza, camiseta branca e óculos pretos Vivant',
  },
];

export const BRAZIL_SHIPPING_REGIONS: BrazilShippingRegion[] = [
  {
    id: 'itacare-retirada',
    regionName: 'Itacaré-BA (Retirada ou Entrega Local)',
    statesLabel: 'Centro, Pituba, Concha, Tiririca',
    deliveryDays: 'No mesmo dia',
    baseFee: 0,
    freeThreshold: 0,
    carrierNote: 'Retire na loja em Itacaré-BA ou receba por portador local.',
  },
  {
    id: 'nordeste',
    regionName: 'Bahia & Nordeste',
    statesLabel: 'BA, SE, AL, PE, PB, RN, CE, PI, MA',
    deliveryDays: '2 a 5 dias úteis',
    baseFee: 22,
    freeThreshold: FREE_SHIPPING_THRESHOLD,
    carrierNote: 'Envio expresso saindo de Itacaré-BA com código de rastreio.',
  },
  {
    id: 'sudeste',
    regionName: 'Sudeste',
    statesLabel: 'SP, RJ, MG, ES',
    deliveryDays: '3 a 6 dias úteis',
    baseFee: 26,
    freeThreshold: FREE_SHIPPING_THRESHOLD,
    carrierNote: 'Despacho aéreo protegido em caixa rígida Vivant.',
  },
  {
    id: 'centro-oeste-sul',
    regionName: 'Sul & Centro-Oeste',
    statesLabel: 'PR, SC, RS, DF, GO, MT, MS',
    deliveryDays: '4 a 8 dias úteis',
    baseFee: 29,
    freeThreshold: FREE_SHIPPING_THRESHOLD,
    carrierNote: 'Rastreamento completo dos Correios / transportadora.',
  },
  {
    id: 'norte',
    regionName: 'Norte',
    statesLabel: 'PA, AM, TO, RO, AC, AP, RR',
    deliveryDays: '6 a 10 dias úteis',
    baseFee: 34,
    freeThreshold: FREE_SHIPPING_THRESHOLD,
    carrierNote: 'Embalagem reforçada com seguro de entrega nacional.',
  },
];
