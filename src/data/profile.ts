import type { LocalizedText } from "./i18n";

export interface SocialLink {
  id: "github" | "linkedin" | "duolingo" | "orcid";
  label: string;
  href: string;
  description: LocalizedText;
}

export interface StackGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const profile = {
  handle: "Stuepp",
  fullName: "Arthur Henrique Cavalcanti",
  email: "arthurh.c@hotmail.com",
  cvPath: `${basePath}/cv-arthur-cavalcanti.pdf`,
  humansPath: `${basePath}/humans.txt`,
  agentsPath: `${basePath}/agents.txt`,
  location: {
    en: "Florianópolis, SC, Brazil",
    "pt-BR": "Florianópolis, SC, Brasil",
  } satisfies LocalizedText,
  currentRole: {
    en: "TuristaFácil (Remote)",
    "pt-BR": "TuristaFácil (Remoto)",
  } satisfies LocalizedText,
  educationShort: {
    en: "B.Sc. Computer Science · UDESC",
    "pt-BR": "Ciência da Computação · UDESC",
  } satisfies LocalizedText,
  duolingoCertUrl: "https://certs.duolingo.com/modfum6d4wo8mmxb",
  links: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/Stuepp",
      description: {
        en: "Open-source repositories and code",
        "pt-BR": "Repositórios open-source e código",
      },
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/arthur-henrique-cavalcanti/",
      description: {
        en: "Professional profile and network",
        "pt-BR": "Perfil profissional e rede de contatos",
      },
    },
    {
      id: "duolingo",
      label: "Duolingo English Test",
      href: "https://certs.duolingo.com/modfum6d4wo8mmxb",
      description: {
        en: "Verified English proficiency certificate",
        "pt-BR": "Certificado verificado de proficiência em inglês",
      },
    },
    {
      id: "orcid",
      label: "ORCID",
      href: "https://orcid.org/0009-0003-4386-5899",
      description: {
        en: "Academic research identifier",
        "pt-BR": "Identificador de pesquisa acadêmica",
      },
    },
  ] satisfies SocialLink[],
  stackGroups: [
    {
      id: "web",
      title: {
        en: "Web & Cloud",
        "pt-BR": "Web & Cloud",
      },
      items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Firebase / Firestore"],
    },
    {
      id: "data-ai",
      title: {
        en: "Python, Data & AI",
        "pt-BR": "Python, Dados & IA",
      },
      items: ["Python", "Django", "Pandas", "NumPy", "scikit-learn", "SQL", "PRISMA 2020"],
    },
    {
      id: "tools",
      title: {
        en: "Systems & Tooling",
        "pt-BR": "Sistemas & Ferramentas",
      },
      items: ["Linux (Debian / Fedora)", "Git & GitHub", "Docker", "LaTeX", "Empirical Security"],
    },
  ] satisfies StackGroup[],
};
