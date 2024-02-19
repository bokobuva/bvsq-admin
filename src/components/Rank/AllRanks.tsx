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
import { RANKS_ROUTE, buildRankRoute } from 'src/routes/routes';
import StyledButton from '../common/Button';
import { Rank } from 'src/types';
import { Link } from 'react-router-dom';
import { buildEditRankPath } from 'src/routes/paths';
import { handleDeleteEntity } from 'src/service/globalService';
import { ranksMapper } from 'src/service/ranks';

const allRanksStyles = {
  table: {
    img: {
      maxWidth: '60px',
    },
  },
};

const AllRanks: React.FC = () => {
  const {
    data: allRanks,
    isLoading: areRanksLoading,
    isError: isRanksFetchingError,
    refetch: refetchRanks,
  } = useQuery({
    queryKey: ['allRanks'],
    queryFn: async () => {
      const allRanks = await axios
        .get(RANKS_ROUTE)
        .then((response) => {
          const mappedRanks = ranksMapper(response.data);
          return mappedRanks;
        })
        .catch((error) => console.log(error.message));
      return allRanks;
    },
  });

  const handleDeleteRank = (id: string) => {
    const deleteRankRoute = buildRankRoute(id);
    return handleDeleteEntity(
      deleteRankRoute,
      () => refetchRanks(),
      (errorMessage) => console.log(errorMessage)
    );
  };

  return (
    <ProtectedRouteOutletLayout sx={allRanksStyles}>
      <Heading>All ranks</Heading>
      {areRanksLoading ? (
        <Text>Loading ranks...</Text>
      ) : isRanksFetchingError ? (
        <Box
          margin={'auto 0'}
          display={'flex'}
          flexDir={'column'}
          gap={'1rem'}
          alignItems={'center'}
        >
          <Text color={'red'} fontSize={'2rem'} textAlign={'center'}>
            There was a problem while getting the ranks
          </Text>
          <StyledButton
            text="Get ranks again"
            type="button"
            variant="solid"
            onClick={refetchRanks}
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
              <Th>Order</Th>
              <Th>Image</Th>
              <Th>Minimum Experience</Th>
              <Th>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {allRanks?.length &&
              allRanks.length > 0 &&
              allRanks.map((rank: Rank) => (
                <Tr key={rank.id}>
                  <Td>{rank.id}</Td>
                  <Td>{rank.name}</Td>
                  <Td>{rank.order}</Td>
                  <Td>
                    <img src={`/cdn/${rank.image}`} />
                  </Td>
                  <Td>{rank.minimumExperience}</Td>
                  <Td>
                    <Link to={buildEditRankPath(rank.id)}>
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
                      onClick={() => handleDeleteRank(rank.id.toString())}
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

export default AllRanks;
