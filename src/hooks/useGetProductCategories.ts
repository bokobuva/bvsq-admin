import axios from 'axios';
import { useEffect, useState } from 'react';
import { categoriesMapper } from 'src/service/globalService';
import { Cateogory } from 'src/types';

export const useGetCategories = (route: string) => {
  const [categories, setCategories] = useState<Cateogory[] | undefined>();
  const [categoriesError, setCategoriesError] = useState<string | undefined>();

  const getCategories = () => {
    axios
      .get(route)
      .then((response) => {
        const mappedCategories = categoriesMapper(response.data);
        setCategories(mappedCategories);
      })
      .catch((error) => setCategoriesError(error.message));
  };

  useEffect(() => {
    getCategories();
  }, []);

  return { categories, categoriesError, getCategories };
};
