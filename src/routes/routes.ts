export const BLOGS_ROUTE = '/api/blog';
export const BLOG_ROUTE = '/api/blog/:id';
export const buildBlogRoute = (id: string) => {
  return BLOG_ROUTE.replace(':id', id);
};
export const BLOG_CATEGORIES_ROUTE = '/api/blog-categories';
export const BLOG_CATEGORY_ROUTE = '/api/blog-categories/:id';
export const buildBlogCategoryRoute = (id: string) => {
  return BLOG_CATEGORY_ROUTE.replace(':id', id);
};
export const PRODUCT_CATEGORIES_ROUTE = '/api/product-categories';
export const PRODUCT_CATEGORY_ROUTE = '/api/product-categories/:id';
export const buildProductCategoryRoute = (id: string) => {
  return PRODUCT_CATEGORY_ROUTE.replace(':id', id);
};
export const PRODUCTS_ROUTE = '/api/product/';
export const PRODUCT_ROUTE = '/api/product/:id';
export const buildProductRoute = (id: string) => {
  return PRODUCT_ROUTE.replace(':id', id);
};

export const RANKS_ROUTE = '/api/ranks/';
export const RANK_ROUTE = '/api/ranks/:id';
export const buildRankRoute = (id: string) => {
  return RANK_ROUTE.replace(':id', id);
};

export const REASONS_ROUTE = '/api/reasons';
export const REASON_ROUTE = '/api/reasons/:id';
export const buildReasonRoute = (id: string) => {
  return REASON_ROUTE.replace(':id', id);
};

export const GALLERY_ROUTE = '/api/gallery';

export const PRICINGS_ROUTE = '/api/pricings';
export const PRICING_ROUTE = '/api/pricings/:id';
export const buildPricingRoute = (id: string) => {
  return PRICING_ROUTE.replace(':id', id);
};

export const MEMBERS_ROUTE = '/api/admin/members';
export const MEMBER_ROUTE = '/api/admin/members/:id';
export const buildMemberRoute = (id: string) => {
  return MEMBER_ROUTE.replace(':id', id);
};
export const SUSPEND_MEMBER_ROUTE = '/api/admin/members/:id/trash';
export const buildSuspendMemberRoute = (id: string) => {
  return SUSPEND_MEMBER_ROUTE.replace(':id', id);
};
export const RESTORE_MEMBER_ROUTE = '/api/admin/members/:id/restore';
export const buildRestoreMemberRoute = (id: string) => {
  return RESTORE_MEMBER_ROUTE.replace(':id', id);
};
export const SUSPENDED_MEMBERS_ROUTE = '/api/admin/members/trashed';

export const PROMOTION_REQUESTS_ROUTE = '/api/members/request';
export const PROMOTE_ROUTE = '/api/members/request/respond';
