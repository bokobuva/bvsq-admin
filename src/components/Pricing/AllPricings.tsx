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
import { PRICINGS_ROUTE, buildPricingRoute } from 'src/routes/routes';
import StyledButton from '../common/Button';
import { Pricing } from 'src/types';
import { Link } from 'react-router-dom';
import { handleDeleteEntity } from 'src/service/globalService';
import { buildEditPricingPath } from 'src/routes/paths';

const allPricingsStyles = {
  table: {
    img: {
      maxWidth: '60px',
    },
  },
};

const AllPricings: React.FC = () => {
  const {
    data: allPricings,
    isLoading: arePricingsLoading,
    isError: isPricingsFetchingError,
    refetch: refetchPricings,
  } = useQuery({
    queryKey: ['allPricings'],
    queryFn: async () => {
      const allPricings = await axios
        .get(PRICINGS_ROUTE)
        .then((response) => {
          return response.data;
        })
        .catch((error) => console.log(error.message));
      return allPricings;
    },
  });

  const handleDeletePricing = (id: string) => {
    const deletePricingRoute = buildPricingRoute(id);
    return handleDeleteEntity(
      deletePricingRoute,
      () => refetchPricings(),
      (errorMessage) => console.log(errorMessage)
    );
  };

  return (
    <ProtectedRouteOutletLayout sx={allPricingsStyles}>
      <Heading>All pricings</Heading>
      {arePricingsLoading ? (
        <Text>Loading pricings...</Text>
      ) : isPricingsFetchingError ? (
        <Box
          margin={'auto 0'}
          display={'flex'}
          flexDir={'column'}
          gap={'1rem'}
          alignItems={'center'}
        >
          <Text color={'red'} fontSize={'2rem'} textAlign={'center'}>
            There was a problem while getting the pricings
          </Text>
          <StyledButton
            text="Get pricings again"
            type="button"
            variant="solid"
            onClick={refetchPricings}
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
              <Th>Header</Th>
              <Th>Type</Th>
              <Th>Price</Th>
              <Th>Order</Th>
              <Th>Tags</Th>
              <Th>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {allPricings?.length &&
              allPricings.length > 0 &&
              allPricings.map((pricing: Pricing) => (
                <Tr key={pricing.id}>
                  <Td>{pricing.id}</Td>
                  <Td>{pricing.header}</Td>
                  <Td>{pricing.type}</Td>
                  <Td>{pricing.price}</Td>
                  <Td>{pricing.order}</Td>
                  <Td>{pricing.tags.map((tag) => `${tag.name}, `)}</Td>
                  <Td>
                    <Link to={buildEditPricingPath(pricing.id)}>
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
                      onClick={() => handleDeletePricing(pricing.id.toString())}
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

export default AllPricings;
