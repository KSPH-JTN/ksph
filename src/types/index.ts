export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  megaMenu?: {
    title: string;
    description: string;
    items: NavItem[];
  };
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  href: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'photovoltaik' | 'waermepumpen' | 'gewuerze';
  image: string;
  location: string;
  description: string;
  beforeImage?: string;
  afterImage?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface ContactFormData {
  vorname: string;
  nachname: string;
  unternehmen?: string;
  email: string;
  telefon?: string;
  nachricht: string;
  datenschutz: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  author: string;
  slug: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  project: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProcessStep {
  number: number;
  icon: string;
  title: string;
  description: string;
}
