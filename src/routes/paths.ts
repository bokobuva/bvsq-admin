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
