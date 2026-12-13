// src/i18n.ts
import { createI18n } from "vue-i18n";

const messages = {
  pt: {
    // ===== Navegação =====
    home: "Página Inicial",
    about: "Sobre Nós",
    sectorsMenuLabel: "Sectores",
    portfolioMenuLabel: "Portfólio",
    servicesMenuLabel: "Serviços",
    contact: "Contacte-nos",
    contactCta: "Fale connosco",

    // ===== Hero =====
    headerTitle: "Bem-vindo à Phanda Tech Solutions",
    headerMessage: "Inovação tecnológica ao seu alcance",
    heroEyebrow: "Soluções tecnológicas para sectores essenciais",
    heroSectorsCta: "Explorar sectores",
    heroPortfolioCta: "Ver portfólio",

    // ===== Sobre Nós =====
    aboutUsEyebrow: "Quem somos",
    aboutUsTitle: "Sobre Nós",
    aboutUsMessage:
      "Somos uma empresa focada em soluções tecnológicas inteligentes que ajudam negócios a crescer, com uma equipe apaixonada por inovação e excelência.",
    aboutUsExtra:
      "Combinamos engenharia de software, infraestrutura e formação para entregar soluções completas — do primeiro esboço à operação em produção.",
    aboutUsStat1: "Sectores estratégicos",
    aboutUsStat2: "Foco no cliente",
    aboutUsCard1: "Inovação aplicada",
    aboutUsCard2: "Equipa dedicada",
    aboutUsCard3: "Crescimento real",

    // ===== Serviços (capacidades técnicas) =====
    servicesEyebrow: "Capacidades técnicas",
    serviceSectionTitle: "Nossos Serviços",
    servicesSubtitle:
      "Por trás das soluções sectoriais, uma equipa com competências técnicas completas.",
    services: {
      web: {
        title: "Desenvolvimento Web",
        description:
          "Sites modernos e responsivos para divulgar sua marca com excelência.",
      },
      mobile: {
        title: "Desenvolvimento Mobile",
        description:
          "Apps Android e iOS com desempenho nativo e design profissional.",
      },
      custom: {
        title: "Soluções Personalizadas",
        description: "Sistemas feitos sob medida, adaptados ao seu negócio.",
      },
      consulting: {
        title: "Consultoria em TI",
        description:
          "Melhore seus processos e reduza custos com apoio técnico especializado.",
      },
      training: {
        title: "Formação em TIC",
        description:
          "Capacitações práticas em tecnologias modernas para sua equipe.",
      },
      network: {
        title: "Infraestrutura de Rede",
        description: "Planejamento e instalação de redes robustas e seguras.",
      },
      hosting: {
        title: "Hospedagem",
        description:
          "Serviços de hospedagem confiáveis com suporte técnico local.",
      },
      hardware: {
        title: "Fornecimento de Equipamentos",
        description:
          "Venda e entrega de equipamentos de TI com garantia e suporte.",
      },
    },

    // ===== Sectores =====
    sectorsEyebrow: "Soluções por sector",
    sectorsTitle: "Modernizamos os sectores que movem a sociedade",
    sectorsIntro:
      "Não nos limitamos a fornecer serviços de TI. Desenhamos e implementamos soluções que modernizam organizações em Saúde, Educação, Indústria e Negócios — com foco em fiabilidade, segurança e usabilidade.",
    sectorsClosingTitle: "Tecnologia que impulsiona, não complica",
    sectorsClosingText:
      "Trabalhamos com foco na fiabilidade, segurança e usabilidade, para que a tecnologia seja um motor de crescimento — e não um obstáculo. Se procura um parceiro tecnológico para digitalizar o seu negócio, fale connosco.",
    sectorsClosingCta: "Fale connosco",
    capabilitiesLabel: "Como entregamos",
    sectors: {
      health: {
        title: "Saúde",
        tagline: "Menos burocracia, mais tempo para cuidar.",
        description:
          "Desenvolvemos soluções de gestão para operadoras de saúde que simplificam processos, reduzem custos operacionais e elevam a qualidade do atendimento aos beneficiários.",
        bullets: {
          processes: "Otimização de processos administrativos e clínicos",
          costs: "Redução de custos operacionais com automação",
          patient: "Melhor experiência e atendimento ao beneficiário",
        },
      },
      education: {
        title: "Educação",
        tagline: "Toda a instituição ligada num só lugar.",
        description:
          "Criamos plataformas para instituições de ensino que integram gestão académica, comunicação e acompanhamento de estudantes numa única solução.",
        bullets: {
          management:
            "Gestão académica integrada (matrículas, notas, horários)",
          communication:
            "Comunicação centralizada entre instituição, alunos e famílias",
          tracking: "Acompanhamento do estudante com dados que apoiam decisões",
        },
      },
      industry: {
        title: "Indústria",
        tagline: "Controlo total, do processo à produção.",
        description:
          "Desenvolvemos soluções de automação para a indústria extrativa, de processamento e alimentar, com foco no controlo de processos, monitorização em tempo real e integração de sistemas produtivos.",
        bullets: {
          control: "Controlo de processos estável, seguro e eficiente",
          monitoring: "Monitorização em tempo real para reduzir paragens",
          integration: "Integração de equipamentos, software e equipas",
        },
      },
      business: {
        title: "Negócios e Serviços",
        tagline: "A sua empresa mais visível, mais conectada.",
        description:
          "Ajudamos empresas e profissionais a divulgar os seus serviços e produtos, e fornecemos infraestrutura técnica (APIs) para integrar as nossas soluções nos sistemas de outras organizações.",
        bullets: {
          visibility: "Visibilidade e divulgação de serviços e produtos",
          api: "Integração via APIs com os sistemas que já usa",
          infrastructure: "Infraestrutura técnica fiável para crescer",
        },
      },
      other: {
        title: "Outros Sectores",
        tagline: "Se o seu sector tem desafios, nós temos tecnologia.",
        description:
          "Cada sector tem desafios próprios. Trabalhamos com organizações de diversas áreas para identificar oportunidades de modernização e desenhar soluções à medida — com o mesmo foco em fiabilidade, segurança e usabilidade.",
      },
    },

    // ===== Portfólio =====
    portfolioEyebrow: "Portfólio",
    portfolioTitle: "Projetos que estão a transformar sectores",
    portfolioIntro:
      "Estamos a construir o nosso portfólio com projetos reais, em sectores essenciais. Cada solução nasce de um desafio concreto — e será medida pelo impacto que gera. Em breve, partilharemos aqui os primeiros casos.",
    portfolio: {
      draftBadge: "Portfólio em construção",
      filters: {
        all: "Todos",
        health: "Saúde",
        education: "Educação",
        industry: "Indústria",
        business: "Negócios",
      },
      status: {
        producao: "Em produção",
        desenvolvimento: "Em desenvolvimento",
        piloto: "Piloto",
      },
      caseInPreparation: "Caso de estudo em preparação",
      whyNoCasesTitle: "Estamos a fazer as coisas com rigor",
      whyNoCasesText:
        "Preferimos lançar casos de estudo quando os resultados forem reais e mensuráveis. Estamos a trabalhar lado a lado com organizações parceiras para garantir que cada solução entrega o impacto prometido. Em breve, este espaço será preenchido com histórias reais de transformação.",
      ctaTitle: "Quer ser um dos nossos primeiros casos de sucesso?",
      ctaText:
        "Estamos a selecionar organizações parceiras para pilotar as nossas soluções em Saúde, Educação, Indústria e Negócios. Se quer modernizar a sua operação com um parceiro dedicado, fale connosco.",
      ctaButton: "Quero ser parceiro piloto",
      footnote:
        "Os projetos apresentados encontram-se em diferentes fases de desenvolvimento. Detalhes completos e testemunhos serão partilhados após validação dos parceiros.",
      projects: {
        health: {
          title: "Solução de gestão para operadoras de saúde",
          resumo:
            "Plataforma em desenvolvimento para otimizar processos, reduzir custos operacionais e melhorar o atendimento aos beneficiários.",
        },
        education: {
          title: "Plataforma integrada para instituições de ensino",
          resumo:
            "Gestão académica, comunicação e acompanhamento de estudantes num só lugar — em fase de desenvolvimento com instituições parceiras.",
        },
        industry: {
          title: "Automação e monitorização industrial",
          resumo:
            "Solução de controlo de processos e monitorização em tempo real para indústria extrativa, de processamento e alimentar.",
        },
        business: {
          title: "Infraestrutura de integração via APIs",
          resumo:
            "Camada técnica que permite integrar as soluções Phanda nos sistemas de outras organizações — fiável, segura e documentada.",
        },
      },
    },

    // ===== Contacto =====
    contactEyebrow: "Contacto",
    contactUsTitle: "Contacte-nos",
    contactSubtitle:
      "Tem um desafio no seu sector? Vamos conversar sobre como podemos ajudar.",
    contactUsTitleField: "Título",
    contactUsTitlePlaceholder: "Assunto do contato",
    contactUsEmailField: "E-mail",
    contactUsEmailPlaceholder: "seu{'@'}email.com",
    contactUsDescriptionField: "Descrição",
    contactUsDescriptionPlaceholder: "Descreva sua mensagem",
    sendOptionLabel: "Enviar",
    sending: "A enviar...",

    // ===== Rodapé =====
    footerDescription:
      "Soluções tecnológicas que modernizam os sectores essenciais da economia.",
    footerLinksTitle: "Navegação",
    footerServicesTitle: "Sectores",
    footerContactTitle: "Contacto",
    copyRight: "Phanda Tech Solutions. Todos os direitos reservados.",
  },

  en: {
    // ===== Navigation =====
    home: "Home",
    about: "About Us",
    sectorsMenuLabel: "Sectors",
    portfolioMenuLabel: "Portfolio",
    servicesMenuLabel: "Services",
    contact: "Contact Us",
    contactCta: "Talk to us",

    // ===== Hero =====
    headerTitle: "Welcome to Phanda Tech Solutions",
    headerMessage: "Technological innovation at your reach",
    heroEyebrow: "Technology solutions for essential sectors",
    heroSectorsCta: "Explore sectors",
    heroPortfolioCta: "View portfolio",

    // ===== About =====
    aboutUsEyebrow: "Who we are",
    aboutUsTitle: "About Us",
    aboutUsMessage:
      "We are a company focused on intelligent technological solutions that help businesses grow, with a team passionate about innovation and excellence.",
    aboutUsExtra:
      "We combine software engineering, infrastructure and training to deliver complete solutions — from first sketch to production operation.",
    aboutUsStat1: "Strategic sectors",
    aboutUsStat2: "Client focus",
    aboutUsCard1: "Applied innovation",
    aboutUsCard2: "Dedicated team",
    aboutUsCard3: "Real growth",

    // ===== Services =====
    servicesEyebrow: "Technical capabilities",
    serviceSectionTitle: "Our Services",
    servicesSubtitle:
      "Behind our sector solutions, a team with complete technical expertise.",
    services: {
      web: {
        title: "Web Development",
        description:
          "Modern and responsive websites to showcase your brand with excellence.",
      },
      mobile: {
        title: "Mobile Development",
        description:
          "Android and iOS apps with native performance and professional design.",
      },
      custom: {
        title: "Custom Solutions",
        description: "Tailor-made systems adapted to your business.",
      },
      consulting: {
        title: "IT Consulting",
        description:
          "Improve your processes and reduce costs with expert technical support.",
      },
      training: {
        title: "ICT Training",
        description: "Hands-on training in modern technologies for your team.",
      },
      network: {
        title: "Network Infrastructure",
        description: "Planning and installation of robust and secure networks.",
      },
      hosting: {
        title: "Hosting",
        description: "Reliable hosting services with local technical support.",
      },
      hardware: {
        title: "Equipment Supply",
        description:
          "Sales and delivery of IT equipment with warranty and support.",
      },
    },

    // ===== Sectors =====
    sectorsEyebrow: "Solutions by sector",
    sectorsTitle: "We modernize the sectors that move society",
    sectorsIntro:
      "We don't just provide IT services. We design and implement solutions that modernize organizations in Health, Education, Industry and Business — with a focus on reliability, security and usability.",
    sectorsClosingTitle: "Technology that drives, not complicates",
    sectorsClosingText:
      "We work with a focus on reliability, security and usability, so that technology becomes a driver of growth — not an obstacle. If you're looking for a technology partner to digitalize your business, talk to us.",
    sectorsClosingCta: "Talk to us",
    capabilitiesLabel: "How we deliver",
    sectors: {
      health: {
        title: "Health",
        tagline: "Less bureaucracy, more time to care.",
        description:
          "We develop management solutions for healthcare providers that simplify processes, reduce operating costs and raise the quality of care for beneficiaries.",
        bullets: {
          processes: "Optimization of administrative and clinical processes",
          costs: "Reduced operating costs through automation",
          patient: "Better experience and care for beneficiaries",
        },
      },
      education: {
        title: "Education",
        tagline: "The whole institution connected in one place.",
        description:
          "We create platforms for educational institutions that integrate academic management, communication and student tracking into a single solution.",
        bullets: {
          management:
            "Integrated academic management (enrolments, grades, schedules)",
          communication:
            "Centralized communication between institution, students and families",
          tracking: "Student tracking with data that supports decisions",
        },
      },
      industry: {
        title: "Industry",
        tagline: "Full control, from process to production.",
        description:
          "We develop automation solutions for the extractive, processing and food industries, focused on process control, real-time monitoring and integration of production systems.",
        bullets: {
          control: "Stable, safe and efficient process control",
          monitoring: "Real-time monitoring to reduce downtime",
          integration: "Integration of equipment, software and teams",
        },
      },
      business: {
        title: "Business & Services",
        tagline: "Your company more visible, more connected.",
        description:
          "We help companies and professionals showcase their services and products, and we provide technical infrastructure (APIs) to integrate our solutions into other organizations' systems.",
        bullets: {
          visibility: "Visibility and promotion of services and products",
          api: "API integration with the systems you already use",
          infrastructure: "Reliable technical infrastructure to grow",
        },
      },
      other: {
        title: "Other Sectors",
        tagline: "If your sector has challenges, we have technology.",
        description:
          "Every sector has its own challenges. We work with organizations across different areas to identify modernization opportunities and design tailor-made solutions — with the same focus on reliability, security and usability.",
      },
    },

    // ===== Portfolio =====
    portfolioEyebrow: "Portfolio",
    portfolioTitle: "Projects already transforming sectors",
    portfolioIntro:
      "We are building our portfolio with real projects in essential sectors. Every solution is born from a real challenge — and will be measured by the impact it generates. Soon, we will share the first cases here.",
    portfolio: {
      draftBadge: "Portfolio under construction",
      filters: {
        all: "All",
        health: "Health",
        education: "Education",
        industry: "Industry",
        business: "Business",
      },
      status: {
        producao: "In production",
        desenvolvimento: "In development",
        piloto: "Pilot",
      },
      caseInPreparation: "Case study in preparation",
      whyNoCasesTitle: "We are doing things rigorously",
      whyNoCasesText:
        "We prefer to publish case studies when results are real and measurable. We are working side by side with partner organizations to ensure every solution delivers the promised impact. Soon, this space will be filled with real stories of transformation.",
      ctaTitle: "Want to be one of our first success stories?",
      ctaText:
        "We are selecting partner organizations to pilot our solutions in Health, Education, Industry and Business. If you want to modernize your operation with a dedicated partner, talk to us.",
      ctaButton: "Become a pilot partner",
      footnote:
        "The projects shown are at different stages of development. Full details and testimonials will be shared after partner validation.",
      projects: {
        health: {
          title: "Management solution for healthcare providers",
          resumo:
            "Platform under development to optimize processes, reduce operating costs and improve care for beneficiaries.",
        },
        education: {
          title: "Integrated platform for educational institutions",
          resumo:
            "Academic management, communication and student tracking in one place — under development with partner institutions.",
        },
        industry: {
          title: "Industrial automation and monitoring",
          resumo:
            "Process control and real-time monitoring solution for the extractive, processing and food industries.",
        },
        business: {
          title: "API integration infrastructure",
          resumo:
            "Technical layer that allows Phanda solutions to be integrated into other organizations' systems — reliable, secure and documented.",
        },
      },
    },

    // ===== Contact =====
    contactEyebrow: "Contact",
    contactUsTitle: "Contact Us",
    contactSubtitle:
      "Facing a challenge in your sector? Let's talk about how we can help.",
    contactUsTitleField: "Title",
    contactUsTitlePlaceholder: "Subject of the contact",
    contactUsEmailField: "Email",
    contactUsEmailPlaceholder: "your{'@'}email.com",
    contactUsDescriptionField: "Description",
    contactUsDescriptionPlaceholder: "Describe your message",
    sendOptionLabel: "Send",
    sending: "Sending...",

    // ===== Footer =====
    footerDescription:
      "Technology solutions that modernize the essential sectors of the economy.",
    footerLinksTitle: "Navigation",
    footerServicesTitle: "Sectors",
    footerContactTitle: "Contact",
    copyRight: "Phanda Tech Solutions. All rights reserved.",
  },

  es: {
    // ===== Navegación =====
    home: "Inicio",
    about: "Sobre Nosotros",
    sectorsMenuLabel: "Sectores",
    portfolioMenuLabel: "Portafolio",
    servicesMenuLabel: "Servicios",
    contact: "Contáctanos",
    contactCta: "Hablemos",

    // ===== Hero =====
    headerTitle: "Bienvenido a Phanda Tech Solutions",
    headerMessage: "Innovación tecnológica a tu alcance",
    heroEyebrow: "Soluciones tecnológicas para sectores esenciales",
    heroSectorsCta: "Explorar sectores",
    heroPortfolioCta: "Ver portafolio",

    // ===== Sobre Nosotros =====
    aboutUsEyebrow: "Quiénes somos",
    aboutUsTitle: "Sobre Nosotros",
    aboutUsMessage:
      "Somos una empresa enfocada en soluciones tecnológicas inteligentes que ayudan a las empresas a crecer, con un equipo apasionado por la innovación y la excelencia.",
    aboutUsExtra:
      "Combinamos ingeniería de software, infraestructura y formación para entregar soluciones completas — desde el primer boceto hasta la operación en producción.",
    aboutUsStat1: "Sectores estratégicos",
    aboutUsStat2: "Enfoque en el cliente",
    aboutUsCard1: "Innovación aplicada",
    aboutUsCard2: "Equipo dedicado",
    aboutUsCard3: "Crecimiento real",

    // ===== Servicios =====
    servicesEyebrow: "Capacidades técnicas",
    serviceSectionTitle: "Nuestros Servicios",
    servicesSubtitle:
      "Detrás de las soluciones sectoriales, un equipo con competencias técnicas completas.",
    services: {
      web: {
        title: "Desarrollo Web",
        description:
          "Sitios web modernos y responsivos para mostrar tu marca con excelencia.",
      },
      mobile: {
        title: "Desarrollo Móvil",
        description:
          "Aplicaciones Android e iOS con rendimiento nativo y diseño profesional.",
      },
      custom: {
        title: "Soluciones Personalizadas",
        description: "Sistemas hechos a medida adaptados a tu negocio.",
      },
      consulting: {
        title: "Consultoría TI",
        description:
          "Mejora tus procesos y reduce costos con soporte técnico especializado.",
      },
      training: {
        title: "Capacitación en TIC",
        description:
          "Entrenamientos prácticos en tecnologías modernas para tu equipo.",
      },
      network: {
        title: "Infraestructura de Red",
        description: "Planificación e instalación de redes robustas y seguras.",
      },
      hosting: {
        title: "Alojamiento",
        description:
          "Servicios de hosting confiables con soporte técnico local.",
      },
      hardware: {
        title: "Suministro de Equipos",
        description:
          "Venta y entrega de equipos informáticos con garantía y soporte.",
      },
    },

    // ===== Sectores =====
    sectorsEyebrow: "Soluciones por sector",
    sectorsTitle: "Modernizamos los sectores que mueven la sociedad",
    sectorsIntro:
      "No nos limitamos a ofrecer servicios de TI. Diseñamos e implementamos soluciones que modernizan organizaciones en Salud, Educación, Industria y Negocios — con enfoque en fiabilidad, seguridad y usabilidad.",
    sectorsClosingTitle: "Tecnología que impulsa, no complica",
    sectorsClosingText:
      "Trabajamos con enfoque en la fiabilidad, seguridad y usabilidad, para que la tecnología sea un motor de crecimiento — y no un obstáculo. Si busca un socio tecnológico para digitalizar su negocio, hablemos.",
    sectorsClosingCta: "Hablemos",
    capabilitiesLabel: "Cómo entregamos",
    sectors: {
      health: {
        title: "Salud",
        tagline: "Menos burocracia, más tiempo para cuidar.",
        description:
          "Desarrollamos soluciones de gestión para operadoras de salud que simplifican procesos, reducen costos operativos y elevan la calidad de la atención a los beneficiarios.",
        bullets: {
          processes: "Optimización de procesos administrativos y clínicos",
          costs: "Reducción de costos operativos con automatización",
          patient: "Mejor experiencia y atención al beneficiario",
        },
      },
      education: {
        title: "Educación",
        tagline: "Toda la institución conectada en un solo lugar.",
        description:
          "Creamos plataformas para instituciones educativas que integran gestión académica, comunicación y seguimiento de estudiantes en una única solución.",
        bullets: {
          management:
            "Gestión académica integrada (matrículas, notas, horarios)",
          communication:
            "Comunicación centralizada entre institución, alumnos y familias",
          tracking:
            "Seguimiento del estudiante con datos que apoyan decisiones",
        },
      },
      industry: {
        title: "Industria",
        tagline: "Control total, del proceso a la producción.",
        description:
          "Desarrollamos soluciones de automatización para la industria extractiva, de procesamiento y alimentaria, con enfoque en control de procesos, monitorización en tiempo real e integración de sistemas productivos.",
        bullets: {
          control: "Control de procesos estable, seguro y eficiente",
          monitoring: "Monitorización en tiempo real para reducir paradas",
          integration: "Integración de equipos, software y equipos humanos",
        },
      },
      business: {
        title: "Negocios y Servicios",
        tagline: "Su empresa más visible, más conectada.",
        description:
          "Ayudamos a empresas y profesionales a divulgar sus servicios y productos, y proporcionamos infraestructura técnica (APIs) para integrar nuestras soluciones en los sistemas de otras organizaciones.",
        bullets: {
          visibility: "Visibilidad y divulgación de servicios y productos",
          api: "Integración vía APIs con los sistemas que ya usa",
          infrastructure: "Infraestructura técnica fiable para crecer",
        },
      },
      other: {
        title: "Otros Sectores",
        tagline: "Si su sector tiene desafíos, nosotros tenemos tecnología.",
        description:
          "Cada sector tiene desafíos propios. Trabajamos con organizaciones de diversas áreas para identificar oportunidades de modernización y diseñar soluciones a medida — con el mismo enfoque en fiabilidad, seguridad y usabilidad.",
      },
    },

    // ===== Portafolio =====
    portfolioEyebrow: "Portafolio",
    portfolioTitle: "Proyectos que ya están transformando sectores",
    portfolioIntro:
      "Estamos construyendo nuestro portafolio con proyectos reales en sectores esenciales. Cada solución nace de un desafío concreto — y se medirá por el impacto que genera. Pronto compartiremos aquí los primeros casos.",
    portfolio: {
      draftBadge: "Portafolio en construcción",
      filters: {
        all: "Todos",
        health: "Salud",
        education: "Educación",
        industry: "Industria",
        business: "Negocios",
      },
      status: {
        producao: "En producción",
        desenvolvimento: "En desarrollo",
        piloto: "Piloto",
      },
      caseInPreparation: "Caso de estudio en preparación",
      whyNoCasesTitle: "Estamos haciendo las cosas con rigor",
      whyNoCasesText:
        "Preferimos publicar casos de estudio cuando los resultados sean reales y medibles. Estamos trabajando lado a lado con organizaciones socias para garantizar que cada solución entregue el impacto prometido. Pronto, este espacio se llenará con historias reales de transformación.",
      ctaTitle: "¿Quiere ser uno de nuestros primeros casos de éxito?",
      ctaText:
        "Estamos seleccionando organizaciones socias para pilotar nuestras soluciones en Salud, Educación, Industria y Negocios. Si quiere modernizar su operación con un socio dedicado, hablemos.",
      ctaButton: "Quiero ser socio piloto",
      footnote:
        "Los proyectos presentados se encuentran en diferentes fases de desarrollo. Los detalles completos y testimonios se compartirán tras la validación de los socios.",
      projects: {
        health: {
          title: "Solución de gestión para operadoras de salud",
          resumo:
            "Plataforma en desarrollo para optimizar procesos, reducir costos operativos y mejorar la atención a los beneficiarios.",
        },
        education: {
          title: "Plataforma integrada para instituciones educativas",
          resumo:
            "Gestión académica, comunicación y seguimiento de estudiantes en un solo lugar — en fase de desarrollo con instituciones socias.",
        },
        industry: {
          title: "Automatización y monitorización industrial",
          resumo:
            "Solución de control de procesos y monitorización en tiempo real para la industria extractiva, de procesamiento y alimentaria.",
        },
        business: {
          title: "Infraestructura de integración vía APIs",
          resumo:
            "Capa técnica que permite integrar las soluciones Phanda en los sistemas de otras organizaciones — fiable, segura y documentada.",
        },
      },
    },

    // ===== Contacto =====
    contactEyebrow: "Contacto",
    contactUsTitle: "Contáctanos",
    contactSubtitle:
      "¿Tiene un desafío en su sector? Conversemos sobre cómo podemos ayudar.",
    contactUsTitleField: "Título",
    contactUsTitlePlaceholder: "Asunto del contacto",
    contactUsEmailField: "Correo electrónico",
    contactUsEmailPlaceholder: "tu{'@'}email.com",
    contactUsDescriptionField: "Descripción",
    contactUsDescriptionPlaceholder: "Describe tu mensaje",
    sendOptionLabel: "Enviar",
    sending: "Enviando...",

    // ===== Pie de página =====
    footerDescription:
      "Soluciones tecnológicas que modernizan los sectores esenciales de la economía.",
    footerLinksTitle: "Navegación",
    footerServicesTitle: "Sectores",
    footerContactTitle: "Contacto",
    copyRight: "Phanda Tech Solutions. Todos los derechos reservados.",
  },

  fr: {
    // ===== Navigation =====
    home: "Accueil",
    about: "À Propos",
    sectorsMenuLabel: "Secteurs",
    portfolioMenuLabel: "Portfolio",
    servicesMenuLabel: "Services",
    contact: "Contactez-nous",
    contactCta: "Parlons-en",

    // ===== Hero =====
    headerTitle: "Bienvenue à Phanda Tech Solutions",
    headerMessage: "Innovation technologique à votre portée",
    heroEyebrow: "Solutions technologiques pour les secteurs essentiels",
    heroSectorsCta: "Explorer les secteurs",
    heroPortfolioCta: "Voir le portfolio",

    // ===== À Propos =====
    aboutUsEyebrow: "Qui sommes-nous",
    aboutUsTitle: "À Propos",
    aboutUsMessage:
      "Nous sommes une entreprise spécialisée dans des solutions technologiques intelligentes qui aident les entreprises à croître, avec une équipe passionnée par l'innovation et l'excellence.",
    aboutUsExtra:
      "Nous combinons ingénierie logicielle, infrastructure et formation pour livrer des solutions complètes — de la première esquisse à l'exploitation en production.",
    aboutUsStat1: "Secteurs stratégiques",
    aboutUsStat2: "Orientation client",
    aboutUsCard1: "Innovation appliquée",
    aboutUsCard2: "Équipe dédiée",
    aboutUsCard3: "Croissance réelle",

    // ===== Services =====
    servicesEyebrow: "Compétences techniques",
    serviceSectionTitle: "Nos Services",
    servicesSubtitle:
      "Derrière nos solutions sectorielles, une équipe aux compétences techniques complètes.",
    services: {
      web: {
        title: "Développement Web",
        description:
          "Sites modernes et réactifs pour présenter votre marque avec excellence.",
      },
      mobile: {
        title: "Développement Mobile",
        description:
          "Applications Android et iOS avec performance native et design professionnel.",
      },
      custom: {
        title: "Solutions Personnalisées",
        description: "Systèmes sur mesure adaptés à votre entreprise.",
      },
      consulting: {
        title: "Consultation en TI",
        description:
          "Améliorez vos processus et réduisez les coûts avec un soutien technique spécialisé.",
      },
      training: {
        title: "Formation en TIC",
        description:
          "Formations pratiques sur les technologies modernes pour votre équipe.",
      },
      network: {
        title: "Infrastructure Réseau",
        description:
          "Planification et installation de réseaux robustes et sécurisés.",
      },
      hosting: {
        title: "Hébergement",
        description:
          "Services d'hébergement fiables avec support technique local.",
      },
      hardware: {
        title: "Fourniture d'Équipements",
        description:
          "Vente et livraison d'équipements informatiques avec garantie et assistance.",
      },
    },

    // ===== Secteurs =====
    sectorsEyebrow: "Solutions par secteur",
    sectorsTitle: "Nous modernisons les secteurs qui font avancer la société",
    sectorsIntro:
      "Nous ne nous limitons pas à fournir des services informatiques. Nous concevons et mettons en œuvre des solutions qui modernisent les organisations dans la Santé, l'Éducation, l'Industrie et les Affaires — avec un accent sur la fiabilité, la sécurité et la facilité d'utilisation.",
    sectorsClosingTitle: "Une technologie qui propulse, sans compliquer",
    sectorsClosingText:
      "Nous travaillons avec un accent sur la fiabilité, la sécurité et la facilité d'utilisation, pour que la technologie soit un moteur de croissance — et non un obstacle. Si vous cherchez un partenaire technologique pour digitaliser votre entreprise, parlons-en.",
    sectorsClosingCta: "Parlons-en",
    capabilitiesLabel: "Notre façon de livrer",
    sectors: {
      health: {
        title: "Santé",
        tagline: "Moins de bureaucratie, plus de temps pour soigner.",
        description:
          "Nous développons des solutions de gestion pour les opérateurs de santé qui simplifient les processus, réduisent les coûts opérationnels et améliorent la qualité de la prise en charge des bénéficiaires.",
        bullets: {
          processes: "Optimisation des processus administratifs et cliniques",
          costs: "Réduction des coûts opérationnels par l'automatisation",
          patient: "Meilleure expérience et prise en charge du bénéficiaire",
        },
      },
      education: {
        title: "Éducation",
        tagline: "Toute l'institution connectée en un seul endroit.",
        description:
          "Nous créons des plateformes pour les établissements d'enseignement qui intègrent gestion académique, communication et suivi des étudiants dans une solution unique.",
        bullets: {
          management:
            "Gestion académique intégrée (inscriptions, notes, horaires)",
          communication:
            "Communication centralisée entre institution, élèves et familles",
          tracking:
            "Suivi de l'étudiant avec des données qui appuient les décisions",
        },
      },
      industry: {
        title: "Industrie",
        tagline: "Contrôle total, du processus à la production.",
        description:
          "Nous développons des solutions d'automatisation pour l'industrie extractive, de transformation et alimentaire, axées sur le contrôle des processus, la surveillance en temps réel et l'intégration des systèmes de production.",
        bullets: {
          control: "Contrôle des processus stable, sûr et efficace",
          monitoring: "Surveillance en temps réel pour réduire les arrêts",
          integration: "Intégration des équipements, logiciels et équipes",
        },
      },
      business: {
        title: "Affaires et Services",
        tagline: "Votre entreprise plus visible, plus connectée.",
        description:
          "Nous aidons les entreprises et les professionnels à promouvoir leurs services et produits, et nous fournissons une infrastructure technique (API) pour intégrer nos solutions dans les systèmes d'autres organisations.",
        bullets: {
          visibility: "Visibilité et promotion des services et produits",
          api: "Intégration via API avec les systèmes que vous utilisez déjà",
          infrastructure: "Infrastructure technique fiable pour croître",
        },
      },
      other: {
        title: "Autres Secteurs",
        tagline: "Si votre secteur a des défis, nous avons la technologie.",
        description:
          "Chaque secteur a ses propres défis. Nous travaillons avec des organisations de divers domaines pour identifier des opportunités de modernisation et concevoir des solutions sur mesure — avec le même accent sur la fiabilité, la sécurité et la facilité d'utilisation.",
      },
    },

    // ===== Portfolio =====
    portfolioEyebrow: "Portfolio",
    portfolioTitle: "Des projets qui transforment déjà des secteurs",
    portfolioIntro:
      "Nous construisons notre portfolio avec des projets réels dans des secteurs essentiels. Chaque solution naît d'un défi concret — et sera mesurée par l'impact qu'elle génère. Bientôt, nous partagerons ici les premiers cas.",
    portfolio: {
      draftBadge: "Portfolio en construction",
      filters: {
        all: "Tous",
        health: "Santé",
        education: "Éducation",
        industry: "Industrie",
        business: "Affaires",
      },
      status: {
        producao: "En production",
        desenvolvimento: "En développement",
        piloto: "Pilote",
      },
      caseInPreparation: "Étude de cas en préparation",
      whyNoCasesTitle: "Nous faisons les choses avec rigueur",
      whyNoCasesText:
        "Nous préférons publier des études de cas lorsque les résultats sont réels et mesurables. Nous travaillons aux côtés d'organisations partenaires pour garantir que chaque solution délivre l'impact promis. Bientôt, cet espace sera rempli d'histoires réelles de transformation.",
      ctaTitle: "Voulez-vous être l'un de nos premiers succès ?",
      ctaText:
        "Nous sélectionnons des organisations partenaires pour piloter nos solutions dans la Santé, l'Éducation, l'Industrie et les Affaires. Si vous souhaitez moderniser votre opération avec un partenaire dédié, parlons-en.",
      ctaButton: "Devenir partenaire pilote",
      footnote:
        "Les projets présentés sont à différents stades de développement. Les détails complets et les témoignages seront partagés après validation des partenaires.",
      projects: {
        health: {
          title: "Solution de gestion pour les opérateurs de santé",
          resumo:
            "Plateforme en développement pour optimiser les processus, réduire les coûts opérationnels et améliorer la prise en charge des bénéficiaires.",
        },
        education: {
          title: "Plateforme intégrée pour les établissements d'enseignement",
          resumo:
            "Gestion académique, communication et suivi des étudiants en un seul endroit — en développement avec des institutions partenaires.",
        },
        industry: {
          title: "Automatisation et surveillance industrielles",
          resumo:
            "Solution de contrôle des processus et de surveillance en temps réel pour l'industrie extractive, de transformation et alimentaire.",
        },
        business: {
          title: "Infrastructure d'intégration via API",
          resumo:
            "Couche technique permettant d'intégrer les solutions Phanda dans les systèmes d'autres organisations — fiable, sécurisée et documentée.",
        },
      },
    },

    // ===== Contact =====
    contactEyebrow: "Contact",
    contactUsTitle: "Contactez-nous",
    contactSubtitle:
      "Un défi dans votre secteur ? Discutons de la manière dont nous pouvons vous aider.",
    contactUsTitleField: "Titre",
    contactUsTitlePlaceholder: "Objet du contact",
    contactUsEmailField: "Email",
    contactUsEmailPlaceholder: "votre{'@'}email.com",
    contactUsDescriptionField: "Description",
    contactUsDescriptionPlaceholder: "Décrivez votre message",
    sendOptionLabel: "Envoyer",
    sending: "Envoi...",

    // ===== Pied de page =====
    footerDescription:
      "Des solutions technologiques qui modernisent les secteurs essentiels de l'économie.",
    footerLinksTitle: "Navigation",
    footerServicesTitle: "Secteurs",
    footerContactTitle: "Contact",
    copyRight: "Phanda Tech Solutions. Tous droits réservés.",
  },
};

const i18n = createI18n({
  locale: "pt",
  fallbackLocale: "en",
  legacy: false,
  messages,
});

export default i18n;
