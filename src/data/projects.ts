import type { LocalizedText } from "./i18n";

export type ProjectCategory = "production" | "open-source" | "research";

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: ProjectCategory;
  period: LocalizedText;
  summary: LocalizedText;
  impact: LocalizedText;
  stack: string[];
  liveUrl?: string;
  liveLabel?: LocalizedText;
  repoUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "turistafacil",
    title: {
      en: "TuristaFácil Web Platform",
      "pt-BR": "Plataforma Web TuristaFácil",
    },
    category: "production",
    period: {
      en: "2025 – Present",
      "pt-BR": "2025 – Atual",
    },
    summary: {
      en: "Greenfield tourism web platform architected and built from scratch, leading the transition from low-code tooling to custom production software.",
      "pt-BR":
        "Plataforma web de turismo arquitetada e construída do zero, conduzindo a transição de soluções low-code para software próprio em produção.",
    },
    impact: {
      en: "End-to-end ownership of UI/UX, Firestore data modeling, and continuous production releases.",
      "pt-BR":
        "Atuação ponta a ponta em UI/UX, modelagem de dados no Firestore e entregas contínuas em produção.",
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase"],
  },
  {
    id: "linux-package-signing",
    title: {
      en: "Linux Package Signing Security Study",
      "pt-BR": "Estudo Empírico de Assinatura de Pacotes Linux",
    },
    category: "research",
    period: {
      en: "2025 – 2026",
      "pt-BR": "2025 – 2026",
    },
    summary: {
      en: "Undergraduate thesis (9.0/10.0) evaluating real-world cryptographic signing practices across open-source RPM and Linux package ecosystems.",
      "pt-BR":
        "TCC (nota 9.0/10.0) avaliando práticas reais de assinatura criptográfica em ecossistemas open-source de pacotes RPM e Linux.",
    },
    impact: {
      en: "Automated auditing pipeline in Python analyzing RPM metadata, key algorithms, and supply-chain hygiene.",
      "pt-BR":
        "Pipeline automatizado em Python analisando metadados RPM, algoritmos de chave e higiene da cadeia de suprimentos.",
    },
    stack: ["Python", "Linux / RPM", "Empirical SE", "Systems Security"],
    repoUrl: "https://github.com/Stuepp/Analisando-Pacotes-RPM",
  },
  {
    id: "typing-speed-test",
    title: {
      en: "Typing Speed Test",
      "pt-BR": "Typing Speed Test",
    },
    category: "open-source",
    period: {
      en: "2025",
      "pt-BR": "2025",
    },
    summary: {
      en: "Interactive typing speed benchmark built with modern React and TypeScript, featuring real-time WPM, accuracy tracking, and responsive layout.",
      "pt-BR":
        "Aplicação interativa de teste de digitação feita em React e TypeScript, com métricas em tempo real de PPM, precisão e layout responsivo.",
    },
    impact: {
      en: "Zero-friction browser experience deployed live on Vercel with clean state management.",
      "pt-BR":
        "Experiência fluida no navegador publicada em produção na Vercel com gerenciamento de estado limpo.",
    },
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    liveUrl: "https://typing-speed-test-kohl-psi.vercel.app/",
    repoUrl: "https://github.com/Stuepp/Typing-Speed-Test",
  },
  {
    id: "ai-team-formation-review",
    title: {
      en: "AI & Team Formation Umbrella Review",
      "pt-BR": "Revisão Guarda-Chuva: IA e Formação de Equipes",
    },
    category: "research",
    period: {
      en: "2025 – 2026",
      "pt-BR": "2025 – 2026",
    },
    summary: {
      en: "Co-authored tertiary study following PRISMA 2020 guidelines, synthesizing 8 secondary studies and 671 primary studies on AI-driven team formation.",
      "pt-BR":
        "Coautoria de estudo terciário seguindo PRISMA 2020, sintetizando 8 revisões secundárias e 671 estudos primários sobre IA na formação de equipes.",
    },
    impact: {
      en: "Mapped gaps in algorithmic bias, ethics, and human factors across optimization and ML methods.",
      "pt-BR":
        "Mapeamento de lacunas em viés algorítmico, ética e fatores humanos em métodos de otimização e ML.",
    },
    stack: ["AI Research", "PRISMA 2020", "Data Synthesis", "LaTeX"],
    liveUrl: "https://orcid.org/0009-0003-4386-5899",
    liveLabel: {
      en: "ORCID Profile",
      "pt-BR": "Perfil ORCID",
    },
  },
];
