import { Admin } from 'src/types';

export const INITIAL_USER: Admin = {
  name: '',
  email: '',
  image: null,
  last_active: '',
  role: '',
};

export const SHORT_DESCRIPTION_MAX_LENGTH = 255;

export const REASON_TYPES = [
  {
    id: 'experience',
    name: 'experience',
  },
  {
    id: 'promotion',
    name: 'promotion',
  },
];

export enum PromotionStatus {
  approved = 'approved',
  denied = 'denied',
}

export enum PromotionType {
  experience = 'experience',
  promotion = 'promotion',
}
