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
  PRODUCT_CATEGORIES_ROUTE,
  buildProductCategoryRoute,
} from 'src/routes/routes';
import { deleteCategory } from 'src/service/globalService';

const productCategoriesStyles = {
  form: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '1rem',
  },
};

const ProductCategories: React.FC = () => {
  //   const [allBlogs, setAllBlogs] = useState();
  const { register, handleSubmit } = useForm();
  const { categories, categoriesError, getCategories } = useGetCategories(
    PRODUCT_CATEGORIES_ROUTE
  );
  const [deleteProductId, setDeleteProductId] = useState<string | undefined>();
  const [deleteProductError, setDeleteProductError] = useState<
    string | undefined
  >();

  useEffect(() => {
    if (deleteProductId) {
      deleteCategory(
        buildProductCategoryRoute(deleteProductId),
        () => {
          getCategories();
          setDeleteProductId(undefined);
        },
        () => {
          setDeleteProductError('There was an error deleting the category');
          setDeleteProductId(undefined);
        }
      );
    }
  }, [deleteProductId]);

  const handleCreateNewCategory = (data: FieldValues) => {
    return axios
      .post(PRODUCT_CATEGORIES_ROUTE, {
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
    <ProtectedRouteOutletLayout sx={productCategoriesStyles}>
      <Heading>Create new Product category</Heading>
      <form onSubmit={handleSubmit((data) => handleCreateNewCategory(data))}>
        <StyledInput
          type="text"
          label="Category Name"
          register={register}
          name="name"
        />
        <StyledButton text="Create" type="submit" variant="solid" />
      </form>
      <Heading>All Product categories</Heading>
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
                        onClick={() =>
                          setDeleteProductId(category.id.toString())
                        }
                      />
                    </Td>
                  </>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
      )}
      {categoriesError && <Text>{categoriesError || deleteProductError}</Text>}
    </ProtectedRouteOutletLayout>
  );
};

export default ProductCategories;
