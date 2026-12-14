export type Locale = "en" | "pt-BR";

export interface LocalizedText {
  en: string;
  "pt-BR": string;
}

export interface UiDictionary {
  skipToContent: string;
  nav: {
    ariaLabel: string;
    projects: string;
    experience: string;
    stack: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  theme: {
    switchToDark: string;
    switchToLight: string;
  };
  language: {
    groupLabel: string;
    switchToEn: string;
    switchToPt: string;
  };
  hero: {
    availabilityBadge: string;
    greeting: string;
    role: string;
    tagline: string;
    ctaProjects: string;
    ctaCv: string;
    avatarAlt: string;
    avatarCaption: string;
    avatarFunTip: string;
  };
  about: {
    heading: string;
    summary: string;
    locationLabel: string;
    roleLabel: string;
    educationLabel: string;
    englishBadgeTitle: string;
    englishBadgeSub: string;
    englishVerifyCta: string;
  };
  projects: {
    heading: string;
    subtitle: string;
    liveDemo: string;
    sourceCode: string;
    caseStudyBadge: string;
    researchBadge: string;
    openSourceBadge: string;
  };
  experience: {
    heading: string;
    subtitle: string;
    workHeading: string;
    educationHeading: string;
  };
  stack: {
    heading: string;
    subtitle: string;
  };
  footer: {
    heading: string;
    subtitle: string;
    copyEmail: string;
    emailCopied: string;
    emailCopyFailed: string;
    downloadCv: string;
    builtIn: string;
    aiAttribution: string;
    rights: string;
    linksAriaLabel: string;
  };
}

export const dictionary: Record<Locale, UiDictionary> = {
  en: {
    skipToContent: "Skip to main content",
    nav: {
      ariaLabel: "Primary",
      projects: "Projects",
      experience: "Experience",
      stack: "Stack",
      contact: "Contact",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    theme: {
      switchToDark: "Switch to dark theme",
      switchToLight: "Switch to light theme",
    },
    language: {
      groupLabel: "Language selector",
      switchToEn: "Switch language to English",
      switchToPt: "Mudar idioma para Português (Brasil)",
    },
    hero: {
      availabilityBadge: "Florianópolis, Brazil · Software Engineer",
      greeting: "Hi, I'm Arthur Cavalcanti",
      role: "Software Engineer",
      tagline:
        "Building clean, resilient full-stack web products with Next.js, TypeScript, and Python — backed by a Computer Science degree and applied research in Linux security and AI.",
      ctaProjects: "View Projects",
      ctaCv: "Download CV",
      avatarAlt:
        "Stylized 3D clay character of Arthur wearing glasses, working at a laptop while drinking chimarrão",
      avatarCaption: "Powered by TypeScript & chimarrão",
      avatarFunTip: "Click for a sip of chimarrão",
    },
    about: {
      heading: "About",
      summary:
        "I'm a low-profile Software Engineer based in Florianópolis, SC. Currently building and evolving the TuristaFácil web platform end-to-end, with a Computer Science background from UDESC focused on empirical software engineering, Linux package security, and AI research.",
      locationLabel: "Based in",
      roleLabel: "Currently at",
      educationLabel: "Education",
      englishBadgeTitle: "Duolingo English Test",
      englishBadgeSub: "Verified English Proficiency Certificate (B2+)",
      englishVerifyCta: "Verify certificate",
    },
    projects: {
      heading: "Featured Projects",
      subtitle: "Selected production work, open-source builds, and empirical research.",
      liveDemo: "Live demo",
      sourceCode: "Source code",
      caseStudyBadge: "Production",
      researchBadge: "Research & Security",
      openSourceBadge: "Open Source",
    },
    experience: {
      heading: "Experience & Education",
      subtitle: "Where I've shipped software, taught, and researched.",
      workHeading: "Experience",
      educationHeading: "Education & Research",
    },
    stack: {
      heading: "Core Stack",
      subtitle: "Technologies I use regularly in production and research.",
    },
    footer: {
      heading: "Let's connect",
      subtitle: "Open to thoughtful conversations on software engineering, web architecture, and AI.",
      copyEmail: "Copy email",
      emailCopied: "Email copied to clipboard",
      emailCopyFailed: "Could not copy automatically. Email: arthurh.c@hotmail.com",
      downloadCv: "Download CV (PDF)",
      builtIn: "Built with Next.js, TypeScript & chimarrão in Florianópolis, Brazil.",
      aiAttribution:
        "Concept & direction by Arthur Cavalcanti (Stuepp) — site fully designed and coded by Antigravity AI.",
      rights: "Arthur Henrique Cavalcanti (Stuepp)",
      linksAriaLabel: "External profiles and credentials",
    },
  },
  "pt-BR": {
    skipToContent: "Ir para o conteúdo principal",
    nav: {
      ariaLabel: "Navegação principal",
      projects: "Projetos",
      experience: "Experiência",
      stack: "Stack",
      contact: "Contato",
      openMenu: "Abrir menu de navegação",
      closeMenu: "Fechar menu de navegação",
    },
    theme: {
      switchToDark: "Alternar para tema escuro",
      switchToLight: "Alternar para tema claro",
    },
    language: {
      groupLabel: "Seletor de idioma",
      switchToEn: "Switch language to English",
      switchToPt: "Mudar idioma para Português (Brasil)",
    },
    hero: {
      availabilityBadge: "Florianópolis, SC · Engenheiro de Software",
      greeting: "Olá, sou Arthur Cavalcanti",
      role: "Engenheiro de Software",
      tagline:
        "Construo aplicações web full-stack limpas e escaláveis com Next.js, TypeScript e Python — combinando engenharia em produção com base em Ciência da Computação, segurança Linux e pesquisa em IA.",
      ctaProjects: "Ver Projetos",
      ctaCv: "Baixar CV",
      avatarAlt:
        "Personagem 3D estilizado em argila do Arthur usando óculos, trabalhando em um notebook enquanto toma chimarrão",
      avatarCaption: "Movido a TypeScript e chimarrão",
      avatarFunTip: "Clique para um gole de chimarrão",
    },
    about: {
      heading: "Sobre",
      summary:
        "Sou Engenheiro de Software em Florianópolis, SC, focado no essencial. Hoje lidero a evolução ponta a ponta da plataforma web da TuristaFácil, com formação em Ciência da Computação pela UDESC e foco em engenharia de software empírica, segurança de pacotes Linux e pesquisa em IA.",
      locationLabel: "Baseado em",
      roleLabel: "Atualmente em",
      educationLabel: "Formação",
      englishBadgeTitle: "Duolingo English Test",
      englishBadgeSub: "Certificado Verificado de Proficiência em Inglês (B2+)",
      englishVerifyCta: "Verificar certificado",
    },
    projects: {
      heading: "Projetos em Destaque",
      subtitle: "Seleção de entregas em produção, projetos open-source e pesquisa empírica.",
      liveDemo: "Acessar demo",
      sourceCode: "Código-fonte",
      caseStudyBadge: "Produção",
      researchBadge: "Pesquisa & Segurança",
      openSourceBadge: "Open Source",
    },
    experience: {
      heading: "Experiência & Formação",
      subtitle: "Onde construí software, atuei como tutor e desenvolvi pesquisa.",
      workHeading: "Experiência",
      educationHeading: "Formação & Pesquisa",
    },
    stack: {
      heading: "Stack Principal",
      subtitle: "Ferramentas que utilizo no dia a dia em produção e pesquisa.",
    },
    footer: {
      heading: "Vamos conversar",
      subtitle: "Aberto a boas conversas sobre engenharia de software, arquitetura web e IA.",
      copyEmail: "Copiar e-mail",
      emailCopied: "E-mail copiado para a área de transferência",
      emailCopyFailed: "Não foi possível copiar automaticamente. E-mail: arthurh.c@hotmail.com",
      downloadCv: "Baixar CV (PDF)",
      builtIn: "Feito com Next.js, TypeScript e chimarrão em Florianópolis, Brasil.",
      aiAttribution:
        "Idealizado por Arthur Cavalcanti (Stuepp) — site projetado e implementado integralmente pela IA Antigravity.",
      rights: "Arthur Henrique Cavalcanti (Stuepp)",
      linksAriaLabel: "Perfis externos e credenciais",
    },
  },
};
