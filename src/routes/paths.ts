export const ALL_BLOGS_PATH = '/blog/all';
export const CREATE_BLOG_PATH = '/blog/create';
export const EDIT_BLOG_PATH = '/blog/edit/:id';
export const buildEditBlogPath = (id: number) => {
  return EDIT_BLOG_PATH.replace(':id', id.toString());
};

export const ALL_PRODUCTS_PATH = '/product/all';
export const CREATE_PRODUCT_PATH = '/product/create';
export const EDIT_PRODUCT_PATH = '/product/edit/:id';
export const buildEditProductPath = (id: number) => {
  return EDIT_PRODUCT_PATH.replace(':id', id.toString());
};

export const ALL_RANKS_PATH = '/ranks/all';
export const CREATE_RANK_PATH = '/ranks/create';
export const EDIT_RANK_PATH = '/ranks/edit/:id';
export const buildEditRankPath = (id: number) => {
  return EDIT_RANK_PATH.replace(':id', id.toString());
};

export const ALL_REASONS_PATH = '/reasons/all';
export const CREATE_REASON_PATH = '/reasons/create';
export const EDIT_REASON_PATH = '/reasons/edit/:id';
export const buildEditReasonPath = (id: number) => {
  return EDIT_REASON_PATH.replace(':id', id.toString());
};

export const ALL_PRICINGS_PATH = '/pricings/all';
export const CREATE_PRICING_PATH = '/pricings/create';
export const EDIT_PRICING_PATH = '/pricings/edit/:id';
export const buildEditPricingPath = (id: number) => {
  return EDIT_PRICING_PATH.replace(':id', id.toString());
};

export const ALL_MEMBERS_PATH = '/members/all';
export const CREATE_MEMBERS_PATH = '/members/create';
export const EDIT_MEMBER_PATH = '/members/edit/:id';
export const buildEditMemberPath = (id: number) => {
  return EDIT_MEMBER_PATH.replace(':id', id.toString());
};
