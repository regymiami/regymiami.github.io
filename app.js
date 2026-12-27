/**
 * ArrowMax Storefront — Interactive logic, trilingual i18n (EN / ES / PT),
 * category filtering, flagship color spotlight, quick-view modal & analytics hook.
 */
(function () {
  'use strict';

  /* Optional Analytics Configuration:
   * Paste your GA4 Measurement ID (e.g. 'G-XXXXXXXXXX') or handle events inside trackEvent().
   */
  const STORE_URL = 'https://arrowmax-llc.square.site';
  const TOTE_CHECKOUT_URL = 'https://square.link/u/zRGtZXbx';
  const SITE_URL = 'https://regymiami.github.io/';

  function trackEvent(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params || {});
    }
    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', name, params || {});
    }
  }

  /* Product catalog (100% real items, prices, and Square checkout links) */
  const PRODUCTS = [
    {
      id: 'tote-black',
      category: 'sets',
      colorKey: 'black',
      swatchHex: '#1c1b1d',
      price: 65.00,
      unitPrice: '$16.25',
      image: 'images/tote-set-black.jpg',
      buyUrl: TOTE_CHECKOUT_URL,
      featuredOrder: 1,
      badgeType: 'accent',
      isToteSet: true,
      i18n: {
        en: {
          title: '4-Piece Tote Set — Black',
          color: 'Black',
          catLabel: '4-Piece Set',
          badge: '4 Pieces · Best Value',
          desc: 'Timeless croc-embossed black tote, matching crossbody, zippered pouch, and card holder.',
          points: ['Includes 4 coordinated pieces', 'Only $16.25 per piece ($65 total)', 'Classic black matches every outfit', 'Great for work, travel & gifting'],
          note: 'Tip: After clicking Buy Now, choose Black on the secure Square checkout page.'
        },
        es: {
          title: 'Set Tote 4 Piezas — Negro',
          color: 'Negro',
          catLabel: 'Set 4 Piezas',
          badge: '4 Piezas · Mejor Valor',
          desc: 'Bolso tote negro efecto cocodrilo, bandolera a juego, necessaire con cierre y tarjetero.',
          points: ['Incluye 4 piezas coordinadas', 'Solo $16.25 por pieza ($65 en total)', 'Negro clásico combinable con todo', 'Ideal para trabajo, viajes y regalos'],
          note: 'Consejo: Al hacer clic en Comprar, elige Negro en el checkout seguro de Square.'
        },
        pt: {
          title: 'Kit Tote 4 Peças — Preto',
          color: 'Preto',
          catLabel: 'Kit 4 Peças',
          badge: '4 Peças · Melhor Valor',
          desc: 'Bolsa tote preta textura croco, tiracolo combinando, necessaire com zíper e porta-cartões.',
          points: ['Inclui 4 peças coordenadas', 'Apenas $16.25 por peça ($65 no total)', 'Preto clássico combina com tudo', 'Perfeito para trabalho, viagem e presente'],
          note: 'Dica: Ao clicar em Comprar, selecione Preto no checkout seguro da Square.'
        }
      }
    },
    {
      id: 'tote-brown',
      category: 'sets',
      colorKey: 'brown',
      swatchHex: '#9b522a',
      price: 65.00,
      unitPrice: '$16.25',
      image: 'images/tote-set-brown.jpg',
      buyUrl: TOTE_CHECKOUT_URL,
      featuredOrder: 2,
      badgeType: 'default',
      isToteSet: true,
      i18n: {
        en: {
          title: '4-Piece Tote Set — Brown',
          color: 'Brown',
          catLabel: '4-Piece Set',
          badge: '4 Pieces',
          desc: 'Warm cognac-brown croc-embossed tote with matching crossbody, zippered pouch, and card holder.',
          points: ['Includes 4 coordinated pieces', 'Only $16.25 per piece ($65 total)', 'Rich warm cognac everyday tone', 'Gold-tone hardware finish'],
          note: 'Tip: After clicking Buy Now, choose Brown on the secure Square checkout page.'
        },
        es: {
          title: 'Set Tote 4 Piezas — Marrón',
          color: 'Marrón',
          catLabel: 'Set 4 Piezas',
          badge: '4 Piezas',
          desc: 'Tote marrón coñac efecto cocodrilo con bandolera a juego, bolso interior con cierre y tarjetero.',
          points: ['Incluye 4 piezas coordinadas', 'Solo $16.25 por pieza ($65 en total)', 'Tono coñac cálido para uso diario', 'Herrajes en tono dorado'],
          note: 'Consejo: Al hacer clic en Comprar, elige Marrón en el checkout seguro de Square.'
        },
        pt: {
          title: 'Kit Tote 4 Peças — Marrom',
          color: 'Marrom',
          catLabel: 'Kit 4 Peças',
          badge: '4 Peças',
          desc: 'Bolsa tote marrom conhaque textura croco com tiracolo combinando, necessaire e porta-cartões.',
          points: ['Inclui 4 peças coordenadas', 'Apenas $16.25 por peça ($65 no total)', 'Tom conhaque elegante para o dia a dia', 'Ferragens em tom dourado'],
          note: 'Dica: Ao clicar em Comprar, selecione Marrom no checkout seguro da Square.'
        }
      }
    },
    {
      id: 'tote-navy',
      category: 'sets',
      colorKey: 'navy',
      swatchHex: '#1f355c',
      price: 65.00,
      unitPrice: '$16.25',
      image: 'images/tote-set-navy.jpg',
      buyUrl: TOTE_CHECKOUT_URL,
      featuredOrder: 3,
      badgeType: 'default',
      isToteSet: true,
      i18n: {
        en: {
          title: '4-Piece Tote Set — Navy Blue',
          color: 'Navy Blue',
          catLabel: '4-Piece Set',
          badge: '4 Pieces',
          desc: 'Polished navy croc-embossed tote paired with matching crossbody, zippered pouch, and card holder.',
          points: ['Includes 4 coordinated pieces', 'Only $16.25 per piece ($65 total)', 'Refined navy pairs cleanly with denim & neutrals', 'Smart compartments for daily essentials'],
          note: 'Tip: After clicking Buy Now, choose Navy Blue on the secure Square checkout page.'
        },
        es: {
          title: 'Set Tote 4 Piezas — Azul Marino',
          color: 'Azul Marino',
          catLabel: 'Set 4 Piezas',
          badge: '4 Piezas',
          desc: 'Tote azul marino efecto cocodrilo con bandolera a juego, bolso con cierre y tarjetero.',
          points: ['Incluye 4 piezas coordinadas', 'Solo $16.25 por pieza ($65 en total)', 'Azul marino elegante con jeans y neutros', 'Organización práctica para todos los días'],
          note: 'Consejo: Al hacer clic en Comprar, elige Azul Marino en el checkout seguro de Square.'
        },
        pt: {
          title: 'Kit Tote 4 Peças — Azul Marinho',
          color: 'Azul Marinho',
          catLabel: 'Kit 4 Peças',
          badge: '4 Peças',
          desc: 'Bolsa tote azul marinho textura croco com tiracolo combinando, necessaire e porta-cartões.',
          points: ['Inclui 4 peças coordenadas', 'Apenas $16.25 por peça ($65 no total)', 'Azul marinho sofisticado com jeans e tons neutros', 'Espaço ideal para os itens do dia a dia'],
          note: 'Dica: Ao clicar em Comprar, selecione Azul Marinho no checkout seguro da Square.'
        }
      }
    },
    {
      id: 'tote-pink',
      category: 'sets',
      colorKey: 'pink',
      swatchHex: '#d5a8b0',
      price: 65.00,
      unitPrice: '$16.25',
      image: 'images/tote-set-pink.jpg',
      buyUrl: TOTE_CHECKOUT_URL,
      featuredOrder: 4,
      badgeType: 'default',
      isToteSet: true,
      i18n: {
        en: {
          title: '4-Piece Tote Set — Pink',
          color: 'Pink',
          catLabel: '4-Piece Set',
          badge: '4 Pieces',
          desc: 'Soft blush-pink croc-embossed tote with matching crossbody, zippered pouch, and card holder.',
          points: ['Includes 4 coordinated pieces', 'Only $16.25 per piece ($65 total)', 'Feminine Miami blush-pink hue', 'An effortless gift-ready set'],
          note: 'Tip: After clicking Buy Now, choose Pink on the secure Square checkout page.'
        },
        es: {
          title: 'Set Tote 4 Piezas — Rosa',
          color: 'Rosa',
          catLabel: 'Set 4 Piezas',
          badge: '4 Piezas',
          desc: 'Tote rosa pastel efecto cocodrilo con bandolera a juego, bolso con cierre y tarjetero.',
          points: ['Incluye 4 piezas coordinadas', 'Solo $16.25 por pieza ($65 en total)', 'Tono rosa delicado y femenino', 'Ideal para regalar'],
          note: 'Consejo: Al hacer clic en Comprar, elige Rosa en el checkout seguro de Square.'
        },
        pt: {
          title: 'Kit Tote 4 Peças — Rosa',
          color: 'Rosa',
          catLabel: 'Kit 4 Peças',
          badge: '4 Peças',
          desc: 'Bolsa tote rosa claro textura croco com tiracolo combinando, necessaire e porta-cartões.',
          points: ['Inclui 4 peças coordenadas', 'Apenas $16.25 por peça ($65 no total)', 'Tom rosa blush feminino e delicado', 'Excelente opção para presente'],
          note: 'Dica: Ao clicar em Comprar, selecione Rosa no checkout seguro da Square.'
        }
      }
    },
    {
      id: 'tote-red',
      category: 'sets',
      colorKey: 'red',
      swatchHex: '#9d2431',
      price: 65.00,
      unitPrice: '$16.25',
      image: 'images/tote-set-red.jpg',
      buyUrl: TOTE_CHECKOUT_URL,
      featuredOrder: 5,
      badgeType: 'default',
      isToteSet: true,
      i18n: {
        en: {
          title: '4-Piece Tote Set — Red',
          color: 'Red',
          catLabel: '4-Piece Set',
          badge: '4 Pieces',
          desc: 'Statement crimson-red croc-embossed tote with matching crossbody, zippered pouch, and card holder.',
          points: ['Includes 4 coordinated pieces', 'Only $16.25 per piece ($65 total)', 'Bold crimson accent that stands out', 'Gold-tone clasp & zipper details'],
          note: 'Tip: After clicking Buy Now, choose Red on the secure Square checkout page.'
        },
        es: {
          title: 'Set Tote 4 Piezas — Rojo',
          color: 'Rojo',
          catLabel: 'Set 4 Piezas',
          badge: '4 Piezas',
          desc: 'Tote rojo carmesí efecto cocodrilo con bandolera a juego, bolso con cierre y tarjetero.',
          points: ['Incluye 4 piezas coordinadas', 'Solo $16.25 por pieza ($65 en total)', 'Rojo elegante que destaca cualquier look', 'Detalles metálicos en dorado'],
          note: 'Consejo: Al hacer clic en Comprar, elige Rojo en el checkout seguro de Square.'
        },
        pt: {
          title: 'Kit Tote 4 Peças — Vermelho',
          color: 'Vermelho',
          catLabel: 'Kit 4 Peças',
          badge: '4 Peças',
          desc: 'Bolsa tote vermelha textura croco com tiracolo combinando, necessaire e porta-cartões.',
          points: ['Inclui 4 peças coordenadas', 'Apenas $16.25 por peça ($65 no total)', 'Vermelho marcante que valoriza qualquer look', 'Acabamentos e ferragens douradas'],
          note: 'Dica: Ao clicar em Comprar, selecione Vermelho no checkout seguro da Square.'
        }
      }
    },
    {
      id: 'caramel-handbag',
      category: 'handbags',
      price: 69.00,
      image: 'images/caramel-handbag.jpg',
      buyUrl: 'https://arrowmax-llc.square.site/product/bolsa-caramelo/WIR5DEYT5FON4KO6ZVT3UTYY',
      featuredOrder: 6,
      badgeType: 'default',
      isToteSet: false,
      i18n: {
        en: {
          title: 'Caramel Handbag',
          catLabel: 'Handbag',
          badge: 'Everyday Classic',
          desc: 'Warm glossy caramel silhouette with sculpted top handle and detachable crossbody strap.',
          points: ['Structured glossy caramel finish', 'Carry by top handle or crossbody strap', 'Direct single-product Square checkout', 'Ships across the U.S. from Miami'],
          note: 'Direct product link — takes you straight to Caramel Handbag on Square.'
        },
        es: {
          title: 'Bolso Caramelo',
          catLabel: 'Bolso de Mano',
          badge: 'Clásico Diario',
          desc: 'Silueta estructurada en tono caramelo con asa superior elegante y correa bandolera.',
          points: ['Acabado caramelo brillante estructurado', 'Llévalo de mano o cruzado', 'Checkout directo del producto en Square', 'Envíos a todo EE. UU. desde Miami'],
          note: 'Enlace directo al Bolso Caramelo en nuestra tienda Square.'
        },
        pt: {
          title: 'Bolsa Caramelo',
          catLabel: 'Bolsa de Mão',
          badge: 'Clássico do Dia',
          desc: 'Silhueta estruturada em tom caramelo com alça superior moderna e alça transversal.',
          points: ['Acabamento caramelo brilhante estruturado', 'Use na mão ou transversal no ombro', 'Checkout direto do produto na Square', 'Envio para todo os EUA saindo de Miami'],
          note: 'Link direto para a Bolsa Caramelo na nossa loja Square.'
        }
      }
    },
    {
      id: 'signature-handbag',
      category: 'handbags',
      price: 90.00,
      image: 'images/signature-handbag.jpg',
      buyUrl: 'https://arrowmax-llc.square.site/product/bolsa-coach/N6NOCLBU62F2I2N75EWGQPB3',
      featuredOrder: 7,
      badgeType: 'default',
      isToteSet: false,
      i18n: {
        en: {
          title: 'Signature Handbag',
          catLabel: 'Handbag',
          badge: 'Refined Style',
          desc: 'Timeless monogram-inspired top-handle bag with contrasting rose trim and gold-tone clasp.',
          points: ['Elegant structured top-handle silhouette', 'Distinctive rose & olive contrast trim', 'Direct single-product Square checkout', 'Ships across the U.S. from Miami'],
          note: 'Direct product link — takes you straight to Signature Handbag on Square.'
        },
        es: {
          title: 'Bolso Signature',
          catLabel: 'Bolso de Mano',
          badge: 'Estilo Sofisticado',
          desc: 'Bolso clásico de asa superior con detalles en rosa, verde oliva y cierre tono dorado.',
          points: ['Silueta estructurada atemporal', 'Combinación elegante en rosa y oliva', 'Checkout directo del producto en Square', 'Envíos a todo EE. UU. desde Miami'],
          note: 'Enlace directo al Bolso Signature en nuestra tienda Square.'
        },
        pt: {
          title: 'Bolsa Signature',
          catLabel: 'Bolsa de Mão',
          badge: 'Estilo Sofisticado',
          desc: 'Bolsa estruturada atemporal com detalhes em rosa, verde oliva e fecho dourado.',
          points: ['Silhueta clássica e sofisticada', 'Contraste elegante em rosa e oliva', 'Checkout direto do produto na Square', 'Envio para todo os EUA saindo de Miami'],
          note: 'Link direto para a Bolsa Signature na nossa loja Square.'
        }
      }
    },
    {
      id: 'pearl-shell-clutch',
      category: 'clutches',
      price: 98.00,
      image: 'images/pearl-shell-clutch.jpg',
      buyUrl: 'https://arrowmax-llc.square.site/product/clutch-concha/TUP45YH4PJ6CUQHX4WMPYFOG',
      featuredOrder: 8,
      badgeType: 'accent',
      isToteSet: false,
      i18n: {
        en: {
          title: 'Pearl Shell Clutch',
          catLabel: 'Evening Clutch',
          badge: 'Statement Piece',
          desc: 'Luminous mother-of-pearl shell silhouette with gold-tone chain for weddings and evenings out.',
          points: ['Pearlescent sculpted shell design', 'Detachable delicate gold-tone chain', 'Made for dinners, weddings & parties', 'Direct single-product Square checkout'],
          note: 'Direct product link — takes you straight to Pearl Shell Clutch on Square.'
        },
        es: {
          title: 'Clutch Concha Perla',
          catLabel: 'Clutch de Noche',
          badge: 'Pieza Estrella',
          desc: 'Clutch luminosa inspirada en una concha nacarada con cadena dorada para eventos y noches especiales.',
          points: ['Diseño escultural en nácar perlado', 'Delicada cadena dorada removible', 'Ideal para bodas, cenas y fiestas', 'Checkout directo del producto en Square'],
          note: 'Enlace directo al Clutch Concha Perla en nuestra tienda Square.'
        },
        pt: {
          title: 'Clutch Concha Perolada',
          catLabel: 'Clutch de Festa',
          badge: 'Peça Destaque',
          desc: 'Clutch luminosa em formato de concha perolada com corrente dourada para casamentos e noites especiais.',
          points: ['Design escultural com brilho perolado', 'Corrente dourada delicada e removível', 'Perfeita para casamentos, jantares e festas', 'Checkout direto do produto na Square'],
          note: 'Link direto para a Clutch Concha Perolada na nossa loja Square.'
        }
      }
    }
  ];

  /* Page-level trilingual translations */
  const UI = {
    en: {
      pageTitle: 'ArrowMax — Women’s Bags, Wallets & Accessories | Miami, FL',
      announce1: 'Shipped nationwide from <strong>Miami, FL</strong>',
      announce2: '<strong>4-Piece Tote Sets $65</strong> ($16.25 per piece)',
      announce3: 'Secure <strong>Square</strong> checkout',
      brandSub: 'Miami · Est. Boutique',
      navCollection: 'Collection',
      navSet: '4-Piece Set',
      navAbout: 'About',
      navFaq: 'FAQ',
      navShop: 'Full Store',
      heroEyebrow: 'Miami, Florida · Women’s Accessories',
      heroTitle: 'Effortless elegance for every day & every occasion',
      heroLead: 'Hand-picked tote sets, structured handbags, and luminous evening clutches curated by our family boutique in Miami — honest prices with secure Square checkout.',
      heroCtaPrimary: 'Shop the Collection',
      heroCtaSecondary: 'Explore 4-Piece Set',
      heroTrust1: 'Secure Square Checkout',
      heroTrust2: 'U.S. Nationwide Shipping',
      heroTrust3: 'Family-Owned in Miami',
      floatLabel: 'Best Value Set',
      floatTitle: '4-Piece Tote Set',
      floatPrice: '<strong>$65.00</strong> · 5 colors',
      p1Title: '4 Pieces for $65',
      p1Desc: 'Tote, crossbody, pouch & card holder — just $16.25 per piece.',
      p2Title: 'Secure Square Checkout',
      p2Desc: 'Encrypted payments accepting major credit and debit cards.',
      p3Title: 'Curated in Miami',
      p3Desc: 'Every bag selected carefully by ArrowMax LLC.',
      p4Title: 'Shipped Across the U.S.',
      p4Desc: 'Order online anytime from our live Square store.',
      spotBadge: '5 Colors Available',
      spotKicker: 'Signature Value Offer',
      spotTitle: 'The 4-Piece Croc-Embossed Tote Set',
      spotUnit: 'Only $16.25 per piece',
      spotDesc: 'One complete coordinated look for work, errands, travel, or gifting. Pick the shade that matches your wardrobe and get four polished pieces in a single checkout.',
      colorLabel: 'Preview color:',
      includedTitle: 'What’s included in your $65 set',
      inc1: 'Structured Tote Bag',
      inc2: 'Matching Crossbody Bag',
      inc3: 'Zippered Inner Pouch',
      inc4: 'Slim Card Holder',
      spotBuy: 'Buy 4-Piece Set — $65.00',
      spotDetails: 'View Details',
      spotNote: 'Encrypted checkout powered by Square. Select your chosen color on checkout.',
      colKicker: 'Curated Collection',
      colTitle: 'Shop the Collection',
      colSub: 'Explore all eight featured pieces with clean studio views, direct details, and instant Square checkout.',
      fAll: 'All Pieces (8)',
      fSets: '4-Piece Sets (5)',
      fBags: 'Handbags (2)',
      fClutches: 'Evening Clutches (1)',
      sortLabel: 'Sort:',
      sortFeatured: 'Featured',
      sortLow: 'Price: Low to High',
      sortHigh: 'Price: High to Low',
      buyNow: 'Buy Now',
      detailsBtn: 'Details',
      quickHint: 'Quick View',
      perPieceSuffix: '/ piece',
      occKicker: 'Style Guide',
      occTitle: 'Find your next favorite bag',
      occ1K: 'Work & Travel',
      occ1T: '4-Piece Tote Sets',
      occ1L: 'From $65 →',
      occ2K: 'Everyday Polished',
      occ2T: 'Structured Handbags',
      occ2L: 'From $69 →',
      occ3K: 'Nights & Weddings',
      occ3T: 'Pearl Shell Clutch',
      occ3L: '$98.00 →',
      aboutKicker: 'Our Story',
      aboutTitle: 'About ArrowMax',
      aboutP1: 'ArrowMax LLC is a small family business based in Miami, Florida. We hand-pick every bag, wallet, and accessory with care — refined pieces that feel elevated for both everyday wear and special occasions, without luxury markups.',
      aboutP2: 'Every “Buy Now” button takes you directly to our secure Square checkout, where you can complete your order with confidence and browse our full live catalog anytime.',
      stat1V: '8',
      stat1L: 'Curated featured pieces',
      stat2V: '$16.25',
      stat2L: 'Per piece in 4-piece set',
      stat3V: 'U.S.',
      stat3L: 'Nationwide shipping',
      aboutCta: 'Visit Full Square Store',
      faqKicker: 'Good to Know',
      faqTitle: 'Frequently Asked Questions',
      fq1Q: 'How do I pay and is checkout secure?',
      fq1A: 'All purchases are processed securely through Square — our encrypted checkout platform. Click any “Buy Now” button to go straight to Square and pay safely using major credit or debit cards.',
      fq2Q: 'Do you ship outside Miami, Florida?',
      fq2A: 'Yes! ArrowMax ships across the United States directly from Miami, FL. Exact shipping options are shown clearly during Square checkout before you confirm payment.',
      fq3Q: 'What comes inside the $65 4-Piece Tote Set?',
      fq3A: 'Every $65 set includes four matching croc-embossed pieces: a structured main tote bag, a crossbody bag, a zippered inner pouch, and a compact card holder — just $16.25 per piece.',
      fq4Q: 'How do I choose my color for the 4-Piece Tote Set?',
      fq4A: 'Use the interactive color preview above to compare Black, Brown, Navy Blue, Pink, and Red side by side. When you click “Buy Now,” simply select your preferred color on the Square checkout page.',
      fq5Q: 'Where can I see more ArrowMax items?',
      fq5A: 'You can browse our full live catalog anytime at arrowmax-llc.square.site for the latest arrivals, availability, and direct product pages.',
      closeKicker: 'ArrowMax LLC · Miami, FL',
      closeTitle: 'Ready to elevate your everyday style?',
      closeSub: 'Browse all featured pieces right here or jump straight to our full Square store for instant secure checkout.',
      closeCta1: 'Shop the Collection',
      closeCta2: 'Open Square Store',
      footerDesc: 'Small family boutique in Miami, FL offering curated women’s handbags, 4-piece tote sets, wallets & accessories at honest prices.',
      footerCopy: '© 2026 ArrowMax LLC · Miami, FL. All rights reserved.',
      modalBuy: 'Buy Now on Square',
      modalWa: 'Share on WhatsApp',
      modalCopy: 'Copy Link',
      copiedMsg: 'Link copied to clipboard!',
      stickyMeta: '4-Piece Tote Set',
      stickyBtn: 'Shop Now'
    },
    es: {
      pageTitle: 'ArrowMax — Bolsos, Carteras y Accesorios | Miami, FL',
      announce1: 'Envíos a todo EE. UU. desde <strong>Miami, FL</strong>',
      announce2: '<strong>Set Tote 4 Piezas $65</strong> ($16.25 por pieza)',
      announce3: 'Checkout seguro con <strong>Square</strong>',
      brandSub: 'Miami · Boutique',
      navCollection: 'Colección',
      navSet: 'Set 4 Piezas',
      navAbout: 'Nosotros',
      navFaq: 'Preguntas',
      navShop: 'Tienda Completa',
      heroEyebrow: 'Miami, Florida · Accesorios Femeninos',
      heroTitle: 'Elegancia sin esfuerzo para cada día y ocasión',
      heroLead: 'Sets tote de 4 piezas, bolsos estructurados y clutches nacarados elegidos por nuestra boutique familiar en Miami — precios honestos y pago seguro con Square.',
      heroCtaPrimary: 'Ver la Colección',
      heroCtaSecondary: 'Ver Set 4 Piezas',
      heroTrust1: 'Checkout Seguro Square',
      heroTrust2: 'Envíos a Todo EE. UU.',
      heroTrust3: 'Negocio Familiar en Miami',
      floatLabel: 'Mejor Valor',
      floatTitle: 'Set Tote 4 Piezas',
      floatPrice: '<strong>$65.00</strong> · 5 colores',
      p1Title: '4 Piezas por $65',
      p1Desc: 'Tote, bandolera, necessaire y tarjetero — solo $16.25 c/u.',
      p2Title: 'Pago Seguro Square',
      p2Desc: 'Transacciones cifradas con las principales tarjetas.',
      p3Title: 'Selección en Miami',
      p3Desc: 'Cada pieza elegida cuidadosamente por ArrowMax LLC.',
      p4Title: 'Envío Nacional EE. UU.',
      p4Desc: 'Compra online cuando quieras en nuestra tienda Square.',
      spotBadge: '5 Colores Disponibles',
      spotKicker: 'Oferta Destacada',
      spotTitle: 'Set Tote 4 Piezas Efecto Cocodrilo',
      spotUnit: 'Solo $16.25 por pieza',
      spotDesc: 'Un conjunto coordinado completo para el trabajo, viajes o regalos. Elige tu color favorito y llévate cuatro piezas elegantes en un solo pago.',
      colorLabel: 'Vista previa de color:',
      includedTitle: 'Qué incluye tu set de $65',
      inc1: 'Bolso Tote Estructurado',
      inc2: 'Bandolera a Juego',
      inc3: 'Bolso Interior con Cierre',
      inc4: 'Tarjetero Compacto',
      spotBuy: 'Comprar Set 4 Piezas — $65.00',
      spotDetails: 'Ver Detalles',
      spotNote: 'Pago cifrado mediante Square. Selecciona tu color en el checkout.',
      colKicker: 'Colección Seleccionada',
      colTitle: 'Explora la Colección',
      colSub: 'Descubre las ocho piezas destacadas con fotos limpias, detalles claros y pago directo en Square.',
      fAll: 'Todo (8)',
      fSets: 'Sets 4 Piezas (5)',
      fBags: 'Bolsos (2)',
      fClutches: 'Clutches (1)',
      sortLabel: 'Ordenar:',
      sortFeatured: 'Destacados',
      sortLow: 'Precio: Menor a Mayor',
      sortHigh: 'Precio: Mayor a Menor',
      buyNow: 'Comprar',
      detailsBtn: 'Detalles',
      quickHint: 'Vista Rápida',
      perPieceSuffix: '/ pieza',
      occKicker: 'Guía de Estilo',
      occTitle: 'Encuentra tu bolso ideal',
      occ1K: 'Trabajo y Viajes',
      occ1T: 'Sets Tote 4 Piezas',
      occ1L: 'Desde $65 →',
      occ2K: 'Diario Sofisticado',
      occ2T: 'Bolsos Estructurados',
      occ2L: 'Desde $69 →',
      occ3K: 'Noches y Bodas',
      occ3T: 'Clutch Concha Perla',
      occ3L: '$98.00 →',
      aboutKicker: 'Nuestra Historia',
      aboutTitle: 'Sobre ArrowMax',
      aboutP1: 'ArrowMax LLC es un negocio familiar ubicado en Miami, Florida. Seleccionamos cada bolso, cartera y accesorio con cuidado — piezas elegantes para el día a día y eventos especiales a precios honestos.',
      aboutP2: 'Cada botón de “Comprar” te lleva directamente al checkout seguro de Square, donde puedes completar tu pedido con total tranquilidad.',
      stat1V: '8',
      stat1L: 'Piezas destacadas',
      stat2V: '$16.25',
      stat2L: 'Por pieza en el set',
      stat3V: 'EE. UU.',
      stat3L: 'Envíos a todo el país',
      aboutCta: 'Abrir Tienda Square',
      faqKicker: 'Información Útil',
      faqTitle: 'Preguntas Frecuentes',
      fq1Q: '¿Cómo puedo pagar y es seguro?',
      fq1A: 'Todas las compras se procesan mediante Square con cifrado seguro. Haz clic en “Comprar” para pagar con tu tarjeta de crédito o débito.',
      fq2Q: '¿Hacen envíos fuera de Miami?',
      fq2A: '¡Sí! Enviamos a todo Estados Unidos desde Miami, FL. Podrás ver las opciones de envío en Square antes de confirmar tu compra.',
      fq3Q: '¿Qué incluye el Set Tote 4 Piezas de $65?',
      fq3A: 'Incluye cuatro piezas coordinadas efecto cocodrilo: bolso tote principal, bandolera, necessaire con cierre y tarjetero — solo $16.25 cada una.',
      fq4Q: '¿Cómo elijo el color de mi Set Tote?',
      fq4A: 'Compara Negro, Marrón, Azul Marino, Rosa y Rojo en la vista previa interactiva arriba y selecciona tu color preferido al pagar en Square.',
      fq5Q: '¿Dónde veo todo el catálogo de ArrowMax?',
      fq5A: 'Visita arrowmax-llc.square.site en cualquier momento para ver novedades, disponibilidad y páginas individuales.',
      closeKicker: 'ArrowMax LLC · Miami, FL',
      closeTitle: '¿Lista para elevar tu estilo diario?',
      closeSub: 'Explora nuestras piezas destacadas aquí o entra directo a la tienda Square para comprar con seguridad.',
      closeCta1: 'Ver la Colección',
      closeCta2: 'Abrir Tienda Square',
      footerDesc: 'Boutique familiar en Miami, FL con bolsos, sets tote de 4 piezas, carteras y accesorios a precios honestos.',
      footerCopy: '© 2026 ArrowMax LLC · Miami, FL. Todos los derechos reservados.',
      modalBuy: 'Comprar en Square',
      modalWa: 'Compartir por WhatsApp',
      modalCopy: 'Copiar Enlace',
      copiedMsg: '¡Enlace copiado!',
      stickyMeta: 'Set Tote 4 Piezas',
      stickyBtn: 'Comprar'
    },
    pt: {
      pageTitle: 'ArrowMax — Bolsas, Carteiras e Acessórios | Miami, FL',
      announce1: 'Envio para todo os EUA saindo de <strong>Miami, FL</strong>',
      announce2: '<strong>Kit Tote 4 Peças $65</strong> ($16.25 por peça)',
      announce3: 'Checkout seguro com <strong>Square</strong>',
      brandSub: 'Miami · Boutique',
      navCollection: 'Coleção',
      navSet: 'Kit 4 Peças',
      navAbout: 'Sobre',
      navFaq: 'Dúvidas',
      navShop: 'Loja Completa',
      heroEyebrow: 'Miami, Flórida · Acessórios Femininos',
      heroTitle: 'Elegância sem esforço para cada dia e ocasião',
      heroLead: 'Kits tote de 4 peças, bolsas estruturadas e clutches peroladas escolhidos pela nossa boutique familiar em Miami — preços honestos e checkout seguro pela Square.',
      heroCtaPrimary: 'Ver a Coleção',
      heroCtaSecondary: 'Ver Kit 4 Peças',
      heroTrust1: 'Checkout Seguro Square',
      heroTrust2: 'Envio para Todo os EUA',
      heroTrust3: 'Negócio Familiar em Miami',
      floatLabel: 'Melhor Custo-Benefício',
      floatTitle: 'Kit Tote 4 Peças',
      floatPrice: '<strong>$65.00</strong> · 5 cores',
      p1Title: '4 Peças por $65',
      p1Desc: 'Tote, tiracolo, necessaire e porta-cartões — só $16.25 cada.',
      p2Title: 'Checkout Seguro Square',
      p2Desc: 'Pagamento criptografado nos principais cartões.',
      p3Title: 'Curadoria em Miami',
      p3Desc: 'Cada bolsa escolhida com carinho pela ArrowMax LLC.',
      p4Title: 'Envio para Todo os EUA',
      p4Desc: 'Compre online quando quiser direto na loja Square.',
      spotBadge: '5 Cores Disponíveis',
      spotKicker: 'Oferta Destaque',
      spotTitle: 'Kit Tote 4 Peças Textura Croco',
      spotUnit: 'Apenas $16.25 por peça',
      spotDesc: 'Um conjunto completo e coordenado para trabalho, viagens ou presente. Escolha a cor ideal para o seu estilo e leve quatro peças sofisticadas em um único checkout.',
      colorLabel: 'Visualizando cor:',
      includedTitle: 'O que vem no seu kit de $65',
      inc1: 'Bolsa Tote Estruturada',
      inc2: 'Bolsa Tiracolo Combinando',
      inc3: 'Necessaire com Zíper',
      inc4: 'Porta-Cartões Compacto',
      spotBuy: 'Comprar Kit 4 Peças — $65.00',
      spotDetails: 'Ver Detalhes',
      spotNote: 'Pagamento criptografado pela Square. Selecione a cor escolhida no checkout.',
      colKicker: 'Curadoria Especial',
      colTitle: 'Explore a Coleção',
      colSub: 'Veja todas as oito peças em destaque com fotos limpas, detalhes completos e checkout rápido na Square.',
      fAll: 'Todas (8)',
      fSets: 'Kits 4 Peças (5)',
      fBags: 'Bolsas (2)',
      fClutches: 'Clutches (1)',
      sortLabel: 'Ordenar:',
      sortFeatured: 'Destaques',
      sortLow: 'Preço: Menor para Maior',
      sortHigh: 'Preço: Maior para Menor',
      buyNow: 'Comprar',
      detailsBtn: 'Detalhes',
      quickHint: 'Ver Rápido',
      perPieceSuffix: '/ peça',
      occKicker: 'Guia de Estilo',
      occTitle: 'Encontre a sua próxima bolsa favorita',
      occ1K: 'Trabalho & Viagem',
      occ1T: 'Kits Tote 4 Peças',
      occ1L: 'A partir de $65 →',
      occ2K: 'Dia a Dia Sofisticado',
      occ2T: 'Bolsas Estruturadas',
      occ2L: 'A partir de $69 →',
      occ3K: 'Festas & Casamentos',
      occ3T: 'Clutch Concha Perolada',
      occ3L: '$98.00 →',
      aboutKicker: 'Nossa História',
      aboutTitle: 'Sobre a ArrowMax',
      aboutP1: 'A ArrowMax LLC é um negócio familiar localizado em Miami, Flórida. Selecionamos cada bolsa, carteira e acessório com cuidado — peças elegantes para o dia a dia e ocasiões especiais a preços honestos.',
      aboutP2: 'Cada botão “Comprar” leva você direto ao nosso checkout seguro na Square, onde você finaliza seu pedido com total tranquilidade.',
      stat1V: '8',
      stat1L: 'Peças em destaque',
      stat2V: '$16.25',
      stat2L: 'Por peça no kit',
      stat3V: 'EUA',
      stat3L: 'Envio nacional',
      aboutCta: 'Abrir Loja Square',
      faqKicker: 'Tire suas Dúvidas',
      faqTitle: 'Perguntas Frequentes',
      fq1Q: 'Como pago e o checkout é seguro?',
      fq1A: 'Todas as compras são processadas com segurança pela Square. Clique em “Comprar” para ir direto ao checkout criptografado com cartões de crédito ou débito.',
      fq2Q: 'Vocês entregam fora de Miami?',
      fq2A: 'Sim! Enviamos para todos os Estados Unidos saindo de Miami, FL. As opções de frete aparecem na Square antes da confirmação.',
      fq3Q: 'O que vem no Kit Tote 4 Peças de $65?',
      fq3A: 'São quatro peças combinando em textura croco: bolsa tote principal, bolsa tiracolo, necessaire com zíper e porta-cartões — apenas $16.25 por peça.',
      fq4Q: 'Como escolho a cor do meu Kit Tote?',
      fq4A: 'Use a prévia interativa acima para comparar Preto, Marrom, Azul Marinho, Rosa e Vermelho. Ao clicar em “Comprar”, basta selecionar sua cor no checkout da Square.',
      fq5Q: 'Onde vejo o catálogo completo da ArrowMax?',
      fq5A: 'Acesse arrowmax-llc.square.site a qualquer momento para conferir novidades, disponibilidade e páginas de cada produto.',
      closeKicker: 'ArrowMax LLC · Miami, FL',
      closeTitle: 'Pronta para elevar o seu estilo todos os dias?',
      closeSub: 'Escolha suas peças favoritas aqui ou visite nossa loja completa na Square para finalizar com segurança.',
      closeCta1: 'Ver a Coleção',
      closeCta2: 'Abrir Loja Square',
      footerDesc: 'Boutique familiar em Miami, FL com bolsas femininas, kits tote de 4 peças, carteiras e acessórios a preços honestos.',
      footerCopy: '© 2026 ArrowMax LLC · Miami, FL. Todos os direitos reservados.',
      modalBuy: 'Comprar na Square',
      modalWa: 'Compartilhar no WhatsApp',
      modalCopy: 'Copiar Link',
      copiedMsg: 'Link copiado!',
      stickyMeta: 'Kit Tote 4 Peças',
      stickyBtn: 'Comprar'
    }
  };

  const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

  let currentLang = detectInitialLang();
  let currentFilter = 'all';
  let currentSort = 'featured';
  let currentSpotlightId = 'tote-black';
  let activeModalProduct = null;

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem('arrowmax_lang');
      if (saved && UI[saved]) return saved;
    } catch (_) {}
    const nav = (navigator.language || 'en').toLowerCase();
    if (nav.startsWith('pt')) return 'pt';
    if (nav.startsWith('es')) return 'es';
    return 'en';
  }

  function formatPrice(val) {
    return '$' + val.toFixed(2);
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /* Apply UI translations */
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = UI[lang];
    document.title = dict.pageTitle;
    try {
      localStorage.setItem('arrowmax_lang', lang);
    } catch (_) {}

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    renderSpotlightControls();
    renderProducts();
    if (activeModalProduct) {
      populateModal(activeModalProduct);
    }
  }

  /* Flagship 4-Piece Spotlight */
  function renderSpotlightControls() {
    const sets = PRODUCTS.filter((p) => p.isToteSet);
    const active = sets.find((p) => p.id === currentSpotlightId) || sets[0];
    const loc = active.i18n[currentLang];

    const mainImg = document.getElementById('spotlight-main-img');
    const colorName = document.getElementById('spotlight-color-name');
    const floatThumb = document.getElementById('hero-float-thumb');
    if (mainImg) {
      mainImg.src = active.image;
      mainImg.alt = loc.title;
    }
    if (colorName) {
      colorName.textContent = loc.color;
    }
    if (floatThumb && active.id === 'tote-pink') {
      floatThumb.src = active.image;
    }

    const swatchRow = document.getElementById('spotlight-swatches');
    if (swatchRow) {
      swatchRow.innerHTML = sets.map((p) => {
        const isActive = p.id === active.id;
        return `<button type="button" class="swatch-dot ${isActive ? 'active' : ''}" data-spot-id="${p.id}" style="background:${p.swatchHex}" aria-label="${p.i18n[currentLang].color}" title="${p.i18n[currentLang].color}"></button>`;
      }).join('');
    }

    const thumbRow = document.getElementById('spotlight-thumbs');
    if (thumbRow) {
      thumbRow.innerHTML = sets.map((p) => {
        const isActive = p.id === active.id;
        return `<button type="button" class="swatch-thumb ${isActive ? 'active' : ''}" data-spot-id="${p.id}" aria-label="${p.i18n[currentLang].color}"><img src="${p.image}" alt="${p.i18n[currentLang].title}"></button>`;
      }).join('');
    }

    document.querySelectorAll('[data-spot-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-spot-id');
        if (id && id !== currentSpotlightId) {
          currentSpotlightId = id;
          if (mainImg) mainImg.style.opacity = '0.55';
          setTimeout(() => {
            renderSpotlightControls();
            if (mainImg) mainImg.style.opacity = '1';
          }, 110);
          trackEvent('select_swatch', { item_id: id });
        }
      });
    });
  }

  /* Product Grid Rendering */
  function getFilteredSortedProducts() {
    let list = PRODUCTS.filter((p) => currentFilter === 'all' || p.category === currentFilter);
    if (currentSort === 'low') {
      list = list.slice().sort((a, b) => a.price - b.price || a.featuredOrder - b.featuredOrder);
    } else if (currentSort === 'high') {
      list = list.slice().sort((a, b) => b.price - a.price || a.featuredOrder - b.featuredOrder);
    } else {
      list = list.slice().sort((a, b) => a.featuredOrder - b.featuredOrder);
    }
    return list;
  }

  function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    const dict = UI[currentLang];
    const items = getFilteredSortedProducts();

    grid.innerHTML = items.map((p) => {
      const loc = p.i18n[currentLang];
      const tagClass = p.badgeType === 'accent' ? 'card-tag tag-accent' : 'card-tag';
      const unitHtml = p.unitPrice
        ? `<span class="card-per-piece">${p.unitPrice} ${dict.perPieceSuffix}</span>`
        : '';

      return `
        <article class="product-card" data-product-id="${p.id}">
          <button type="button" class="card-media" data-quick-view="${p.id}" aria-label="${loc.title}">
            <img src="${p.image}" alt="${loc.title}" width="760" height="760">
            <span class="${tagClass}">${loc.badge}</span>
            <span class="card-quick-hint">${dict.quickHint}</span>
          </button>
          <div class="card-body">
            <span class="card-category">${loc.catLabel}</span>
            <h3 class="card-title">${loc.title}</h3>
            <p class="card-desc">${loc.desc}</p>
            <div class="card-meta-row">
              <span class="card-price">${formatPrice(p.price)}</span>
              ${unitHtml}
            </div>
            <div class="card-actions">
              <a class="btn btn-primary btn-sm" id="buy-${p.id}" href="${p.buyUrl}" target="_blank" rel="noopener noreferrer" data-buy-item="${p.id}">${dict.buyNow}</a>
              <button type="button" class="card-details-btn" id="details-${p.id}" data-quick-view="${p.id}">${dict.detailsBtn}</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-quick-view]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-quick-view');
        const product = PRODUCTS.find((p) => p.id === id);
        if (product) openModal(product);
      });
    });

    grid.querySelectorAll('[data-buy-item]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-buy-item');
        const product = PRODUCTS.find((p) => p.id === id);
        if (product) {
          trackEvent('begin_checkout', { item_id: product.id, value: product.price, currency: 'USD' });
        }
      });
    });
  }

  /* Quick-View Modal */
  function populateModal(product) {
    const dict = UI[currentLang];
    const loc = product.i18n[currentLang];

    document.getElementById('modal-img').src = product.image;
    document.getElementById('modal-img').alt = loc.title;
    document.getElementById('modal-kicker').textContent = loc.catLabel;
    document.getElementById('modal-title').textContent = loc.title;
    document.getElementById('modal-price').textContent = formatPrice(product.price);
    document.getElementById('modal-desc').textContent = loc.desc;
    document.getElementById('modal-note').textContent = loc.note;
    document.getElementById('modal-buy-btn').href = product.buyUrl;
    document.getElementById('modal-buy-btn').textContent = `${dict.modalBuy} — ${formatPrice(product.price)}`;

    const pts = document.getElementById('modal-points');
    pts.innerHTML = loc.points.map((pt) => `<li>${CHECK_SVG}<span>${pt}</span></li>`).join('');

    const shareText = `${loc.title} (${formatPrice(product.price)}) — ArrowMax Miami: ${product.buyUrl}`;
    const waBtn = document.getElementById('modal-wa-btn');
    waBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    waBtn.textContent = dict.modalWa;

    document.getElementById('modal-copy-btn').textContent = dict.modalCopy;
  }

  function openModal(product) {
    activeModalProduct = product;
    populateModal(product);
    const backdrop = document.getElementById('product-modal');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('modal-close-btn').focus();
    trackEvent('view_item', { item_id: product.id, value: product.price, currency: 'USD' });
  }

  function closeModal() {
    const backdrop = document.getElementById('product-modal');
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeModalProduct = null;
  }

  /* Filter Helper */
  function setFilter(filterKey, shouldScroll) {
    currentFilter = filterKey;
    document.querySelectorAll('.filter-pill').forEach((btn) => {
      const active = btn.getAttribute('data-filter') === filterKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderProducts();
    if (shouldScroll) {
      const sec = document.getElementById('collection');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    trackEvent('filter_collection', { category: filterKey });
  }

  /* Event Bindings */
  function init() {
    // Language switcher
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (lang && UI[lang]) applyLanguage(lang);
      });
    });

    // Mobile drawer
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
      });
      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Filter pills
    document.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        setFilter(btn.getAttribute('data-filter'), false);
      });
    });

    // Occasion cards filter + scroll
    document.querySelectorAll('[data-occasion-filter]').forEach((card) => {
      card.addEventListener('click', () => {
        setFilter(card.getAttribute('data-occasion-filter'), true);
      });
    });

    // Sort select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        currentSort = sortSelect.value;
        renderProducts();
      });
    }

    // Spotlight details button
    const spotDetails = document.getElementById('spotlight-details-btn');
    if (spotDetails) {
      spotDetails.addEventListener('click', () => {
        const product = PRODUCTS.find((p) => p.id === currentSpotlightId) || PRODUCTS[0];
        openModal(product);
      });
    }

    const spotBuy = document.getElementById('spotlight-buy-btn');
    if (spotBuy) {
      spotBuy.addEventListener('click', () => {
        trackEvent('begin_checkout', { item_id: currentSpotlightId, value: 65.0, currency: 'USD' });
      });
    }

    // Modal controls
    const modal = document.getElementById('product-modal');
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeModalProduct) closeModal();
    });

    document.getElementById('modal-copy-btn').addEventListener('click', async () => {
      const url = activeModalProduct ? activeModalProduct.buyUrl : SITE_URL;
      try {
        await navigator.clipboard.writeText(url);
        showToast(UI[currentLang].copiedMsg);
      } catch (_) {
        showToast(url);
      }
    });

    document.getElementById('modal-buy-btn').addEventListener('click', () => {
      if (activeModalProduct) {
        trackEvent('begin_checkout', { item_id: activeModalProduct.id, value: activeModalProduct.price, currency: 'USD' });
      }
    });

    // Sticky mobile bar visibility on scroll
    const stickyBar = document.getElementById('mobile-sticky-bar');
    const heroEl = document.getElementById('top');
    if (stickyBar && heroEl && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          stickyBar.classList.toggle('visible', !entry.isIntersecting);
        });
      }, { threshold: 0.15 });
      observer.observe(heroEl);
    }

    // Initial render
    applyLanguage(currentLang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
