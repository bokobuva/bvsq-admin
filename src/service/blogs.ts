import axios, { AxiosError, AxiosResponse } from 'axios';

export const deleteBlogCategory = (
  route: string,
  deleteBlogCategorySuccessCallback: (
    deleteBlogCategoryResponse: AxiosResponse<unknown>
  ) => void,
  deleteBlogCategoryErrorCallback: (deleteBlogCategoryError: AxiosError) => void
): void => {
  axios
    .delete(route)
    .then((response) => deleteBlogCategorySuccessCallback(response))
    .catch((error) => deleteBlogCategoryErrorCallback(error));
};
