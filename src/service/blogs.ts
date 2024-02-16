import axios, { AxiosError, AxiosResponse } from 'axios';
import { BlogPost, BlogPostRaw } from 'src/types';

export const blogPostMapper = (blogPosts: BlogPostRaw[]): BlogPost[] | [] => {
  if (blogPosts?.length && blogPosts.length > 0) {
    const mappedBlogPosts = blogPosts.map((blogPost) => ({
      ...blogPost,
      category: blogPost.category.name,
      categoryId: blogPost.category_id,
      createdAt: blogPost.created_at,
      updatedAt: blogPost.updated_at,
    }));
    return mappedBlogPosts;
  }
  return [];
};

export const handleDeleteEntity = (
  route: string,
  deleteEntitySuccessCallback: (
    deleteEntityResponse: AxiosResponse<unknown>
  ) => void,
  deleteEntityErrorCallback: (deleteEntityError: AxiosError) => void
): void => {
  axios
    .delete(route)
    .then((response) => deleteEntitySuccessCallback(response))
    .catch((error) => deleteEntityErrorCallback(error));
};
