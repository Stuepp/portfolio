import type { LocalizedText } from "./i18n";

export interface TimelineEntry {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  highlights: LocalizedText[];
}

export const workExperience: TimelineEntry[] = [
  {
    id: "turistafacil-swe",
    role: {
      en: "Software Engineer",
      "pt-BR": "Engenheiro de Software",
    },
    organization: {
      en: "TuristaFácil",
      "pt-BR": "TuristaFácil",
    },
    location: {
      en: "Remote",
      "pt-BR": "Remoto",
    },
    period: {
      en: "Sep 2026 – Present",
      "pt-BR": "Set 2026 – Atual",
    },
    highlights: [
      {
        en: "Own end-to-end architecture, feature delivery, and production reliability for the Next.js, TypeScript, and Firebase web platform.",
        "pt-BR":
          "Responsável pela arquitetura ponta a ponta, novas funcionalidades e confiabilidade em produção da plataforma em Next.js, TypeScript e Firebase.",
      },
      {
        en: "Continuously evolve UI/UX, Firestore data models, and core user journeys for scalability and conversion.",
        "pt-BR":
          "Evolução contínua de UI/UX, modelagem no Firestore e jornadas críticas com foco em escala e conversão.",
      },
    ],
  },
  {
    id: "turistafacil-intern",
    role: {
      en: "Full-Stack Developer Intern",
      "pt-BR": "Estagiário Desenvolvedor Full-Stack",
    },
    organization: {
      en: "TuristaFácil (via DOMO Soluções em Tecnologia)",
      "pt-BR": "TuristaFácil (via DOMO Soluções em Tecnologia)",
    },
    location: {
      en: "Joinville, SC (Hybrid)",
      "pt-BR": "Joinville, SC (Híbrido)",
    },
    period: {
      en: "Dec 2025 – Sep 2026",
      "pt-BR": "Dez 2025 – Set 2026",
    },
    highlights: [
      {
        en: "Architected and built a greenfield web platform from scratch with Next.js, React, TypeScript, Tailwind CSS, and Cloud Firestore.",
        "pt-BR":
          "Arquitetou e construiu do zero a nova plataforma web com Next.js, React, TypeScript, Tailwind CSS e Cloud Firestore.",
      },
      {
        en: "Established Git/GitHub workflows, database schemas, and end-to-end front-end/back-end integrations.",
        "pt-BR":
          "Estruturou fluxos de Git/GitHub, esquemas de banco de dados e integrações completas entre front-end e back-end.",
      },
    ],
  },
  {
    id: "udesc-lab",
    role: {
      en: "Laboratory Assistant & Academic Peer Tutor",
      "pt-BR": "Bolsista de Laboratório & Tutor Acadêmico",
    },
    organization: {
      en: "UDESC — Dept. of Computer Science",
      "pt-BR": "UDESC — Depto. de Ciência da Computação",
    },
    location: {
      en: "Joinville, SC",
      "pt-BR": "Joinville, SC",
    },
    period: {
      en: "Feb 2020 – Aug 2025",
      "pt-BR": "Fev 2020 – Ago 2025",
    },
    highlights: [
      {
        en: "Built a Python/Django web platform to manage lab resources and automate room and equipment reservations.",
        "pt-BR":
          "Desenvolveu plataforma web em Python/Django para gestão de recursos e automação de reservas de salas e equipamentos.",
      },
      {
        en: "Mentored incoming CS students, organized alumni career roundtables, and spoke at Colóquio da Computação (2025).",
        "pt-BR":
          "Atuou como tutor de calouros de Ciência da Computação, organizou mesas-redondas com egressos e palestrou no Colóquio da Computação (2025).",
      },
    ],
  },
];

export const educationEntries: TimelineEntry[] = [
  {
    id: "udesc-bsc",
    role: {
      en: "B.Sc. in Computer Science",
      "pt-BR": "Bacharelado em Ciência da Computação",
    },
    organization: {
      en: "Universidade do Estado de Santa Catarina (UDESC — CCT)",
      "pt-BR": "Universidade do Estado de Santa Catarina (UDESC — CCT)",
    },
    location: {
      en: "Joinville, SC",
      "pt-BR": "Joinville, SC",
    },
    period: {
      en: "Feb 2020 – Jul 2026",
      "pt-BR": "Fev 2020 – Jul 2026",
    },
    highlights: [
      {
        en: "Thesis (9.0/10.0): \"An Empirical Evaluation of Linux Package Signing Practices\".",
        "pt-BR": "TCC (nota 9.0/10.0): \"An Empirical Evaluation of Linux Package Signing Practices\".",
      },
      {
        en: "Co-author of a PRISMA 2020 umbrella review on AI and team formation (671 primary studies).",
        "pt-BR": "Coautor de revisão guarda-chuva PRISMA 2020 sobre IA e formação de equipes (671 estudos primários).",
      },
    ],
  },
  {
    id: "senai-tech",
    role: {
      en: "Technical High School Diploma in Informatics",
      "pt-BR": "Ensino Médio Técnico em Informática",
    },
    organization: {
      en: "SENAI/SC",
      "pt-BR": "SENAI/SC",
    },
    location: {
      en: "Florianópolis, SC",
      "pt-BR": "Florianópolis, SC",
    },
    period: {
      en: "2017 – 2019",
      "pt-BR": "2017 – 2019",
    },
    highlights: [
      {
        en: "Integrated technical foundation in software development, databases, and computer networks.",
        "pt-BR": "Formação técnica integrada em desenvolvimento de software, bancos de dados e redes.",
      },
    ],
  },
];
