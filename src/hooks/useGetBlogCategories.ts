import { Cateogory } from 'src/types';
import axios from 'axios';
import { useEffect, useState } from 'react';

export const useGetBlogCategories = () => {
  const [categories, setCategories] = useState<Cateogory[] | undefined>();
  const [categoriesError, setCategoriesError] = useState<string | undefined>();

  const getCategories = () => {
    axios
      .get('/api/blog-categories')
      .then((response) => {
        const mappedCategories = response.data;
        setCategories(mappedCategories);
      })
      .catch((error) => setCategoriesError(error));
  };

  useEffect(() => {
    getCategories();
  }, []);

  return { categories, categoriesError, getCategories };
};
