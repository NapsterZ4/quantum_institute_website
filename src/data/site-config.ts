export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  label: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address_es: string;
  address_en: string;
}

export interface SiteConfig {
  name: string;
  tagline_es: string;
  tagline_en: string;
  description_es: string;
  description_en: string;
  url: string;
  contact: ContactInfo;
  socialLinks: SocialLink[];
  foundedYear: number;
  defaultLocale: string;
  supportedLocales: string[];
}

export const siteConfig: SiteConfig = {
  name: "Quantum Institute",
  tagline_es:
    "Formando a los pioneros de la inteligencia artificial, la robotica autonoma y la computacion cuantica",
  tagline_en:
    "Training the pioneers of artificial intelligence, autonomous robotics, and quantum computing",
  description_es:
    "Quantum Institute es una academia de investigacion tecnologica de elite dedicada a preparar a la proxima generacion de lideres en IA, robotica autonoma y computacion cuantica a traves de programas rigurosos y colaboracion internacional.",
  description_en:
    "Quantum Institute is an elite technology research academy dedicated to preparing the next generation of leaders in AI, autonomous robotics, and quantum computing through rigorous programs and international collaboration.",
  url: "https://www.quantuminstitute.org",
  contact: {
    email: "info@quantuminstitute.org",
    phone: "+1 (555) 000-0000",
    address_es:
      "Av. de la Innovacion 1200, Parque Tecnologico, Ciudad de Mexico, Mexico 01210",
    address_en:
      "1200 Innovation Avenue, Technology Park, Mexico City, Mexico 01210",
  },
  socialLinks: [
    {
      platform: "linkedin",
      url: "https://www.linkedin.com/company/quantuminstitute",
      icon: "linkedin",
      label: "LinkedIn",
    },
    {
      platform: "twitter",
      url: "https://x.com/quantuminstitute",
      icon: "x-twitter",
      label: "X (Twitter)",
    },
    {
      platform: "github",
      url: "https://github.com/quantuminstitute",
      icon: "github",
      label: "GitHub",
    },
    {
      platform: "youtube",
      url: "https://www.youtube.com/@quantuminstitute",
      icon: "youtube",
      label: "YouTube",
    },
  ],
  foundedYear: 2018,
  defaultLocale: "es",
  supportedLocales: ["es", "en"],
};
