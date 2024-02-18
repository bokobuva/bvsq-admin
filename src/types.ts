export interface Admin {
  name: string;
  email: string;
  image: string | null;
  role: string;
  last_active: string;
}

export interface LoginArguments {
  email: string;
  password: string;
}

export interface CategoryRaw {
  id: number;
  name: string;
  created_at: Date;
  updated_at: Date;
}

export interface Cateogory {
  id: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SelectOption {
  id: number;
  name: string;
}

export interface BlogPostRaw {
  category_id: number;
  category: CategoryRaw;
  excerpt: string;
  id: number;
  thumbnail: string;
  html: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  category: string;
  categoryId: number;
  excerpt: string;
  id: number;
  thumbnail: string;
  html: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductRaw {
  category: CategoryRaw;
  category_id: number;
  stock: number;
  id: number;
  thumbnail: string;
  description: string;
  images: [];
  name: string;
  price: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  category: string;
  categoryId: number;
  stock: number;
  id: number;
  thumbnail: string;
  description: string;
  images: [];
  name: string;
  price: number;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ReactHookFormValidationObject {
  required?: string;
}
