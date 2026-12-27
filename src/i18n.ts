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

    // ===== Sobre Nós (home) =====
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

    // ===== Serviços =====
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

    // ===== Portfólio (home) =====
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
      visitProduct: "Visitar Produto",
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
          title: "PhandaEdu — Plataforma para instituições de ensino",
          resumo:
            "Gestão académica, financeira, comunicação e acompanhamento de estudantes num só lugar, em produção para escolas em Moçambique.",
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
        risk: {
          title: "Phanda Risco — Avaliação de Risco Empresarial",
          resumo:
            "Diagnosticamos os riscos empresariais com inteligência artificial e recomenda seguros adequados para negócios em Moçambique.",
        },
        data: {
          title: "Dados Claros — Consulta inteligente para Empresas",
          resumo:
            "Transformamos os dados da sua empresa em informação acessível e estratégica — consulte, explore e obtenha insights em linguagem natural, com IA.",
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

    // ===== Info de Contacto =====
    contactInfo: {
      addressTitle: "Endereço",
      address:
        "Cidade de Maputo, Bairro de Zimpeto, Avenida de Moçambique, Número 565, R/C",
      phoneTitle: "Telefone / WhatsApp",
      hoursTitle: "Horário de Atendimento",
      hours: "Seg–Sex: 8h–18h · Sábado: 8h–13h · Chat 24/7",
    },

    // ===== Incubação =====
    incubation: {
      text: "Incubação ONIT TechnoPlus · com o patrocínio da UNDP",
    },

    // ===== Parcerias =====
    partnership: {
      title: "Estamos abertos a parcerias",
      description:
        "Procuramos organizações e instituições que queiram modernizar os seus processos connosco. Vamos crescer juntos.",
      cta: "Quero ser parceiro",
    },

    // ===== Rodapé =====
    footerDescription:
      "Soluções tecnológicas que modernizam os sectores essenciais da economia.",
    footerLinksTitle: "Navegação",
    footerServicesTitle: "Sectores",
    footerContactTitle: "Contacto",
    footerPrivacy: "Política de Privacidade",
    footerTerms: "Termos de Uso",
    copyRight: "Phanda Tech Solutions. Todos os direitos reservados.",

    // ===== Página Sobre =====
    aboutPage: {
      eyebrow: "Sobre Nós",
      title: "Quem somos",
      subtitle:
        "Uma equipa focada em melhorar os processos de negócio dos sectores essenciais da sua empresa, com tecnologia fiável, segura e usável.",
      missionTitle: "Missão",
      missionText:
        "Simplificar processos e ampliar o acesso a serviços essenciais através de tecnologia com impacto real.",
      visionTitle: "Visão",
      visionText:
        "Ser referência na transformação de processos de negócio em sectores essenciais, com soluções que combinam estratégia, tecnologia e resultados concretos.",
      valuesTitle: "Valores",
      valuesText:
        "Fiabilidade, segurança, usabilidade e compromisso com resultados concretos para os nossos parceiros.",
      ceoEyebrow: "Liderança",
      ceoName: "José Julai Ritsure",
      ceoRole: "CEO & Director Geral",
      ceoBio1:
        "Engenheiro de Software especializado em desenvolvimento backend e integração de sistemas, com sólida experiência em Java, Spring Boot, Micronaut, Angular e Vue. Possui forte expertise no desenho de APIs RESTful, integrações de sistemas e arquiteturas escaláveis.",
      ceoBio2:
        "Com experiência em finanças públicas, ação social, saúde e seguros, lidera a Phanda Tech Solutions com o compromisso de entregar soluções que geram impacto real para os utilizadores finais — com forte foco em usabilidade, desempenho e experiência do utilizador.",
      teamEyebrow: "Equipa",
      teamTitle: "Quem constrói a Phanda",
      teamSubtitle:
        "Uma equipa dedicada, apaixonada por inovação e comprometida com a excelência.",
      teamMember1Name: "[Nome do Membro 1]",
      teamMember1Role: "[Cargo]",
      teamMember2Name: "[Nome do Membro 2]",
      teamMember2Role: "[Cargo]",
      teamMember3Name: "[Nome do Membro 3]",
      teamMember3Role: "[Cargo]",
    },

    // ===== Página Portfólio (draft) =====
    portfolioPage: {
      eyebrow: "Portfólio",
      title: "Projetos que estão a transformar sectores",
      subtitle:
        "Estamos a construir o nosso portfólio com projetos reais. Em breve, partilharemos aqui os primeiros casos.",
      draftTitle: "Portfólio em construção",
      draftText:
        "Preferimos lançar casos de estudo quando os resultados forem reais e mensuráveis. Estamos a trabalhar lado a lado com organizações parceiras para garantir que cada solução entrega o impacto prometido. Em breve, este espaço será preenchido com histórias reais de transformação.",
      ctaButton: "Quero ser parceiro piloto",
      comingSoon: "Em breve",
    },

    // ===== FAQ =====
    faqPage: {
      eyebrow: "Perguntas Frequentes",
      title: "Tem dúvidas? Nós respondemos.",
      subtitle:
        "Reunimos as perguntas mais comuns sobre os nossos serviços, prazos e formas de trabalho.",
      ctaText: "Não encontrou a resposta que procurava?",
      ctaButton: "Fale connosco",
      q1: "Que serviços a Phanda Tech Solutions oferece?",
      a1: "Oferecemos soluções digitais para organizações na Saúde, Educação, Indústria e Negócios — incluindo desenvolvimento web e mobile, sistemas à medida, consultoria em TI, infraestrutura de rede, hospedagem, formação em TIC e fornecimento de equipamentos.",
      q2: "Trabalham apenas em Moçambique?",
      a2: "A nossa base é em Moçambique, mas trabalhamos remotamente com clientes em qualquer localização.",
      q3: "Quanto tempo demora um projeto?",
      a3: "Depende da complexidade. Um site institucional pode demorar 2–4 semanas; uma plataforma sob medida pode demorar 2–6 meses. Após uma conversa inicial, apresentamos uma proposta com prazos concretos.",
      q4: "Como funciona o processo de trabalho?",
      a4: "Começamos com uma reunião de descoberta para entender o desafio, seguida de proposta técnica e comercial. Depois trabalhamos em ciclos curtos com entregas frequentes e validação contínua.",
      q5: "Oferecem suporte após a entrega?",
      a5: "Sim. Todos os projetos incluem um período de garantia e suporte. Temos também planos de manutenção contínua adaptados a cada cliente.",
      q6: "Como posso pedir um orçamento?",
      a6: "Basta preencher o formulário de contacto no site, enviar email para contato{'@'}phandatechsolutions.com ou falar connosco pelo WhatsApp +258 85 93 88 333. Respondemos em menos de 24 horas úteis.",
    },

    // ===== Política de Privacidade =====
    privacyPage: {
      eyebrow: "Legal",
      title: "Política de Privacidade",
      lastUpdated: "Última atualização: Dezembro de 2025",
      intro:
        "A Phanda Tech Solutions valoriza a sua privacidade. Esta Política descreve como recolhemos, usamos, armazenamos e protegemos os seus dados pessoais, em conformidade com a Lei n.º 12/2019 (Lei da Proteção de Dados Pessoais de Moçambique) e o Regulamento Geral sobre a Proteção de Dados (RGPD) da União Europeia, quando aplicável.",
      s1Title: "Responsável pelo Tratamento",
      s1P1: "O responsável pelo tratamento dos seus dados é a Phanda Tech Solutions, com sede na Cidade de Maputo, Bairro de Zimpeto, Avenida de Moçambique, Número 565, R/C.",
      s1P2: "Para questões relacionadas com privacidade, contacte-nos através de contato{'@'}phandatechsolutions.com.",
      s2Title: "Dados que Recolhemos",
      s2P1: "Recolhemos apenas os dados necessários para responder ao seu contacto e prestar os nossos serviços:",
      s2L1: "Nome e endereço de email (através do formulário de contacto);",
      s2L2: "Número de telefone (quando fornecido voluntariamente);",
      s2L3: "Conteúdo da mensagem enviada;",
      s2L4: "Dados técnicos de navegação (endereço IP, tipo de browser, páginas visitadas);",
      s2L5: "Dados de utilização anónimos para melhoria do site.",
      s3Title: "Finalidades do Tratamento",
      s3P1: "Os seus dados são utilizados para: responder a pedidos de contacto; prestar serviços contratados; cumprir obrigações legais; e melhorar a experiência no site.",
      s3P2: "Não utilizamos os seus dados para marketing sem o seu consentimento expresso.",
      s4Title: "Fundamentos Legais",
      s4P1: "O tratamento dos seus dados baseia-se em:",
      s4L1: "Consentimento (para responder ao formulário de contacto);",
      s4L2: "Execução de contrato (quando aplicável);",
      s4L3: "Interesse legítimo (melhoria do site e segurança);",
      s4L4: "Cumprimento de obrigação legal;",
      s4L5: "Consentimento para comunicações de marketing.",
      s5Title: "Partilha de Dados",
      s5P1: "Não vendemos nem alugamos os seus dados. Podemos partilhar dados com prestadores de serviços técnicos (por exemplo, serviços de email e hospedagem) estritamente necessários à operação — sempre com garantias de confidencialidade.",
      s5P2: "Quando exigido por lei, podemos divulgar dados às autoridades competentes.",
      s6Title: "Os Seus Direitos",
      s6P1: "Nos termos da lei moçambicana e do RGPD, tem direito a:",
      s6L1: "Aceder aos seus dados pessoais;",
      s6L2: "Solicitar a retificação ou eliminação dos dados;",
      s6L3: "Opor-se ao tratamento ou solicitar a sua limitação;",
      s6L4: "Solicitar a portabilidade dos dados e retirar o consentimento a qualquer momento.",
      s7Title: "Segurança e Conservação",
      s7P1: "Adotamos medidas técnicas e organizativas adequadas para proteger os seus dados contra acesso não autorizado, perda ou alteração. Conservamos os dados apenas pelo tempo necessário às finalidades descritas ou conforme exigido por lei.",
      s8Title: "Alterações e Contacto",
      s8P1: "Esta Política pode ser atualizada periodicamente. A data da última atualização está indicada no topo. Recomendamos a sua consulta regular.",
      s8P2: "Para exercer os seus direitos ou esclarecer dúvidas, contacte-nos através de contato{'@'}phandatechsolutions.com.",
      contactNote: "Para qualquer questão sobre esta Política, contacte-nos:",
    },

    // ===== Termos de Uso =====
    termsPage: {
      eyebrow: "Legal",
      title: "Termos de Uso",
      lastUpdated: "Última atualização: Dezembro de 2025",
      intro:
        "Bem-vindo ao site da Phanda Tech Solutions. Ao aceder e utilizar este site, aceita os presentes Termos de Uso. Se não concordar, pedimos que não utilize o site.",
      s1Title: "Objeto",
      s1P1: "Este site tem como objetivo apresentar a Phanda Tech Solutions, os seus serviços e sectores de atuação, e facilitar o contacto com potenciais clientes e parceiros.",
      s1P2: "A utilização do site não estabelece qualquer relação contratual entre o utilizador e a Phanda Tech Solutions, salvo quando expressamente acordado.",
      s2Title: "Propriedade Intelectual",
      s2P1: "Todos os conteúdos do site (textos, imagens, logotipos, design, código) são propriedade da Phanda Tech Solutions ou dos seus licenciantes e estão protegidos pela legislação aplicável. É proibida a reprodução sem autorização prévia por escrito.",
      s3Title: "Utilização Permitida",
      s3P1: "O utilizador compromete-se a utilizar o site de forma lícita, não realizando ações que possam danificar, sobrecarregar ou comprometer o funcionamento do site ou a segurança de terceiros.",
      s4Title: "Limitação de Responsabilidade",
      s4P1: 'A Phanda Tech Solutions envida esforços para manter a informação atualizada e correta, mas não garante a ausência de erros ou omissões. O site é fornecido "tal como está".',
      s4P2: "Não nos responsabilizamos por danos resultantes da utilização ou impossibilidade de utilização do site, salvo nos casos previstos na lei.",
      s5Title: "Links para Terceiros",
      s5P1: "O site pode conter links para sites de terceiros. Não controlamos esses sites e não nos responsabilizamos pelo seu conteúdo ou práticas de privacidade.",
      s6Title: "Lei Aplicável e Foro",
      s6P1: "Os presentes Termos são regidos pela lei moçambicana. Qualquer litígio será submetido aos tribunais competentes de Maputo, Moçambique.",
      s7Title: "Alterações e Contacto",
      s7P1: "Reservamo-nos o direito de alterar estes Termos a qualquer momento. A versão em vigor é sempre a publicada nesta página. Para questões, contacte-nos através de contato{'@'}phandatechsolutions.com.",
      contactNote: "Para qualquer questão sobre estes Termos, contacte-nos:",
    },

    // ===== 404 =====
    notFound: {
      title: "Página não encontrada",
      text: "A página que procura não existe ou foi movida. Mas não se preocupe — estamos aqui para ajudar.",
      homeButton: "Voltar ao início",
      faqButton: "Ver perguntas frequentes",
    },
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

    // ===== Portfolio (home) =====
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
      visitProduct: "Visit Product",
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
          title: "PhandaEdu — Integrated platform for schools",
          resumo:
            "Academic management, finances, communication and student tracking in one place — in production for schools in Mozambique.",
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
        risk: {
          title: "Phanda Risk — Business Risk Assessment",
          resumo:
            "We diagnose business risks with artificial intelligence and recommend suitable insurance for businesses in Mozambique.",
        },
        data: {
          title: "Dados Claros — Smart Query for Businesses",
          resumo:
            "We turn your company's data into accessible, strategic information — query, explore and get insights in natural language, with AI.",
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

    // ===== Contact Info =====
    contactInfo: {
      addressTitle: "Address",
      address:
        "Maputo City, Zimpeto Neighborhood, Avenida de Moçambique, Number 565, Ground Floor",
      phoneTitle: "Phone / WhatsApp",
      hoursTitle: "Business Hours",
      hours: "Mon–Fri: 8am–6pm · Saturday: 8am–1pm · Chat 24/7",
    },

    // ===== Incubation =====
    incubation: {
      text: "ONIT TechnoPlus Incubation · sponsored by UNDP",
    },

    // ===== Partnership =====
    partnership: {
      title: "We are open to partnerships",
      description:
        "We are looking for organizations and institutions that want to modernize their processes with us. Let's grow together.",
      cta: "Become a partner",
    },

    // ===== Footer =====
    footerDescription:
      "Technology solutions that modernize the essential sectors of the economy.",
    footerLinksTitle: "Navigation",
    footerServicesTitle: "Sectors",
    footerContactTitle: "Contact",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Use",
    copyRight: "Phanda Tech Solutions. All rights reserved.",

    // ===== About Page =====
    aboutPage: {
      eyebrow: "About Us",
      title: "Who we are",
      subtitle:
        "A team focused on improving the business processes of essential sectors in your company, with reliable, secure and usable technology.",
      missionTitle: "Mission",
      missionText:
        "To simplify processes and expand access to essential services through technology with real impact.",
      visionTitle: "Vision",
      visionText:
        "To be a reference in transforming business processes in essential sectors, with solutions that combine strategy, technology and concrete results.",
      valuesTitle: "Values",
      valuesText:
        "Reliability, security, usability and commitment to concrete results for our partners.",
      ceoEyebrow: "Leadership",
      ceoName: "José Julai Ritsure",
      ceoRole: "CEO & General Director",
      ceoBio1:
        "Software Engineer specialized in backend development and systems integration, with solid experience in Java, Spring Boot, Micronaut, Angular and Vue. Strong expertise in designing RESTful APIs, system integrations and scalable architectures.",
      ceoBio2:
        "With experience in public finance, social action, healthcare and insurance, he leads Phanda Tech Solutions with a commitment to delivering solutions that generate real impact for end users — with a strong focus on usability, performance and user experience.",
      teamEyebrow: "Team",
      teamTitle: "Who builds Phanda",
      teamSubtitle:
        "A dedicated team, passionate about innovation and committed to excellence.",
      teamMember1Name: "[Member Name 1]",
      teamMember1Role: "[Role]",
      teamMember2Name: "[Member Name 2]",
      teamMember2Role: "[Role]",
      teamMember3Name: "[Member Name 3]",
      teamMember3Role: "[Role]",
    },

    // ===== Portfolio Page (draft) =====
    portfolioPage: {
      eyebrow: "Portfolio",
      title: "Projects already transforming sectors",
      subtitle:
        "We are building our portfolio with real projects. Soon, we will share the first cases here.",
      draftTitle: "Portfolio under construction",
      draftText:
        "We prefer to publish case studies when results are real and measurable. We are working side by side with partner organizations to ensure every solution delivers the promised impact. Soon, this space will be filled with real stories of transformation.",
      ctaButton: "Become a pilot partner",
      comingSoon: "Coming soon",
    },

    // ===== FAQ =====
    faqPage: {
      eyebrow: "Frequently Asked Questions",
      title: "Got questions? We have answers.",
      subtitle:
        "We have gathered the most common questions about our services, timelines and ways of working.",
      ctaText: "Didn't find the answer you were looking for?",
      ctaButton: "Talk to us",
      q1: "What services does Phanda Tech Solutions offer?",
      a1: "We offer digital solutions for organizations in Health, Education, Industry and Business — including web and mobile development, custom systems, IT consulting, network infrastructure, hosting, ICT training and equipment supply.",
      q2: "Do you only work in Mozambique?",
      a2: "We are based in Maputo, but we work remotely with clients anywhere.",
      q3: "How long does a project take?",
      a3: "It depends on complexity. An institutional website can take 2–4 weeks; a custom platform can take 2–6 months. After an initial conversation, we present a proposal with concrete timelines.",
      q4: "How does your work process work?",
      a4: "We start with a discovery meeting to understand the challenge, followed by a technical and commercial proposal. Then we work in short cycles with frequent deliveries and continuous validation.",
      q5: "Do you offer post-delivery support?",
      a5: "Yes. All projects include a warranty and support period. We also have ongoing maintenance plans tailored to each client.",
      q6: "How can I request a quote?",
      a6: "Simply fill in the contact form on the website, send an email to contato{'@'}phandatechsolutions.com or talk to us on WhatsApp +258 85 93 88 333. We respond within 24 business hours.",
    },

    // ===== Privacy Policy =====
    privacyPage: {
      eyebrow: "Legal",
      title: "Privacy Policy",
      lastUpdated: "Last updated: December 2025",
      intro:
        "Phanda Tech Solutions values your privacy. This Policy describes how we collect, use, store and protect your personal data, in compliance with Law No. 12/2019 (Mozambique's Personal Data Protection Law) and the European Union's General Data Protection Regulation (GDPR), where applicable.",
      s1Title: "Data Controller",
      s1P1: "The controller of your data is Phanda Tech Solutions, headquartered at Maputo City, Zimpeto Neighborhood, Avenida de Moçambique, Number 565, Ground Floor.",
      s1P2: "For privacy-related questions, contact us at contato{'@'}phandatechsolutions.com.",
      s2Title: "Data We Collect",
      s2P1: "We collect only the data necessary to respond to your contact and provide our services:",
      s2L1: "Name and email address (via the contact form);",
      s2L2: "Phone number (when voluntarily provided);",
      s2L3: "Content of the message sent;",
      s2L4: "Technical browsing data (IP address, browser type, pages visited);",
      s2L5: "Anonymous usage data to improve the website.",
      s3Title: "Purposes of Processing",
      s3P1: "Your data is used to: respond to contact requests; provide contracted services; comply with legal obligations; and improve the website experience.",
      s3P2: "We do not use your data for marketing without your express consent.",
      s4Title: "Legal Bases",
      s4P1: "The processing of your data is based on:",
      s4L1: "Consent (to respond to the contact form);",
      s4L2: "Contract performance (where applicable);",
      s4L3: "Legitimate interest (website improvement and security);",
      s4L4: "Compliance with a legal obligation;",
      s4L5: "Consent for marketing communications.",
      s5Title: "Data Sharing",
      s5P1: "We do not sell or rent your data. We may share data with technical service providers (e.g., email and hosting services) strictly necessary for operation — always with confidentiality guarantees.",
      s5P2: "When required by law, we may disclose data to competent authorities.",
      s6Title: "Your Rights",
      s6P1: "Under Mozambican law and the GDPR, you have the right to:",
      s6L1: "Access your personal data;",
      s6L2: "Request rectification or deletion of data;",
      s6L3: "Object to processing or request its restriction;",
      s6L4: "Request data portability and withdraw consent at any time.",
      s7Title: "Security and Retention",
      s7P1: "We adopt appropriate technical and organizational measures to protect your data against unauthorized access, loss or alteration. We retain data only for as long as necessary for the purposes described or as required by law.",
      s8Title: "Changes and Contact",
      s8P1: "This Policy may be updated periodically. The date of the last update is indicated at the top. We recommend consulting it regularly.",
      s8P2: "To exercise your rights or clarify doubts, contact us at contato{'@'}phandatechsolutions.com.",
      contactNote: "For any questions about this Policy, contact us:",
    },

    // ===== Terms of Use =====
    termsPage: {
      eyebrow: "Legal",
      title: "Terms of Use",
      lastUpdated: "Last updated: December 2025",
      intro:
        "Welcome to the Phanda Tech Solutions website. By accessing and using this site, you accept these Terms of Use. If you do not agree, please do not use the site.",
      s1Title: "Purpose",
      s1P1: "This website aims to present Phanda Tech Solutions, its services and sectors of activity, and to facilitate contact with potential clients and partners.",
      s1P2: "Use of the site does not establish any contractual relationship between the user and Phanda Tech Solutions, unless expressly agreed.",
      s2Title: "Intellectual Property",
      s2P1: "All content on the site (texts, images, logos, design, code) is the property of Phanda Tech Solutions or its licensors and is protected by applicable law. Reproduction without prior written authorization is prohibited.",
      s3Title: "Permitted Use",
      s3P1: "The user agrees to use the site lawfully, refraining from any actions that may damage, overload or compromise the operation of the site or the security of third parties.",
      s4Title: "Limitation of Liability",
      s4P1: 'Phanda Tech Solutions makes efforts to keep information updated and correct, but does not guarantee the absence of errors or omissions. The site is provided "as is".',
      s4P2: "We are not responsible for damages resulting from the use or inability to use the site, except in cases provided by law.",
      s5Title: "Third-Party Links",
      s5P1: "The site may contain links to third-party websites. We do not control these sites and are not responsible for their content or privacy practices.",
      s6Title: "Applicable Law and Jurisdiction",
      s6P1: "These Terms are governed by Mozambican law. Any dispute will be submitted to the competent courts of Maputo, Mozambique.",
      s7Title: "Changes and Contact",
      s7P1: "We reserve the right to change these Terms at any time. The version in force is always the one published on this page. For questions, contact us at contato{'@'}phandatechsolutions.com.",
      contactNote: "For any questions about these Terms, contact us:",
    },

    // ===== 404 =====
    notFound: {
      title: "Page not found",
      text: "The page you are looking for does not exist or has been moved. But don't worry — we are here to help.",
      homeButton: "Back to home",
      faqButton: "View frequently asked questions",
    },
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

    // ===== Portafolio (home) =====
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
      visitProduct: "Visitar Producto",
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
          title: "PhandaEdu — Plataforma integrada para escuelas",
          resumo:
            "Gestión académica, financiera, comunicación y seguimiento de estudiantes en un solo lugar — en producción para escuelas en Mozambique.",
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
        risk: {
          title: "Phanda Riesgo — Evaluación de Riesgo Empresarial",
          resumo:
            "Diagnosticamos los riesgos empresariales con inteligencia artificial y recomendamos seguros adecuados para negocios en Mozambique.",
        },
        data: {
          title: "Dados Claros — Consulta inteligente para Empresas",
          resumo:
            "Transformamos los datos de su empresa en información accesible y estratégica — consulte, explore y obtenga insights en lenguaje natural, con IA.",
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

    // ===== Info de Contacto =====
    contactInfo: {
      addressTitle: "Dirección",
      address:
        "Ciudad de Maputo, Barrio de Zimpeto, Avenida de Moçambique, Número 565, Planta Baja",
      phoneTitle: "Teléfono / WhatsApp",
      hoursTitle: "Horario de Atención",
      hours: "Lun–Vie: 8h–18h · Sábado: 8h–13h · Chat 24/7",
    },

    // ===== Incubación =====
    incubation: {
      text: "Incubación ONIT TechnoPlus · con el patrocinio de la UNDP",
    },

    // ===== Alianzas =====
    partnership: {
      title: "Estamos abiertos a alianzas",
      description:
        "Buscamos organizaciones e instituciones que quieran modernizar sus procesos con nosotros. Crezcamos juntos.",
      cta: "Quiero ser socio",
    },

    // ===== Pie de página =====
    footerDescription:
      "Soluciones tecnológicas que modernizan los sectores esenciales de la economía.",
    footerLinksTitle: "Navegación",
    footerServicesTitle: "Sectores",
    footerContactTitle: "Contacto",
    footerPrivacy: "Política de Privacidad",
    footerTerms: "Términos de Uso",
    copyRight: "Phanda Tech Solutions. Todos los derechos reservados.",

    // ===== Página Sobre =====
    aboutPage: {
      eyebrow: "Sobre Nosotros",
      title: "Quiénes somos",
      subtitle:
        "Un equipo enfocado en mejorar los procesos de negocio de los sectores esenciales de su empresa, con tecnología fiable, segura y usable.",
      missionTitle: "Misión",
      missionText:
        "Simplificar procesos y ampliar el acceso a servicios esenciales mediante tecnología con impacto real.",
      visionTitle: "Visión",
      visionText:
        "Ser referencia en la transformación de procesos de negocio en sectores esenciales, con soluciones que combinan estrategia, tecnología y resultados concretos.",
      valuesTitle: "Valores",
      valuesText:
        "Fiabilidad, seguridad, usabilidad y compromiso con resultados concretos para nuestros socios.",
      ceoEyebrow: "Liderazgo",
      ceoName: "José Julai Ritsure",
      ceoRole: "CEO y Director General",
      ceoBio1:
        "Ingeniero de Software especializado en desarrollo backend e integración de sistemas, con sólida experiencia en Java, Spring Boot, Micronaut, Angular y Vue. Fuerte experiencia en el diseño de APIs RESTful, integraciones de sistemas y arquitecturas escalables.",
      ceoBio2:
        "Con experiencia en finanzas públicas, acción social, salud y seguros, lidera Phanda Tech Solutions con el compromiso de entregar soluciones que generan impacto real para los usuarios finales — con un fuerte enfoque en usabilidad, rendimiento y experiencia del usuario.",
      teamEyebrow: "Equipo",
      teamTitle: "Quién construye Phanda",
      teamSubtitle:
        "Un equipo dedicado, apasionado por la innovación y comprometido con la excelencia.",
      teamMember1Name: "[Nombre del Miembro 1]",
      teamMember1Role: "[Cargo]",
      teamMember2Name: "[Nombre del Miembro 2]",
      teamMember2Role: "[Cargo]",
      teamMember3Name: "[Nombre del Miembro 3]",
      teamMember3Role: "[Cargo]",
    },

    // ===== Página Portafolio (draft) =====
    portfolioPage: {
      eyebrow: "Portafolio",
      title: "Proyectos que ya están transformando sectores",
      subtitle:
        "Estamos construyendo nuestro portafolio con proyectos reales. Pronto compartiremos aquí los primeros casos.",
      draftTitle: "Portafolio en construcción",
      draftText:
        "Preferimos publicar casos de estudio cuando los resultados sean reales y medibles. Estamos trabajando lado a lado con organizaciones socias para garantizar que cada solución entregue el impacto prometido. Pronto, este espacio se llenará con historias reales de transformación.",
      ctaButton: "Quiero ser socio piloto",
      comingSoon: "Próximamente",
    },

    // ===== FAQ =====
    faqPage: {
      eyebrow: "Preguntas Frecuentes",
      title: "¿Tiene dudas? Nosotros respondemos.",
      subtitle:
        "Hemos reunido las preguntas más comunes sobre nuestros servicios, plazos y formas de trabajo.",
      ctaText: "¿No encontró la respuesta que buscaba?",
      ctaButton: "Hablemos",
      q1: "¿Qué servicios ofrece Phanda Tech Solutions?",
      a1: "Ofrecemos soluciones digitales para organizaciones en Salud, Educación, Industria y Negocios — incluyendo desarrollo web y móvil, sistemas a medida, consultoría en TI, infraestructura de red, alojamiento, capacitación en TIC y suministro de equipos.",
      q2: "¿Trabajan solo en Mozambique?",
      a2: "Nuestra base está en Mozambique, pero trabajamos de forma remota con clientes en cualquier ubicación.",
      q3: "¿Cuánto tiempo tarda un proyecto?",
      a3: "Depende de la complejidad. Un sitio institucional puede tardar 2–4 semanas; una plataforma a medida puede tardar 2–6 meses. Tras una conversación inicial, presentamos una propuesta con plazos concretos.",
      q4: "¿Cómo funciona el proceso de trabajo?",
      a4: "Comenzamos con una reunión de descubrimiento para entender el desafío, seguida de una propuesta técnica y comercial. Luego trabajamos en ciclos cortos con entregas frecuentes y validación continua.",
      q5: "¿Ofrecen soporte después de la entrega?",
      a5: "Sí. Todos los proyectos incluyen un período de garantía y soporte. También tenemos planes de mantenimiento continuo adaptados a cada cliente.",
      q6: "¿Cómo puedo pedir un presupuesto?",
      a6: "Basta con rellenar el formulario de contacto en el sitio, enviar un email a contato{'@'}phandatechsolutions.com o hablar con nosotros por WhatsApp +258 85 93 88 333. Respondemos en menos de 24 horas hábiles.",
    },

    // ===== Política de Privacidad =====
    privacyPage: {
      eyebrow: "Legal",
      title: "Política de Privacidad",
      lastUpdated: "Última actualización: Diciembre de 2025",
      intro:
        "Phanda Tech Solutions valora su privacidad. Esta Política describe cómo recopilamos, usamos, almacenamos y protegemos sus datos personales, en cumplimiento de la Ley n.º 12/2019 (Ley de Protección de Datos Personales de Mozambique) y el Reglamento General de Protección de Datos (RGPD) de la Unión Europea, cuando sea aplicable.",
      s1Title: "Responsable del Tratamiento",
      s1P1: "El responsable del tratamiento de sus datos es Phanda Tech Solutions, con sede en Ciudad de Maputo, Barrio de Zimpeto, Avenida de Moçambique, Número 565, Planta Baja.",
      s1P2: "Para cuestiones relacionadas con privacidad, contáctenos en contato{'@'}phandatechsolutions.com.",
      s2Title: "Datos que Recopilamos",
      s2P1: "Recopilamos solo los datos necesarios para responder a su contacto y prestar nuestros servicios:",
      s2L1: "Nombre y dirección de email (a través del formulario de contacto);",
      s2L2: "Número de teléfono (cuando se proporciona voluntariamente);",
      s2L3: "Contenido del mensaje enviado;",
      s2L4: "Datos técnicos de navegación (dirección IP, tipo de navegador, páginas visitadas);",
      s2L5: "Datos de uso anónimos para mejorar el sitio.",
      s3Title: "Finalidades del Tratamiento",
      s3P1: "Sus datos se utilizan para: responder a solicitudes de contacto; prestar servicios contratados; cumplir obligaciones legales; y mejorar la experiencia en el sitio.",
      s3P2: "No utilizamos sus datos para marketing sin su consentimiento expreso.",
      s4Title: "Bases Legales",
      s4P1: "El tratamiento de sus datos se basa en:",
      s4L1: "Consentimiento (para responder al formulario de contacto);",
      s4L2: "Ejecución de contrato (cuando sea aplicable);",
      s4L3: "Interés legítimo (mejora del sitio y seguridad);",
      s4L4: "Cumplimiento de obligación legal;",
      s4L5: "Consentimiento para comunicaciones de marketing.",
      s5Title: "Compartición de Datos",
      s5P1: "No vendemos ni alquilamos sus datos. Podemos compartir datos con proveedores de servicios técnicos (por ejemplo, servicios de email y alojamiento) estrictamente necesarios para la operación — siempre con garantías de confidencialidad.",
      s5P2: "Cuando lo exija la ley, podemos divulgar datos a las autoridades competentes.",
      s6Title: "Sus Derechos",
      s6P1: "En virtud de la ley mozambiqueña y del RGPD, tiene derecho a:",
      s6L1: "Acceder a sus datos personales;",
      s6L2: "Solicitar la rectificación o eliminación de los datos;",
      s6L3: "Oponerse al tratamiento o solicitar su limitación;",
      s6L4: "Solicitar la portabilidad de los datos y retirar el consentimiento en cualquier momento.",
      s7Title: "Seguridad y Conservación",
      s7P1: "Adoptamos medidas técnicas y organizativas adecuadas para proteger sus datos contra acceso no autorizado, pérdida o alteración. Conservamos los datos solo durante el tiempo necesario para las finalidades descritas o según lo exija la ley.",
      s8Title: "Cambios y Contacto",
      s8P1: "Esta Política puede actualizarse periódicamente. La fecha de la última actualización se indica en la parte superior. Recomendamos su consulta regular.",
      s8P2: "Para ejercer sus derechos o aclarar dudas, contáctenos en contato{'@'}phandatechsolutions.com.",
      contactNote: "Para cualquier cuestión sobre esta Política, contáctenos:",
    },

    // ===== Términos de Uso =====
    termsPage: {
      eyebrow: "Legal",
      title: "Términos de Uso",
      lastUpdated: "Última actualización: Diciembre de 2025",
      intro:
        "Bienvenido al sitio de Phanda Tech Solutions. Al acceder y utilizar este sitio, acepta los presentes Términos de Uso. Si no está de acuerdo, le pedimos que no utilice el sitio.",
      s1Title: "Objeto",
      s1P1: "Este sitio tiene como objetivo presentar Phanda Tech Solutions, sus servicios y sectores de actuación, y facilitar el contacto con potenciales clientes y socios.",
      s1P2: "El uso del sitio no establece ninguna relación contractual entre el usuario y Phanda Tech Solutions, salvo cuando se acuerde expresamente.",
      s2Title: "Propiedad Intelectual",
      s2P1: "Todos los contenidos del sitio (textos, imágenes, logotipos, diseño, código) son propiedad de Phanda Tech Solutions o de sus licenciantes y están protegidos por la legislación aplicable. Se prohíbe la reproducción sin autorización previa por escrito.",
      s3Title: "Uso Permitido",
      s3P1: "El usuario se compromete a utilizar el sitio de forma lícita, no realizando acciones que puedan dañar, sobrecargar o comprometer el funcionamiento del sitio o la seguridad de terceros.",
      s4Title: "Limitación de Responsabilidad",
      s4P1: 'Phanda Tech Solutions hace esfuerzos para mantener la información actualizada y correcta, pero no garantiza la ausencia de errores u omisiones. El sitio se proporciona "tal cual".',
      s4P2: "No nos responsabilizamos por daños resultantes del uso o imposibilidad de uso del sitio, salvo en los casos previstos por la ley.",
      s5Title: "Enlaces a Terceros",
      s5P1: "El sitio puede contener enlaces a sitios de terceros. No controlamos esos sitios y no nos responsabilizamos por su contenido o prácticas de privacidad.",
      s6Title: "Ley Aplicable y Jurisdicción",
      s6P1: "Los presentes Términos se rigen por la ley mozambiqueña. Cualquier litigio se someterá a los tribunales competentes de Maputo, Mozambique.",
      s7Title: "Cambios y Contacto",
      s7P1: "Nos reservamos el derecho de modificar estos Términos en cualquier momento. La versión vigente es siempre la publicada en esta página. Para cuestiones, contáctenos en contato{'@'}phandatechsolutions.com.",
      contactNote: "Para cualquier cuestión sobre estos Términos, contáctenos:",
    },

    // ===== 404 =====
    notFound: {
      title: "Página no encontrada",
      text: "La página que busca no existe o ha sido movida. Pero no se preocupe — estamos aquí para ayudar.",
      homeButton: "Volver al inicio",
      faqButton: "Ver preguntas frecuentes",
    },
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

    // ===== Portfolio (home) =====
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
      visitProduct: "Voir le Produit",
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
          title: "PhandaEdu — Plateforme intégrée pour les écoles",
          resumo:
            "Gestion académique, financière, communication et suivi des étudiants en un seul endroit — en production pour les écoles au Mozambique.",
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
        risk: {
          title: "Phanda Risque — Évaluation des Risques d'Entreprise",
          resumo:
            "Nous diagnostiquons les risques d'entreprise avec l'intelligence artificielle et recommandons des assurances adaptées aux entreprises au Mozambique.",
        },
        data: {
          title: "Dados Claros — Requête intelligente pour les Entreprises",
          resumo:
            "Nous transformons les données de votre entreprise en informations accessibles et stratégiques — consultez, explorez et obtenez des insights en langage naturel, avec l'IA.",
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

    // ===== Coordonnées =====
    contactInfo: {
      addressTitle: "Adresse",
      address:
        "Ville de Maputo, Quartier de Zimpeto, Avenida de Moçambique, Numéro 565, Rez-de-chaussée",
      phoneTitle: "Téléphone / WhatsApp",
      hoursTitle: "Horaires d'Ouverture",
      hours: "Lun–Ven : 8h–18h · Samedi : 8h–13h · Chat 24/7",
    },

    // ===== Incubation =====
    incubation: {
      text: "Incubation ONIT TechnoPlus · avec le parrainage du PNUD",
    },

    // ===== Partenariats =====
    partnership: {
      title: "Nous sommes ouverts aux partenariats",
      description:
        "Nous recherchons des organisations et institutions qui souhaitent moderniser leurs processus avec nous. Grandissons ensemble.",
      cta: "Devenir partenaire",
    },

    // ===== Pied de page =====
    footerDescription:
      "Des solutions technologiques qui modernisent les secteurs essentiels de l'économie.",
    footerLinksTitle: "Navigation",
    footerServicesTitle: "Secteurs",
    footerContactTitle: "Contact",
    footerPrivacy: "Politique de Confidentialité",
    footerTerms: "Conditions d'Utilisation",
    copyRight: "Phanda Tech Solutions. Tous droits réservés.",

    // ===== Page À Propos =====
    aboutPage: {
      eyebrow: "À Propos",
      title: "Qui sommes-nous",
      subtitle:
        "Une équipe axée sur l'amélioration des processus métier des secteurs essentiels de votre entreprise, avec une technologie fiable, sécurisée et facile à utiliser.",
      missionTitle: "Mission",
      missionText:
        "Simplifier les processus et élargir l'accès aux services essentiels grâce à une technologie à impact réel.",
      visionTitle: "Vision",
      visionText:
        "Être une référence dans la transformation des processus métier des secteurs essentiels, avec des solutions qui allient stratégie, technologie et résultats concrets.",
      valuesTitle: "Valeurs",
      valuesText:
        "Fiabilité, sécurité, facilité d'utilisation et engagement envers des résultats concrets pour nos partenaires.",
      ceoEyebrow: "Direction",
      ceoName: "José Julai Ritsure",
      ceoRole: "PDG et Directeur Général",
      ceoBio1:
        "Ingénieur logiciel spécialisé dans le développement backend et l'intégration de systèmes, avec une solide expérience en Java, Spring Boot, Micronaut, Angular et Vue. Forte expertise dans la conception d'API RESTful, l'intégration de systèmes et les architectures évolutives.",
      ceoBio2:
        "Fort d'une expérience dans les finances publiques, l'action sociale, la santé et l'assurance, il dirige Phanda Tech Solutions avec l'engagement de livrer des solutions qui génèrent un impact réel pour les utilisateurs finaux — avec un fort accent sur la facilité d'utilisation, la performance et l'expérience utilisateur.",
      teamEyebrow: "Équipe",
      teamTitle: "Qui construit Phanda",
      teamSubtitle:
        "Une équipe dédiée, passionnée par l'innovation et engagée envers l'excellence.",
      teamMember1Name: "[Nom du Membre 1]",
      teamMember1Role: "[Poste]",
      teamMember2Name: "[Nom du Membre 2]",
      teamMember2Role: "[Poste]",
      teamMember3Name: "[Nom du Membre 3]",
      teamMember3Role: "[Poste]",
    },

    // ===== Page Portfolio (draft) =====
    portfolioPage: {
      eyebrow: "Portfolio",
      title: "Des projets qui transforment déjà des secteurs",
      subtitle:
        "Nous construisons notre portfolio avec des projets réels. Bientôt, nous partagerons ici les premiers cas.",
      draftTitle: "Portfolio en construction",
      draftText:
        "Nous préférons publier des études de cas lorsque les résultats sont réels et mesurables. Nous travaillons aux côtés d'organisations partenaires pour garantir que chaque solution délivre l'impact promis. Bientôt, cet espace sera rempli d'histoires réelles de transformation.",
      ctaButton: "Devenir partenaire pilote",
      comingSoon: "Bientôt disponible",
    },

    // ===== FAQ =====
    faqPage: {
      eyebrow: "Questions Fréquentes",
      title: "Des questions ? Nous avons des réponses.",
      subtitle:
        "Nous avons rassemblé les questions les plus courantes sur nos services, délais et méthodes de travail.",
      ctaText: "Vous n'avez pas trouvé la réponse que vous cherchiez ?",
      ctaButton: "Parlons-en",
      q1: "Quels services propose Phanda Tech Solutions ?",
      a1: "Nous proposons des solutions numériques pour les organisations dans la Santé, l'Éducation, l'Industrie et les Affaires — notamment le développement web et mobile, les systèmes sur mesure, le conseil en TI, l'infrastructure réseau, l'hébergement, la formation en TIC et la fourniture d'équipements.",
      q2: "Travaillez-vous uniquement au Mozambique ?",
      a2: "Notre base est à Mozambique, mais nous travaillons à distance avec des clients partout dans le monde.",
      q3: "Combien de temps prend un projet ?",
      a3: "Cela dépend de la complexité. Un site institutionnel peut prendre 2 à 4 semaines ; une plateforme sur mesure peut prendre 2 à 6 mois. Après une première conversation, nous présentons une proposition avec des délais concrets.",
      q4: "Comment fonctionne votre processus de travail ?",
      a4: "Nous commençons par une réunion de découverte pour comprendre le défi, suivie d'une proposition technique et commerciale. Ensuite, nous travaillons en cycles courts avec des livraisons fréquentes et une validation continue.",
      q5: "Proposez-vous un support après la livraison ?",
      a5: "Oui. Tous les projets incluent une période de garantie et de support. Nous proposons également des plans de maintenance continue adaptés à chaque client.",
      q6: "Comment puis-je demander un devis ?",
      a6: "Il suffit de remplir le formulaire de contact sur le site, d'envoyer un email à contato{'@'}phandatechsolutions.com ou de nous parler sur WhatsApp +258 85 93 88 333. Nous répondons sous 24 heures ouvrables.",
    },

    // ===== Politique de Confidentialité =====
    privacyPage: {
      eyebrow: "Légal",
      title: "Politique de Confidentialité",
      lastUpdated: "Dernière mise à jour : Décembre 2025",
      intro:
        "Phanda Tech Solutions accorde une grande importance à votre vie privée. Cette Politique décrit comment nous collectons, utilisons, stockons et protégeons vos données personnelles, conformément à la Loi n° 12/2019 (Loi sur la Protection des Données Personnelles du Mozambique) et au Règlement Général sur la Protection des Données (RGPD) de l'Union Européenne, le cas échéant.",
      s1Title: "Responsable du Traitement",
      s1P1: "Le responsable du traitement de vos données est Phanda Tech Solutions, dont le siège est situé à Ville de Maputo, Quartier de Zimpeto, Avenida de Moçambique, Numéro 565, Rez-de-chaussée.",
      s1P2: "Pour toute question relative à la confidentialité, contactez-nous à contato{'@'}phandatechsolutions.com.",
      s2Title: "Données Collectées",
      s2P1: "Nous collectons uniquement les données nécessaires pour répondre à votre contact et fournir nos services :",
      s2L1: "Nom et adresse email (via le formulaire de contact) ;",
      s2L2: "Numéro de téléphone (lorsqu'il est fourni volontairement) ;",
      s2L3: "Contenu du message envoyé ;",
      s2L4: "Données techniques de navigation (adresse IP, type de navigateur, pages visitées) ;",
      s2L5: "Données d'utilisation anonymes pour améliorer le site.",
      s3Title: "Finalités du Traitement",
      s3P1: "Vos données sont utilisées pour : répondre aux demandes de contact ; fournir les services contractés ; respecter les obligations légales ; et améliorer l'expérience sur le site.",
      s3P2: "Nous n'utilisons pas vos données à des fins de marketing sans votre consentement exprès.",
      s4Title: "Bases Légales",
      s4P1: "Le traitement de vos données repose sur :",
      s4L1: "Le consentement (pour répondre au formulaire de contact) ;",
      s4L2: "L'exécution d'un contrat (le cas échéant) ;",
      s4L3: "L'intérêt légitime (amélioration du site et sécurité) ;",
      s4L4: "Le respect d'une obligation légale ;",
      s4L5: "Le consentement pour les communications marketing.",
      s5Title: "Partage des Données",
      s5P1: "Nous ne vendons ni ne louons vos données. Nous pouvons partager des données avec des prestataires de services techniques (par exemple, services d'email et d'hébergement) strictement nécessaires à l'exploitation — toujours avec des garanties de confidentialité.",
      s5P2: "Lorsque la loi l'exige, nous pouvons divulguer des données aux autorités compétentes.",
      s6Title: "Vos Droits",
      s6P1: "Conformément à la loi mozambicaine et au RGPD, vous avez le droit de :",
      s6L1: "Accéder à vos données personnelles ;",
      s6L2: "Demander la rectification ou la suppression des données ;",
      s6L3: "Vous opposer au traitement ou demander sa limitation ;",
      s6L4: "Demander la portabilité des données et retirer votre consentement à tout moment.",
      s7Title: "Sécurité et Conservation",
      s7P1: "Nous adoptons des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, perte ou altération. Nous conservons les données uniquement pendant la durée nécessaire aux finalités décrites ou conformément à la loi.",
      s8Title: "Modifications et Contact",
      s8P1: "Cette Politique peut être mise à jour périodiquement. La date de la dernière mise à jour est indiquée en haut. Nous recommandons de la consulter régulièrement.",
      s8P2: "Pour exercer vos droits ou clarifier des doutes, contactez-nous à contato{'@'}phandatechsolutions.com.",
      contactNote:
        "Pour toute question concernant cette Politique, contactez-nous :",
    },

    // ===== Conditions d'Utilisation =====
    termsPage: {
      eyebrow: "Légal",
      title: "Conditions d'Utilisation",
      lastUpdated: "Dernière mise à jour : Décembre 2025",
      intro:
        "Bienvenue sur le site de Phanda Tech Solutions. En accédant et en utilisant ce site, vous acceptez les présentes Conditions d'Utilisation. Si vous n'êtes pas d'accord, veuillez ne pas utiliser le site.",
      s1Title: "Objet",
      s1P1: "Ce site a pour objectif de présenter Phanda Tech Solutions, ses services et secteurs d'activité, et de faciliter le contact avec des clients et partenaires potentiels.",
      s1P2: "L'utilisation du site n'établit aucune relation contractuelle entre l'utilisateur et Phanda Tech Solutions, sauf accord exprès.",
      s2Title: "Propriété Intellectuelle",
      s2P1: "Tous les contenus du site (textos, images, logos, design, code) sont la propriété de Phanda Tech Solutions ou de ses concédants et sont protégés par la législation applicable. La reproduction sans autorisation écrite préalable est interdite.",
      s3Title: "Utilisation Autorisée",
      s3P1: "L'utilisateur s'engage à utiliser le site de manière licite, en s'abstenant de toute action susceptible d'endommager, de surcharger ou de compromettre le fonctionnement du site ou la sécurité de tiers.",
      s4Title: "Limitation de Responsabilité",
      s4P1: "Phanda Tech Solutions s'efforce de maintenir les informations à jour et correctes, mais ne garantit pas l'absence d'erreurs ou d'omissions. Le site est fourni \"tel quel\".",
      s4P2: "Nous ne sommes pas responsables des dommages résultant de l'utilisation ou de l'impossibilité d'utiliser le site, sauf dans les cas prévus par la loi.",
      s5Title: "Liens vers des Tiers",
      s5P1: "Le site peut contenir des liens vers des sites tiers. Nous ne contrôlons pas ces sites et ne sommes pas responsables de leur contenu ou de leurs pratiques de confidentialité.",
      s6Title: "Droit Applicable et Juridiction",
      s6P1: "Les présentes Conditions sont régies par le droit mozambicain. Tout litige sera soumis aux tribunaux compétents de Maputo, Mozambique.",
      s7Title: "Modifications et Contact",
      s7P1: "Nous nous réservons le droit de modifier ces Conditions à tout moment. La version en vigueur est toujours celle publiée sur cette page. Pour toute question, contactez-nous à contato{'@'}phandatechsolutions.com.",
      contactNote:
        "Pour toute question concernant ces Conditions, contactez-nous :",
    },

    // ===== 404 =====
    notFound: {
      title: "Page introuvable",
      text: "La page que vous recherchez n'existe pas ou a été déplacée. Mais ne vous inquiétez pas — nous sommes là pour vous aider.",
      homeButton: "Retour à l'accueil",
      faqButton: "Voir les questions fréquentes",
    },
  },
};

const i18n = createI18n({
  locale: "pt",
  fallbackLocale: "en",
  legacy: false,
  messages,
});

export default i18n;
