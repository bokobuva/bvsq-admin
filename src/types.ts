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
