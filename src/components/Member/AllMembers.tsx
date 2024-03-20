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
import { MEMBERS_ROUTE, buildSuspendMemberRoute } from 'src/routes/routes';
import StyledButton from '../common/Button';
import { Member } from 'src/types';
import { handleDeleteEntity } from 'src/service/globalService';
import { membersMapper } from 'src/service/members';

import avatar from '../../assets/avatar.jpg';

const allMembersStyles = {
  table: {
    img: {
      maxWidth: '60px',
      aspectRatio: '1/1',
      borderRadius: '50%',
    },
  },
};

const AllMembers: React.FC = () => {
  const {
    data: allMembers,
    isLoading: areMembersLoading,
    isError: isMembersFetchingError,
    refetch: refetchMembers,
  } = useQuery({
    queryKey: ['allMembers'],
    queryFn: async () => {
      const allMembers = await axios
        .get(MEMBERS_ROUTE)
        .then((response) => {
          const mappedMembers = membersMapper(response.data);
          return mappedMembers;
        })
        .catch((error) => console.log(error.message));
      return allMembers;
    },
  });

  const handleSuspendMember = (id: string) => {
    const suspendMemberRoute = buildSuspendMemberRoute(id);
    return handleDeleteEntity(
      suspendMemberRoute,
      () => refetchMembers(),
      (errorMessage) => console.log(errorMessage)
    );
  };

  return (
    <ProtectedRouteOutletLayout sx={allMembersStyles}>
      <Heading>All mbmbers</Heading>
      {areMembersLoading ? (
        <Text>Loading members...</Text>
      ) : isMembersFetchingError ? (
        <Box
          margin={'auto 0'}
          display={'flex'}
          flexDir={'column'}
          gap={'1rem'}
          alignItems={'center'}
        >
          <Text color={'red'} fontSize={'2rem'} textAlign={'center'}>
            There was a problem while getting the members
          </Text>
          <StyledButton
            text="Get members again"
            type="button"
            variant="solid"
            onClick={refetchMembers}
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
            {allMembers?.length &&
              allMembers.length > 0 &&
              allMembers.map((member: Member) => (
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
                  <Td>{member.level}</Td>
                  <Td>{member.gamesPlayed}</Td>
                  <Td>{member.dateJoined}</Td>
                  <Td>
                    <StyledButton
                      text="Suspend"
                      variant="solid"
                      type="button"
                      styles={{ marginRight: '1rem' }}
                      onClick={() => handleSuspendMember(member.id.toString())}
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

export default AllMembers;
