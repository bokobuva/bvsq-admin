import { BlogPost, BlogPostRaw } from 'src/types';

export const blogPostMapper = (blogPosts: BlogPostRaw[]): BlogPost[] | [] => {
  if (blogPosts?.length && blogPosts.length > 0) {
    const mappedBlogPosts = blogPosts.map((blogPost) => ({
      ...blogPost,
      category: blogPost.category?.name || '',
      categoryId: blogPost.category_id || 0,
      createdAt: blogPost.created_at || '',
      updatedAt: blogPost.updated_at || '',
    }));
    return mappedBlogPosts;
  }
  return [];
};
