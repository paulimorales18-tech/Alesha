import { Product } from '../types';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBx2LF87k_sA-rQ9sb6qnt4FlnAnzrGESMohf8fTzLPhLPwfAcaRfRQS8FNSn-mV4BkU4yGITl-Tm5USsPCBJiLaIyqBNSdk3HQcPYjKQbSzM8nXMt5JAjDKini7ITyx2zXJydeOXEWq9aEh5b90YOuGrAafUFdfn1LMM0Hmg2COFGWpMJiHVD0AToaEZRJy7O8y8H8nA0pkoO1svyryDN36WtrWoozVxGKSpNtH0qw4_qOeGg';

export const INITIAL_CATALOG: Product[] = [
  {
    id: 'solera',
    sku: 'AL-COL-01',
    name: 'Collar Solera Perla Barroca',
    category: 'Collares',
    price: 78000,
    description: 'Cadena fina bañada en oro 18k con perla natural cultivada.',
    materials: 'Bronce con baño de oro de 18k (3 micras) y perla barroca de río.',
    careNote: 'Evita el contacto directo con perfumes o cremas. Guarda en su bolsa de tela.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAVU36LMUsK2TH_ffgvuC9jKp_t6cGNS_f_z7yp5LkWI_xz3ziFowHFGCq8fSBY4UABz744bsEmwmF_k64rM1oyL4Prpjft2Rcp0tpE8BhoPBka2pKDlmHF5kxmCJ13PpIvyHPlRlxN1a9_Ium5Ta4Y1ftnm3bz7Fk5h6IZNzbtZ0lOFm5FhNxEFv0TOLbSEq7oqR3tlrnRe6GxXwuKN1pA1B4U72a-XxdZUuV6ifFhFbZzoGDHKg',
    selectedVariant: 0,
    variants: [
      { label: 'Oro 18k · 40 cm', stock: 9 },
      { label: 'Oro 18k · 45 cm', stock: 4 },
    ],
  },
  {
    id: 'camila',
    sku: 'AL-COL-02',
    name: 'Collar Camila Doble Cadena',
    category: 'Collares',
    price: 92000,
    description: 'Doble cadena espiga con medalla lisa grabable.',
    materials: 'Baño de oro de 18k o plata ley 925 con broche tipo langosta reforzado.',
    careNote: 'Limpia suavemente con paño seco después de cada uso para conservar el brillo.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCNuRcI7MOylJUeKaybhF7vjiOvcyyKodDLDPLVUCvV9F7rfWl_Oo4NDAXRuUX443cobHGdnwJ96UWhPSHmfZy4_3xcsK3JU5J3emoZtn60h_bnTs1wf6XfntZk0ZPVycjRPT2t0wW29DMN-lxmo7iM90q097jN47qe5RLIXZrvGYcB06ps8Hxc4crGIils7rud8ejsZqRBpjo0zt67oI-KaZuJc50khKHD1arp7oW971mDABX47g',
    selectedVariant: 0,
    variants: [
      { label: 'Oro 18k · 42 cm', stock: 2 },
      { label: 'Plata · 42 cm', stock: 6 },
    ],
  },
  {
    id: 'sienna',
    sku: 'AL-COL-03',
    name: 'Collar Sienna Piedra Granate',
    category: 'Collares',
    price: 85000,
    description: 'Cuentas de granate natural ensambladas a mano con broche dorado.',
    materials: 'Granate facetado natural, hilo de alta resistencia y herrajes bañados en oro 18k.',
    careNote: 'Cada piedra natural presenta vetas y matices únicos hechos a mano.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB4d50UiEldY5GRa6W-upVll61xbPdY6Jy9ZwAAf7hRBUb8O77G-aM0Kw4PE6MbL3ht9VHqAViQb9PvaIEOk15uSzGK4MlkL7papnY71yiESE-Ai-KWDXsX1-AyZH00aVOt4p6VCghAwIaLWt3IgxBgRXtk93dRyUatpv3gAgNP2LA1ql0y8z3QT4kk8ezpwJCKuEU5_Qv5pC6glFQ3IaFUlBxvNIlV37f02ECxwhXq_AUdtmFquQ',
    selectedVariant: 1,
    variants: [
      { label: 'Granate · 38 cm', stock: 0 },
      { label: 'Granate · 42 cm', stock: 3 },
    ],
  },
  {
    id: 'alba',
    sku: 'AL-MAN-01',
    name: 'Manilla Alba Seda Trenzada',
    category: 'Manillas',
    price: 46000,
    description: 'Cordón de seda burdeos tejido con balines en oro 18k.',
    materials: 'Seda trenzada artesanal y balines diamantados con baño en oro de 18k.',
    careNote: 'Nudo corredizo adaptable de 15 a 22 cm. Resistente al uso diario.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBfSirXfJOBIKlfQ5YDXpAhaxWApSEJkglxsKywH9g8SKosk_KEcOGa924nEejXCXEDH6FMQtcPWKIvfp1C_kZB6lmyGF_3DBbq2Gr1_B_g-769NcD7uHcBb3wpsrSvawITDzoCsMD8tiQKAbtQ2f-Z6_DExBghprPhMUo681Nm35Lh1xDSvVT4LvXwsp9HqRmq5JKXlr54jxZlwKKCQTzS_6bJ7xhyDRj_Q00ysSzo84GF4ev0',
    selectedVariant: 0,
    variants: [
      { label: 'Burdeos · Ajustable', stock: 14 },
      { label: 'Champán · Ajustable', stock: 5 },
    ],
  },
  {
    id: 'noa',
    sku: 'AL-MAN-02',
    name: 'Manilla Noa Brazalete Martillado',
    category: 'Manillas',
    price: 64000,
    description: 'Set de brazalete rígido texturizado y cadena delgada.',
    materials: 'Aleación hipoalergénica libre de níquel con acabado martillado en oro 18k.',
    careNote: 'Incluye dos piezas independientes para usar juntas o por separado.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB7zWd3JgiN7ZQ6nbOSKfYLbd92_zDuuSK7wq7qunpYH0N8iuT5-mWsQqb0CaHApt3YylCuGogpw0AORDvQHHapXZlHiymYkAkmrcjViXohMN3gb4Jgw5Jkp-YH2oT6SVa3XGc9m4bqWOJwPeidFdNAqwULiPpkKqVQN6RmaixgeBFxcURTycNfjG7UE3I5FOjkppmlhCMLUa3LP0CYq8DL5WhWh8_GEWHXZAPQqMvnmhf8wro',
    selectedVariant: 0,
    variants: [
      { label: 'Oro 18k · S/M', stock: 2 },
      { label: 'Oro 18k · M/L', stock: 7 },
    ],
  },
  {
    id: 'olivia',
    sku: 'AL-MAN-03',
    name: 'Manilla Olivia Perlas Finas',
    category: 'Manillas',
    price: 58000,
    description: 'Perlas de río calibradas con cierre seguro tipo mosquetón.',
    materials: 'Perlas cultivadas de 4 mm y broche de seguridad bañado en oro 18k.',
    careNote: 'Evita sumergir en agua de mar o piscina para proteger el nácar natural.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBErw1QDrWxknc_JzXQBDDGENjC1ruW2qySEBzVh-kzWkXagZjCcdaOA_yxvQPsQHJFaH8ILg0S4yWe7POMRNUcCe_BjH6Ivimm-VcuiuuCwA9shXBKIaN32PIiVGVtJJVwIy6FyxJKtiRJ8-2ztIQms7mIUQ3EoqF7OfCgaD8bhRwz8CkGp33Htvr0HXLC_UPReotZhEFwBKOVfeZfwG98VYVakjttZwrECT4omrKbGks78uVdoLQw',
    selectedVariant: 0,
    variants: [
      { label: 'Perla · 17 cm', stock: 8 },
      { label: 'Perla · 19 cm', stock: 0 },
    ],
  },
];

export const FREE_SHIPPING_THRESHOLD = 150000;
export const STANDARD_SHIPPING_FEE = 12000;

export function formatCOP(value: number): string {
  return '$' + value.toLocaleString('es-CO');
}
