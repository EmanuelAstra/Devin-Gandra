export type Product = {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  badge?: string;
  specs: Record<string, string>;
};

export type Category = {
  slug: string;
  name: string;
  icon: string;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "calhas-e-rufos",
    name: "Calhas e Rufos",
    icon: "🏠",
    description: "Sistemas completos de drenagem pluvial para telhados",
  },
  {
    slug: "tubos-e-conexoes",
    name: "Tubos e Conexões",
    icon: "🔧",
    description: "Tubulações PVC para água, esgoto e ventilação",
  },
  {
    slug: "caixas-dagua",
    name: "Caixas d'Água",
    icon: "💧",
    description: "Reservatórios de água em polietileno e fibra",
  },
  {
    slug: "acessorios-sanitarios",
    name: "Acessórios Sanitários",
    icon: "🚿",
    description: "Sifões, válvulas, flexíveis e componentes hidráulicos",
  },
  {
    slug: "ralos-e-grelhas",
    name: "Ralos e Grelhas",
    icon: "🔩",
    description: "Ralos secos, sifonados e grelhas para pisos e áreas externas",
  },
  {
    slug: "torneiras-e-registros",
    name: "Torneiras e Registros",
    icon: "🚰",
    description: "Torneiras de jardim, bóias e registros de pressão/gaveta",
  },
];

export const products: Product[] = [
  {
    slug: "calha-aquapluv-style-3m",
    name: "Calha Aquapluv Style 3m",
    description: "Calha de PVC rígido 3 metros, encaixe perfeito e alta resistência UV.",
    longDescription:
      "A Calha Aquapluv Style Astra de 3 metros é fabricada em PVC rígido de alta performance, com proteção UV e design moderno. Possui sistema de encaixe rápido que dispensa cola em diversos pontos, facilitando a instalação. Ideal para residências e pequenas construções, garantindo escoamento eficiente da água da chuva com durabilidade comprovada. Acompanha vedação em borracha de EPDM para máxima estanqueidade.",
    price: 89.9,
    originalPrice: 109.9,
    image: "/products/calha-aquapluv.jpg",
    category: "calhas-e-rufos",
    badge: "Mais Vendido",
    specs: {
      Material: "PVC Rígido",
      Comprimento: "3 metros",
      Largura: "132mm",
      Cor: "Branco",
      "Proteção UV": "Sim",
      Garantia: "5 anos",
    },
  },
  {
    slug: "condutor-aquapluv-style-75mm",
    name: "Condutor Aquapluv Style 75mm",
    description: "Condutor vertical 75mm para sistemas de drenagem pluvial.",
    longDescription:
      "Condutor vertical Aquapluv Style de 75mm, ideal para conexão entre a calha e o sistema de drenagem do solo. Fabricado em PVC rígido com proteção UV, mantém a cor e resistência ao longo dos anos. Compatível com toda a linha Aquapluv Style.",
    price: 42.5,
    image: "/products/condutor-75mm.jpg",
    category: "calhas-e-rufos",
    specs: {
      Material: "PVC Rígido",
      Comprimento: "3 metros",
      Diâmetro: "75mm",
      Cor: "Branco",
      "Proteção UV": "Sim",
      Garantia: "5 anos",
    },
  },
  {
    slug: "bocal-aquapluv-100mm",
    name: "Bocal Aquapluv 100mm",
    description: "Bocal de saída 100mm para maior vazão em telhados grandes.",
    longDescription:
      "Bocal Aquapluv de 100mm projetado para telhados com maior área de contribuição. Conecta a calha ao condutor vertical, proporcionando vazão superior. Encaixe preciso e vedação perfeita com borracha EPDM inclusa.",
    price: 28.9,
    image: "/products/bocal-100mm.jpg",
    category: "calhas-e-rufos",
    specs: {
      Material: "PVC Rígido",
      Diâmetro: "100mm",
      Cor: "Branco",
      Vedação: "EPDM inclusa",
      Garantia: "5 anos",
    },
  },
  {
    slug: "tubo-esgoto-100mm-3m",
    name: "Tubo Esgoto PVC 100mm 3m",
    description: "Tubo PVC esgoto série normal 100mm x 3m, parede sólida.",
    longDescription:
      "Tubo de PVC para esgoto série normal com diâmetro de 100mm e 3 metros de comprimento. Atende às normas NBR 5688 e é indicado para instalações prediais de esgoto sanitário e ventilação. Ponta e bolsa para fácil conexão com adesivo plástico.",
    price: 34.9,
    originalPrice: 42.0,
    image: "/products/tubo-esgoto-100.jpg",
    category: "tubos-e-conexoes",
    badge: "Promoção",
    specs: {
      Material: "PVC Rígido",
      Diâmetro: "100mm",
      Comprimento: "3 metros",
      Norma: "NBR 5688",
      Série: "Normal",
      Cor: "Branco",
    },
  },
  {
    slug: "joelho-90-esgoto-50mm",
    name: "Joelho 90° Esgoto 50mm",
    description: "Joelho 90° PVC esgoto 50mm, conexão ponta e bolsa.",
    longDescription:
      "Joelho 90 graus em PVC para esgoto sanitário com diâmetro de 50mm. Permite mudança de direção em tubulações de esgoto e ventilação. Fabricado conforme NBR 5688 com encaixe ponta e bolsa para colagem.",
    price: 4.5,
    image: "/products/joelho-90-50mm.jpg",
    category: "tubos-e-conexoes",
    specs: {
      Material: "PVC Rígido",
      Diâmetro: "50mm",
      Ângulo: "90°",
      Norma: "NBR 5688",
      Tipo: "Ponta e Bolsa",
      Cor: "Branco",
    },
  },
  {
    slug: "te-esgoto-100x50mm",
    name: "Tê Esgoto 100x50mm",
    description: "Tê de redução PVC esgoto 100x50mm para derivações.",
    longDescription:
      "Tê de redução em PVC para esgoto sanitário, permitindo derivação de 100mm para 50mm. Ideal para ramificações em instalações prediais. Conforme norma NBR 5688.",
    price: 12.9,
    image: "/products/te-esgoto-100x50.jpg",
    category: "tubos-e-conexoes",
    specs: {
      Material: "PVC Rígido",
      "Diâmetro entrada": "100mm",
      "Diâmetro saída": "50mm",
      Norma: "NBR 5688",
      Cor: "Branco",
    },
  },
  {
    slug: "caixa-dagua-500l",
    name: "Caixa d'Água 500 Litros",
    description: "Caixa d'água polietileno 500L com tampa, atóxica e leve.",
    longDescription:
      "Caixa d'água Astra de 500 litros em polietileno de alta densidade (PEAD). Atóxica, resistente a raios UV e com tampa de rosca que impede a entrada de insetos e sujeira. Leve e fácil de instalar, com guias para nível d'água. Ideal para residências e pequenos comércios.",
    price: 289.9,
    originalPrice: 349.9,
    image: "/products/caixa-dagua-500.jpg",
    category: "caixas-dagua",
    badge: "Oferta",
    specs: {
      Material: "Polietileno (PEAD)",
      Capacidade: "500 litros",
      Tampa: "Rosca",
      "Proteção UV": "Sim",
      Atóxica: "Sim",
      Garantia: "3 anos",
    },
  },
  {
    slug: "caixa-dagua-1000l",
    name: "Caixa d'Água 1000 Litros",
    description: "Caixa d'água polietileno 1000L, ideal para residências.",
    longDescription:
      "Caixa d'água Astra de 1000 litros em polietileno de alta densidade. Ampla capacidade para residências de médio porte. Tampa rosqueável, atóxica e com proteção UV garantida. Fácil instalação e manutenção.",
    price: 449.9,
    image: "/products/caixa-dagua-1000.jpg",
    category: "caixas-dagua",
    specs: {
      Material: "Polietileno (PEAD)",
      Capacidade: "1000 litros",
      Tampa: "Rosca",
      "Proteção UV": "Sim",
      Atóxica: "Sim",
      Garantia: "3 anos",
    },
  },
  {
    slug: "sifao-sanfonado-universal",
    name: "Sifão Sanfonado Universal",
    description: "Sifão sanfonado flexível com copo, saída universal 38/40mm.",
    longDescription:
      "Sifão sanfonado Astra com copo e saída universal compatível com tubulações de 38mm e 40mm. Tubo flexível em polipropileno que facilita a instalação mesmo em espaços apertados. Copo removível para limpeza rápida. Ideal para lavatórios, tanques e pias de cozinha.",
    price: 18.9,
    image: "/products/sifao-sanfonado.jpg",
    category: "acessorios-sanitarios",
    specs: {
      Material: "Polipropileno",
      Saída: "38/40mm",
      Tipo: "Sanfonado com copo",
      Cor: "Branco",
    },
  },
  {
    slug: "flexivel-inox-40cm",
    name: "Flexível Inox 40cm",
    description: "Flexível em aço inox trançado 40cm para água quente e fria.",
    longDescription:
      "Engate flexível em aço inoxidável trançado com 40cm de comprimento. Conexões de 1/2\" em ambas as pontas com vedação em EPDM. Suporta água quente e fria, com pressão de trabalho até 4 bar. Ideal para ligação de torneiras, misturadores e aquecedores.",
    price: 22.5,
    image: "/products/flexivel-inox.jpg",
    category: "acessorios-sanitarios",
    specs: {
      Material: "Aço Inox trançado",
      Comprimento: "40cm",
      Conexão: "1/2\" x 1/2\"",
      "Pressão máx.": "4 bar",
      Aplicação: "Água quente e fria",
    },
  },
  {
    slug: "ralo-linear-70cm",
    name: "Ralo Linear Inox 70cm",
    description: "Ralo linear em aço inox 70cm para box e áreas molhadas.",
    longDescription:
      "Ralo linear Astra em aço inoxidável com 70cm de comprimento, ideal para boxes de banheiro e áreas molhadas. Design moderno e elegante que complementa acabamentos contemporâneos. Alta capacidade de escoamento e fácil limpeza com grelha removível.",
    price: 159.9,
    originalPrice: 189.9,
    image: "/products/ralo-linear.jpg",
    category: "ralos-e-grelhas",
    badge: "Lançamento",
    specs: {
      Material: "Aço Inoxidável",
      Comprimento: "70cm",
      Saída: "40mm",
      Acabamento: "Escovado",
      "Grelha removível": "Sim",
    },
  },
  {
    slug: "ralo-sifonado-100mm",
    name: "Ralo Sifonado 100mm",
    description: "Ralo sifonado PVC 100mm com grelha redonda e proteção anti-odor.",
    longDescription:
      "Ralo sifonado Astra com diâmetro de 100mm e grelha redonda em ABS cromado. Sistema de selo hídrico que impede o retorno de odores e gases do esgoto. Indicado para áreas de serviço, varandas e garagens.",
    price: 24.9,
    image: "/products/ralo-sifonado.jpg",
    category: "ralos-e-grelhas",
    specs: {
      Material: "PVC + ABS cromado",
      Diâmetro: "100mm",
      Tipo: "Sifonado",
      "Anti-odor": "Sim",
      Cor: "Cromado",
    },
  },
  {
    slug: "torneira-jardim-3-4",
    name: "Torneira Jardim 3/4\"",
    description: "Torneira de jardim 3/4\" em PVC com registro integrado.",
    longDescription:
      "Torneira de jardim Astra em PVC com bitola de 3/4\". Registro integrado de fácil manuseio, ideal para áreas externas, jardins e tanques. Resistente a intempéries e corrosão. Instalação simples com rosca BSP padrão.",
    price: 14.9,
    image: "/products/torneira-jardim.jpg",
    category: "torneiras-e-registros",
    specs: {
      Material: "PVC",
      Bitola: "3/4\"",
      Tipo: "Jardim com registro",
      Rosca: "BSP",
      Cor: "Azul",
    },
  },
  {
    slug: "boia-caixa-dagua-3-4",
    name: "Bóia para Caixa d'Água 3/4\"",
    description: "Bóia de nível 3/4\" para controle automático do nível da caixa d'água.",
    longDescription:
      "Bóia de nível Astra com bitola 3/4\", ideal para controle automático do nível de água em caixas d'água e reservatórios. Braço regulável em latão cromado e flutuador em polipropileno resistente. Vedação em borracha natural para máxima durabilidade.",
    price: 32.9,
    image: "/products/boia-caixa.jpg",
    category: "torneiras-e-registros",
    specs: {
      Material: "Latão cromado + PP",
      Bitola: "3/4\"",
      Tipo: "Bóia de nível",
      Braço: "Regulável",
      Vedação: "Borracha natural",
    },
  },
  {
    slug: "suporte-fixador-calha",
    name: "Suporte Fixador para Calha",
    description: "Suporte fixador metálico para calha Aquapluv, a cada 60cm.",
    longDescription:
      "Suporte fixador Astra em aço galvanizado para fixação de calhas Aquapluv. Deve ser instalado a cada 60cm de calha para garantir sustentação adequada. Parafusos de fixação inclusos. Resistente à corrosão e intempéries.",
    price: 6.9,
    image: "/products/suporte-fixador.jpg",
    category: "calhas-e-rufos",
    specs: {
      Material: "Aço galvanizado",
      Espaçamento: "A cada 60cm",
      "Parafusos inclusos": "Sim",
      Compatibilidade: "Linha Aquapluv",
    },
  },
  {
    slug: "abracadeira-condutor-75mm",
    name: "Abraçadeira para Condutor 75mm",
    description: "Abraçadeira de fixação para condutor vertical Aquapluv 75mm.",
    longDescription:
      "Abraçadeira Astra em aço galvanizado para fixação de condutores verticais de 75mm. Instalação a cada 1,5 metro de condutor. Parafuso e bucha inclusos para fixação direta na parede.",
    price: 8.5,
    image: "/products/abracadeira-75.jpg",
    category: "calhas-e-rufos",
    specs: {
      Material: "Aço galvanizado",
      Diâmetro: "75mm",
      Espaçamento: "A cada 1,5m",
      "Fixação inclusa": "Sim",
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.badge);
}

export function formatPrice(price: number): string {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
