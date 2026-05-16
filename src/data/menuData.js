export const menuCategories = [
  {
    category: 'Suppen & Vorspeisen',
    description: 'Leichte Klassiker zum Ankommen, warm serviert und ideal zum Teilen.',
    items: [
      {
        name: 'Pekinggulaschsuppe',
        detail: 'Süß-sauer und pikant abgeschmeckt',
        price: '2,50 €',
      },
      {
        name: 'Wan-Tan-Suppe',
        detail: 'Schweinehacktaschen in feiner Nudelbrühe',
        price: '3,50 €',
      },
      {
        name: 'Frühlingsrolle',
        detail: 'Mit Fleischfüllung und Gemüse',
        price: '2,80 €',
      },
      {
        name: 'Tsingtao-Minirollen',
        detail: 'Vier Stück mit süß-saurer Sauce',
        price: '2,90 €',
      },
    ],
  },
  {
    category: 'Vom Wok',
    description: 'Beliebte Fleischgerichte mit Gemüse und aromatischen Saucen.',
    items: [
      {
        name: 'Hühnerfleisch mit Gemüse',
        detail: 'Klassisch gebraten, mild und frisch',
        price: '10,50 €',
      },
      {
        name: 'Hähnchenfilet knusprig',
        detail: 'Mit Gemüse und süß-saurer Sauce',
        price: '10,50 €',
      },
      {
        name: 'Rindfleisch mit Zwiebeln',
        detail: 'Herzhaft, aromatisch und direkt aus dem Wok',
        price: '10,50 €',
      },
      {
        name: 'Ente knusprig',
        detail: 'Mit Gemüse, Sauce nach Wahl und feiner Kruste',
        price: 'ab 13,50 €',
      },
    ],
  },
  {
    category: 'Reis, Nudeln & Vegetarisch',
    description: 'Sättigende Favoriten für die Mittagspause oder den gemütlichen Abend.',
    items: [
      {
        name: 'Gebratener Reis mit Gemüse',
        detail: 'Würzig gebraten und vegetarisch',
        price: '8,00 €',
      },
      {
        name: 'Gebratene Nudeln mit Hühnerfleisch',
        detail: 'Mit frischem Gemüse',
        price: '9,50 €',
      },
      {
        name: 'Bami-Goreng Spezial',
        detail: 'Mit Schweinefleisch, Hühnerfleisch und Gemüse',
        price: '9,50 €',
      },
      {
        name: 'Tofu Spezial nach China-Art',
        detail: 'Vegetarisch, warm und ausgewogen',
        price: '8,90 €',
      },
    ],
  },
];

export const buffetHighlights = [
  'Buffet mit Köstlichkeiten aus China, Indien, Japan und der Mongolei',
  'Kalte und warme Vorspeisen, Fisch, Fleisch, Beilagen und Desserts',
  'Mongolischer Grill für individuell zusammengestellte Teller',
  'À-la-carte-Auswahl zusätzlich zum bewährten Buffet',
];

export const buffetSchedule = [
  {
    title: 'Buffet am Mittag',
    days: 'Dienstag bis Samstag',
    time: '12:00 - 14:30 Uhr',
    priceEuro: '23',
    priceCent: '50',
    priceNote: 'Preis pro Person',
    childPrices: [
      'TODO: Kinderpreis 3 - 5 Jahre ergänzen',
      'TODO: Kinderpreis 6 - 11 Jahre ergänzen',
    ],
  },
  {
    title: 'Buffet am Abend',
    days: 'Dienstag bis Samstag',
    time: '18:00 - 22:00 Uhr',
    priceEuro: '27',
    priceCent: '99',
    priceNote: 'Preis pro Person',
    childPrices: [
      'TODO: Kinderpreis 3 - 5 Jahre ergänzen',
      'TODO: Kinderpreis 6 - 11 Jahre ergänzen',
    ],
  },
  {
    title: 'Sonn- & Feiertage',
    days: 'Ganztägig großes Buffet',
    time: '12:00 - 22:00 Uhr',
    priceEuro: '29',
    priceCent: '99',
    priceNote: 'Preis pro Person',
    childPrices: [
      'TODO: Kinderpreis 3 - 5 Jahre ergänzen',
      'TODO: Kinderpreis 6 - 11 Jahre ergänzen',
    ],
  },
];

export const buffetIncludes = [
  'Vorspeisen, Suppen und Salate',
  'Maki und Sushi',
  'Warme Gerichte und Fingerfood',
  'Mongolischer Grill',
  'Frisches Obst, Dessert und Eis',
];
