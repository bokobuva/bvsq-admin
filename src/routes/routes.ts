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
