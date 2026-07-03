import { Diferencial, Categoria, TimelineEvent, Stat, Testimonial, GalleryItem, FAQItem } from "./types";
import showroomImg from "./assets/images/selo_store_showroom_1783030416572.jpg";

export const DIFFERENTIALS: Diferencial[] = [
  {
    id: "prod-import",
    title: "Produtos Importados",
    description: "Curadoria rigorosa de itens importados exclusivos, unindo utilidade, design moderno e qualidade superior.",
    iconName: "Globe"
  },
  {
    id: "custo-beneficio",
    title: "Melhor Custo Benefício",
    description: "Importação direta que elimina intermediários, garantindo preços extremamente competitivos no atacado e varejo.",
    iconName: "TrendingUp"
  },
  {
    id: "entrega-rapida",
    title: "Entrega Rápida",
    description: "Logística ágil e estoque local a pronta entrega para Rolândia e toda a região norte do Paraná.",
    iconName: "Truck"
  },
  {
    id: "atendimento-espec",
    title: "Atendimento Especializado",
    description: "Equipe focada em oferecer suporte humanizado, rápido e focado em solucionar as suas necessidades específicas.",
    iconName: "ShieldCheck"
  },
  {
    id: "qualidade-garant",
    title: "Qualidade Garantida",
    description: "Todos os nossos lotes passam por controle de qualidade antes de chegarem ao mostruário e às suas mãos.",
    iconName: "Award"
  },
  {
    id: "compra-segura",
    title: "Compra Segura",
    description: "Empresa física consolidada, com processos transparentes, emissão de nota fiscal e total segurança jurídica.",
    iconName: "Lock"
  }
];

export const CATEGORIES: Categoria[] = [
  {
    id: "utilidades-dom",
    title: "Utilidades Domésticas",
    description: "Praticidade e elegância para o seu dia a dia na cozinha e lavanderia.",
    imageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80",
    iconName: "Utensils"
  },
  {
    id: "presentes",
    title: "Presentes",
    description: "Opções marcantes e criativas para surpreender quem você ama em qualquer ocasião.",
    imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80",
    iconName: "Gift"
  },
  {
    id: "eletronicos",
    title: "Eletrônicos",
    description: "Acessórios tecnológicos, fones, carregadores e gadgets com alta performance.",
    imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80",
    iconName: "Smartphone"
  },
  {
    id: "acessorios",
    title: "Acessórios",
    description: "Itens de uso pessoal, bolsas, carteiras, óculos e relógios selecionados.",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    iconName: "Watch"
  },
  {
    id: "decoracao",
    title: "Decoração",
    description: "Objetos de design, vasos, quadros e detalhes que transformam qualquer ambiente.",
    imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80",
    iconName: "Sparkles"
  },
  {
    id: "ferramentas",
    title: "Ferramentas",
    description: "Acessórios e ferramentas práticas para reparos, hobbies e manutenção doméstica.",
    imageUrl: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=600&q=80",
    iconName: "Wrench"
  },
  {
    id: "brinquedos",
    title: "Brinquedos",
    description: "Diversão segura com jogos, brinquedos educativos e entretenimento infantil.",
    imageUrl: "https://images.unsplash.com/photo-1537655780520-1e392edd816a?auto=format&fit=crop&w=600&q=80",
    iconName: "Gamepad2"
  },
  {
    id: "produtos-casa",
    title: "Produtos para Casa",
    description: "Organizadores, têxteis e soluções inteligentes de arrumação e conforto.",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
    iconName: "Home"
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "step1",
    badge: "Diferencial 01",
    title: "Excelente Atendimento",
    description: "Valorizamos o relacionamento de longo prazo. Desde o primeiro contato, você recebe suporte sob medida para escolher os melhores produtos, seja para sua casa ou para o seu comércio."
  },
  {
    id: "step2",
    badge: "Diferencial 02",
    title: "Produtos Diferenciados",
    description: "Nosso catálogo é constantemente atualizado com tendências internacionais. Viajamos e negociamos diretamente para trazer novidades exclusivas que você não encontra facilmente no mercado comum."
  },
  {
    id: "step3",
    badge: "Diferencial 03",
    title: "Preço Competitivo",
    description: "Dominamos toda a cadeia de importação. Isso nos permite enxugar custos operacionais adicionais e repassar a economia diretamente para o cliente, oferecendo preços imbatíveis tanto no atacado quanto no varejo."
  },
  {
    id: "step4",
    badge: "Diferencial 04",
    title: "Empresa Consolidada",
    description: "Com sede física em Rolândia - Paraná, somos referência em seriedade e solidez. Nossos clientes sabem onde nos encontrar, garantindo máxima segurança pós-venda."
  },
  {
    id: "step5",
    badge: "Diferencial 05",
    title: "Compra Totalmente Segura",
    description: "Garantia de procedência em cada item. Transações transparentes, métodos de pagamento flexíveis e suporte total em trocas ou devoluções legítimas."
  }
];

export const STATS: Stat[] = [
  { id: "stat-products", value: 1000, suffix: "+", label: "Produtos em Catálogo" },
  { id: "stat-clients", value: 500, suffix: "+", label: "Clientes Atendidos" },
  { id: "stat-rating", value: 5, suffix: "★", label: "Avaliação no Google" },
  { id: "stat-commitment", value: 100, suffix: "%", label: "Compromisso e Confiança" }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Mariana Souza",
    role: "Lojista e Cliente de Atacado",
    text: "Comprar com a Selo Brasil transformou minha loja! Os produtos importados têm uma saída fantástica e o preço de atacado me dá uma margem excelente. O atendimento é sempre impecável e super rápido.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-2",
    name: "Ricardo Mendes",
    role: "Cliente de Rolândia",
    text: "Encontro utilidades domésticas incríveis e eletrônicos de muita qualidade. A loja física deles em Rolândia é muito bonita, organizada e o atendimento te faz sentir em casa. Recomendo de olhos fechados!",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-3",
    name: "Fernanda Oliveira",
    role: "Consumidora Final",
    text: "Excelente variedade de presentes e artigos de decoração. Tudo o que comprei até hoje superou minhas expectativas em termos de qualidade e durabilidade. O pós-venda deles é excelente!",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Novidades e Utilidades",
    category: "Utilidades",
    imageUrl: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-2",
    title: "Acessórios de Alta Performance",
    category: "Eletrônicos",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-3",
    title: "Organização e Praticidade",
    category: "Produtos para Casa",
    imageUrl: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-4",
    title: "Embalagens e Presentes Especiais",
    category: "Presentes",
    imageUrl: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-5",
    title: "Nosso Showroom Físico",
    category: "Showroom",
    imageUrl: showroomImg
  },
  {
    id: "gal-6",
    title: "Objetos de Design Contemporâneo",
    category: "Decoração",
    imageUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "A Selo Brasil Importação vende no atacado e no varejo?",
    answer: "Sim! Atendemos tanto clientes finais que buscam produtos exclusivos para suas casas (varejo) quanto lojistas e revendedores que precisam de preços competitivos e grandes lotes (atacado)."
  },
  {
    id: "faq-2",
    question: "Onde fica localizada a loja física?",
    answer: "Nossa loja está localizada no coração de Rolândia, no estado do Paraná. Você pode nos visitar de segunda a sábado para conhecer de perto o nosso mostruário completo e showroom."
  },
  {
    id: "faq-3",
    question: "Como posso solicitar um catálogo ou orçamento?",
    answer: "É extremamente fácil! Você pode clicar em qualquer botão do WhatsApp em nossa página para ser direcionado diretamente para um atendente especializado. Enviaremos as opções disponíveis e tiraremos suas dúvidas imediatamente."
  },
  {
    id: "faq-4",
    question: "Os produtos importados possuem garantia?",
    answer: "Com certeza. Prezamos pela sua satisfação e confiança. Todos os produtos comercializados possuem garantia contra defeitos de fabricação e procedência legal garantida."
  },
  {
    id: "faq-5",
    question: "Vocês realizam entregas para outras cidades?",
    answer: "Sim, realizamos entregas programadas e enviamos via transportadoras parceiras e correios para toda a região norte do Paraná e demais localidades do Brasil."
  }
];
