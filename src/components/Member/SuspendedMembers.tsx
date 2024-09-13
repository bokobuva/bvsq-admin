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
import {
  SUSPENDED_MEMBERS_ROUTE,
  buildRestoreMemberRoute,
} from 'src/routes/routes';
import StyledButton from '../common/Button';
import { Member } from 'src/types';
import { membersMapper } from 'src/service/members';

import avatar from '../../assets/avatar.jpg';

const suspendedMembersStyles = {
  table: {
    img: {
      maxWidth: '60px',
      aspectRatio: '1/1',
      borderRadius: '50%',
    },
  },
};

const SuspendedMembers: React.FC = () => {
  const {
    data: allSuspendedMembers,
    isLoading: areSuspendedMembersLoading,
    isError: isSuspendedMembersFetchingError,
    refetch: refetchSuspendedMembers,
  } = useQuery({
    queryKey: ['allSuspendedMembers'],
    queryFn: async () => {
      const allSuspendedMembers = await axios
        .get(SUSPENDED_MEMBERS_ROUTE)
        .then((response) => {
          const mappedSuspendedMembers = membersMapper(response.data);
          return mappedSuspendedMembers;
        })
        .catch((error) => console.log(error.message));
      return allSuspendedMembers;
    },
  });

  const handleRestoreMember = (id: string) => {
    const restoreMemberRoute = buildRestoreMemberRoute(id);

    axios
      .post(restoreMemberRoute)
      .then((restoreMemberResponse) => {
        refetchSuspendedMembers();
        console.log(restoreMemberResponse);
      })
      .catch((error) => console.log(error));
  };

  return (
    <ProtectedRouteOutletLayout sx={suspendedMembersStyles}>
      <Heading>All suspended members</Heading>
      {areSuspendedMembersLoading ? (
        <Text>Loading suspended members...</Text>
      ) : isSuspendedMembersFetchingError ? (
        <Box
          margin={'auto 0'}
          display={'flex'}
          flexDir={'column'}
          gap={'1rem'}
          alignItems={'center'}
        >
          <Text color={'red'} fontSize={'2rem'} textAlign={'center'}>
            There was a problem while getting the suspended members
          </Text>
          <StyledButton
            text="Get members again"
            type="button"
            variant="solid"
            onClick={refetchSuspendedMembers}
            styles={{
              width: 'max-content',
            }}
          />
        </Box>
      ) : (
        <Table>
          <Thead>
            <Tr>
              <Th>Photo</Th>
              <Th>Name</Th>
              <Th>Email</Th>
              <Th>Role</Th>
              <Th>Last Active</Th>
              <Th>Experience</Th>
              <Th>Level</Th>
              <Th>Games Played</Th>
              <Th>Date Joined</Th>
              <Th>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {allSuspendedMembers?.length &&
              allSuspendedMembers.length > 0 &&
              allSuspendedMembers.map((member: Member) => (
                <Tr key={member.id}>
                  <Td>
                    <img
                      src={member.image ? `/cdn/${member.image}` : avatar}
                      alt="member_avatar"
                    />
                  </Td>
                  <Td>{member.name}</Td>
                  <Td>{member.email}</Td>
                  <Td>{member.role}</Td>
                  <Td>{member.lastActive}</Td>
                  <Td>{member.experience}</Td>
                  <Td>{member.rank}</Td>
                  <Td>{member.gamesPlayed}</Td>
                  <Td>{member.dateJoined}</Td>
                  <Td>
                    <StyledButton
                      text="Restore"
                      variant="solid"
                      type="button"
                      styles={{ marginRight: '1rem' }}
                      onClick={() => handleRestoreMember(member.id.toString())}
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

export default SuspendedMembers;
