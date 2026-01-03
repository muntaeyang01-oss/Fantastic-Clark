
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  date: string;
}

export interface SiteConfig {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  aboutText: string;
  primaryColor: string;
  agentName: string;
  kakaoId: string;
  telegramId: string;
}

export interface SiteData {
  config: SiteConfig;
  services: Service[];
  posts: Post[];
}
