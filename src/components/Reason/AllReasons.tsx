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
import { REASONS_ROUTE, buildReasonRoute } from 'src/routes/routes';
import StyledButton from '../common/Button';
import { Reason } from 'src/types';
import { Link } from 'react-router-dom';
import { buildEditReasonPath } from 'src/routes/paths';
import { handleDeleteEntity } from 'src/service/globalService';

const allReasonsStyles = {
  table: {
    img: {
      maxWidth: '60px',
    },
  },
};

const AllReasons: React.FC = () => {
  const {
    data: allReasons,
    isLoading: areReasonsLoading,
    isError: isReasonsFetchingError,
    refetch: refetchReasons,
  } = useQuery({
    queryKey: ['allReasons'],
    queryFn: async () => {
      const allReasons = await axios
        .get(REASONS_ROUTE)
        .then((response) => {
          return response.data;
        })
        .catch((error) => console.log(error.message));
      return allReasons;
    },
  });

  const handleDeleteReason = (id: string) => {
    const deleteReasonRoute = buildReasonRoute(id);
    return handleDeleteEntity(
      deleteReasonRoute,
      () => refetchReasons(),
      (errorMessage) => console.log(errorMessage)
    );
  };

  return (
    <ProtectedRouteOutletLayout sx={allReasonsStyles}>
      <Heading>All reasons</Heading>
      {areReasonsLoading ? (
        <Text>Loading reasons...</Text>
      ) : isReasonsFetchingError ? (
        <Box
          margin={'auto 0'}
          display={'flex'}
          flexDir={'column'}
          gap={'1rem'}
          alignItems={'center'}
        >
          <Text color={'red'} fontSize={'2rem'} textAlign={'center'}>
            There was a problem while getting the reasons
          </Text>
          <StyledButton
            text="Get reasons again"
            type="button"
            variant="solid"
            onClick={refetchReasons}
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
              <Th>Name</Th>
              <Th>Type</Th>
              <Th>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {allReasons?.length &&
              allReasons.length > 0 &&
              allReasons.map((reason: Reason) => (
                <Tr key={reason.id}>
                  <Td>{reason.id}</Td>
                  <Td>{reason.name}</Td>
                  <Td>{reason.type}</Td>
                  <Td>
                    <Link to={buildEditReasonPath(reason.id)}>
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
                      onClick={() => handleDeleteReason(reason.id.toString())}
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

export default AllReasons;
