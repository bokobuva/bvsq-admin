import { CategoryRaw, Cateogory } from 'src/types';

export const categoriesMapper = (categories: CategoryRaw[]): Cateogory[] => {
  const mappedCategories = categories.map((category) => ({
    id: category.id,
    name: category.name,
    createdAt: category.created_at,
    updatedAt: category.updated_at,
  }));

  return mappedCategories;
};

import axios, { AxiosError, AxiosResponse } from 'axios';

export const deleteCategory = (
  route: string,
  deleteCategorySuccessCallback: (
    deleteCategoryResponse: AxiosResponse<unknown>
  ) => void,
  deleteCategoryErrorCallback: (deleteCategoryError: AxiosError) => void
): void => {
  axios
    .delete(route)
    .then((response) => deleteCategorySuccessCallback(response))
    .catch((error) => deleteCategoryErrorCallback(error));
};

export const createImageSrc = (src: string): string => {
  return `/cdn/${src}`;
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
