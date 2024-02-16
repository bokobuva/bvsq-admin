import axios from 'axios';
import { useEffect, useState } from 'react';
import { blogCategoriesMapper } from 'src/service/blogs';
import { BlogCateogory } from 'src/types';

export const useGetBlogCategories = () => {
  const [categories, setCategories] = useState<BlogCateogory[] | undefined>();
  const [categoriesError, setCategoriesError] = useState<string | undefined>();

  const getCategories = () => {
    axios
      .get('/api/blog-categories')
      .then((response) => {
        const mappedCategories = blogCategoriesMapper(response.data);
        setCategories(mappedCategories);
      })
      .catch((error) => setCategoriesError(error));
  };

  useEffect(() => {
    getCategories();
  }, []);

  return { categories, categoriesError, getCategories };
};
