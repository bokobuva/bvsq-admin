import { PromotionStatus, PromotionType } from './consts/constants';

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
  id: number | string;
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

export interface RankRaw {
  id: number;
  name: string;
  image: string;
  order: number;
  minimum_experience: number;
  requirements: string;
}

export interface Rank {
  id: number;
  name: string;
  image: string;
  order: number;
  minimumExperience: number;
  requirements: string;
}

export interface Reason {
  id: number;
  name: string;
  type: 'experience' | 'promotion';
}

export interface PricingTag {
  name: string;
  created_at: string;
  updated_at: string;
}

export interface Pricing {
  id: number;
  header: string;
  type: string;
  order: number;
  tags: PricingTag[];
  price: number;
}

export interface MemberRaw {
  id: number;
  name: string;
  email: string;
  role: string;
  image: string;
  last_active: string;
  experience: number;
  rank: number;
  rank_emblem: string;
  games_played: number;
  date_joined: string;
}

export interface Member {
  id: number;
  name: string;
  email: string;
  role: string;
  image: string;
  lastActive: string;
  experience: number;
  rank: number;
  gamesPlayed: number;
  dateJoined: string;
  rankEmblem: string;
}

interface Pivot {
  memrber_request_id: number;
  reason_id: number;
}

export interface ReasonExtended extends Reason {
  created_at: string;
  updated_at: string;
  pivot: Pivot;
}

export interface MemberRequestRaw {
  id: number;
  user_id: number;
  created_at: string;
  updated_at: string;
  status: PromotionStatus | null;
  type: PromotionType;
  user: MemberRaw;
  reasons: ReasonExtended[];
}

export interface MemberRequest {
  id: number;
  userId: number;
  createdAt: string;
  updatedAt: string;
  status: PromotionStatus | null;
  type: PromotionType;
  user: Member;
  reasons: ReasonExtended[];
}

export interface MemberRequestResponseDto {
  request_id: number;
  status: PromotionStatus;
  experience: number | null;
}
