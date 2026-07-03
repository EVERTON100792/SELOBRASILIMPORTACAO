export interface Diferencial {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Categoria {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  iconName: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  badge: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatarUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
