import {
  Box,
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
import { useQuery } from '@tanstack/react-query';
import { PRODUCTS_ROUTE, buildProductRoute } from 'src/routes/routes';
import StyledButton from '../common/Button';
import { Product } from 'src/types';
import { Link } from 'react-router-dom';
import { buildEditProductPath } from 'src/routes/paths';
import { productMapper } from 'src/service/products';
import { handleDeleteEntity } from 'src/service/globalService';

const allProductsStyles = {
  table: {
    img: {
      maxWidth: '60px',
    },
  },
};

const AllProducts: React.FC = () => {
  const {
    data: allProducts,
    isLoading: areProductsLoading,
    isError: isProductsFetchingError,
    refetch: refetchProducts,
  } = useQuery({
    queryKey: ['allProducts'],
    queryFn: async () => {
      const allProducts = await axios
        .get(PRODUCTS_ROUTE)
        .then((response) => {
          const mappedProducts = productMapper(response.data);
          return mappedProducts;
        })
        .catch((error) => console.log(error.message));
      return allProducts;
    },
  });

  const handleDeleteProduct = (id: string) => {
    const deleteProductRoute = buildProductRoute(id);
    return handleDeleteEntity(
      deleteProductRoute,
      () => refetchProducts(),
      (errorMessage) => console.log(errorMessage)
    );
  };

  return (
    <ProtectedRouteOutletLayout sx={allProductsStyles}>
      <Heading>All products</Heading>
      {areProductsLoading ? (
        <Text>Loading products...</Text>
      ) : isProductsFetchingError ? (
        <Box
          margin={'auto 0'}
          display={'flex'}
          flexDir={'column'}
          gap={'1rem'}
          alignItems={'center'}
        >
          <Text color={'red'} fontSize={'2rem'} textAlign={'center'}>
            There was a problem while getting the products
          </Text>
          <StyledButton
            text="Get products again"
            type="button"
            variant="solid"
            onClick={refetchProducts}
            styles={{
              width: 'max-content',
            }}
          />
        </Box>
      ) : (
        <Table>
          <Thead>
            <Tr>
              <Th>Id</Th>
              <Th>Title</Th>
              <Th>Category</Th>
              <Th>is Featured</Th>
              <Th>stock</Th>
              <Th>price</Th>
              <Th>Thumbnail</Th>
              <Th>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {allProducts?.length &&
              allProducts.length > 0 &&
              allProducts.map((product: Product) => (
                <Tr key={product.id}>
                  <Td>{product.id}</Td>
                  <Td>{product.name}</Td>
                  <Td>{product.category}</Td>
                  <Td>{product.isFeatured ? 'yes' : 'no'}</Td>
                  <Td>{product.stock}</Td>
                  <Td>{product.price}</Td>
                  <Td>
                    <img src={`/cdn/${product.thumbnail}`} />
                  </Td>
                  <Td>
                    <Link to={buildEditProductPath(product.id)}>
                      <StyledButton
                        text="Edit"
                        variant="solid"
                        type="button"
                        styles={{ marginRight: '1rem' }}
                      />
                    </Link>
                    <StyledButton
                      text="Delete"
                      variant="transparent"
                      type="button"
                      onClick={() => handleDeleteProduct(product.id.toString())}
                    />
                  </Td>
                </Tr>
              ))}
          </Tbody>
        </Table>
      )}
    </ProtectedRouteOutletLayout>
  );
};

export default AllProducts;
