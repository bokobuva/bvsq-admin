import {
  Heading,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import axios from 'axios';
import StyledInput from '../common/Input';
import { FieldValues, useForm } from 'react-hook-form';
import StyledButton from '../common/Button';
import { useEffect, useState } from 'react';
import { useGetCategories } from 'src/hooks/useGetProductCategories';
import {
  BLOG_CATEGORIES_ROUTE,
  buildBlogCategoryRoute,
} from 'src/routes/routes';
import { handleDeleteEntity } from 'src/service/globalService';

const blogCategoriesStyles = {
  form: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '1rem',
  },
};

const BlogCategories: React.FC = () => {
  //   const [allBlogs, setAllBlogs] = useState();
  const { register, handleSubmit } = useForm();
  const { categories, categoriesError, getCategories } = useGetCategories(
    BLOG_CATEGORIES_ROUTE
  );
  const [deleteBlogId, setDeleteBlogId] = useState<string | undefined>();
  const [deleteBlogError, setDeleteBlogError] = useState<string | undefined>();

  useEffect(() => {
    if (deleteBlogId) {
      handleDeleteEntity(
        buildBlogCategoryRoute(deleteBlogId),
        () => {
          getCategories();
          setDeleteBlogId(undefined);
        },
        () => {
          setDeleteBlogError('There was an error deleting the category');
          setDeleteBlogId(undefined);
        }
      );
    }
  }, [deleteBlogId]);

  const handleCreateNewCategory = (data: FieldValues) => {
    return axios
      .post(BLOG_CATEGORIES_ROUTE, {
        name: data.name,
      })
      .then((response) => {
        if (response.status === 200) {
          getCategories();
        }
      })

      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <ProtectedRouteOutletLayout sx={blogCategoriesStyles}>
      <Heading>Create new Blog category</Heading>
      <form onSubmit={handleSubmit((data) => handleCreateNewCategory(data))}>
        <StyledInput
          type="text"
          label="Category Name"
          register={register}
          name="name"
        />
        <StyledButton text="Create" type="submit" variant="solid" />
      </form>
      <Heading>All Blog categories</Heading>
      {categories?.length && categories?.length > 0 && (
        <Table>
          <Thead>
            <Tr>
              <Th>Id</Th>
              <Th>Name</Th>
              <Th>Created At</Th>
              <Th>Updated At</Th>
              <Th>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {categories?.map((category) => {
              const categoryValues = Object.values(category);
              return (
                <Tr key={category.id}>
                  <>
                    {categoryValues.map((value, index) => (
                      <Td key={index}>{value}</Td>
                    ))}
                    <Td>
                      <StyledButton
                        type="button"
                        text="Delete"
                        variant="transparent"
                        onClick={() => setDeleteBlogId(category.id.toString())}
                      />
                    </Td>
                  </>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
      )}
      {categoriesError && <Text>{categoriesError || deleteBlogError}</Text>}
    </ProtectedRouteOutletLayout>
  );
};

export default BlogCategories;
