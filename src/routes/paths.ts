export const ALL_BLOGS_PATH = '/blog/all';
export const CREATE_BLOG_PATH = '/blog/create';
export const EDIT_BLOG_PATH = '/blog/edit/:id';
export const buildEditBlogPath = (id: number) => {
  return EDIT_BLOG_PATH.replace(':id', id.toString());
};
