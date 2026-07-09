export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  tags: string[];
  category: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface NavigationItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface FooterLink {
  title: string;
  links: { label: string; href: string }[];
}

export interface WhyChooseItem {
  icon: string;
  title: string;
  description: string;
}