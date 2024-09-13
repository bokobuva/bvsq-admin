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
  useDisclosure,
} from '@chakra-ui/react';
import ProtectedRouteOutletLayout from '../common/ProtectedRouteOutletLayout/ProtectedRouteOutletLayout';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import {
  MEMBERS_ROUTE,
  PROMOTE_ROUTE,
  PROMOTION_REQUESTS_ROUTE,
  buildSuspendMemberRoute,
} from 'src/routes/routes';
import StyledButton from '../common/Button';
import { Member, MemberRequest, ReasonExtended } from 'src/types';
import { createImageSrc, handleDeleteEntity } from 'src/service/globalService';

import avatar from '../../assets/avatar.jpg';
import { membersMapper, requestMapper } from 'src/service/members';
import { useEffect, useState } from 'react';
import { PromotionStatus, PromotionType } from 'src/consts/constants';
import StyledModal from '../Modal/StyledModal';
import StyledInput from '../common/Input';
import { FieldValues, useForm } from 'react-hook-form';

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
  const [selectedRequestId, setSelectedRequestId] = useState<number | null>(
    null
  );
  const form = useForm<FieldValues>({});
  const { register, handleSubmit } = form;
  const {
    isOpen: isPromoteModalOpen,
    onOpen: openPromoteModal,
    onClose: closePromoteModal,
  } = useDisclosure();

  const {
    data: allRequests,
    isLoading: areRequestsLoading,
    isError: isRequestsFetchingError,
    refetch: refetchRequests,
  } = useQuery({
    queryKey: ['requests'],
    queryFn: async () => {
      const allRequests = await axios
        .get(PROMOTION_REQUESTS_ROUTE)
        .then((response) => {
          const mappedRequests = requestMapper(response.data);
          return mappedRequests;
        })
        .catch((error) => console.log(error.message));
      return allRequests;
    },
  });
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

  const respondToPromotionRequest = (
    requestId: number | null,
    status: PromotionStatus,
    experience: number | null
  ) => {
    axios.post(PROMOTE_ROUTE, {
      request_id: requestId,
      status: status,
      experience: experience,
    });
  };

  useEffect(() => {
    selectedRequestId && openPromoteModal();
  }, [selectedRequestId, openPromoteModal]);

  return (
    <ProtectedRouteOutletLayout sx={allMembersStyles}>
      <StyledModal
        isOpen={isPromoteModalOpen}
        title={'Promote member'}
        onClose={closePromoteModal}
      >
        <form
          style={{ display: 'flex', alignItems: 'flex-end', gap: '16px' }}
          onSubmit={handleSubmit((data) => {
            respondToPromotionRequest(
              selectedRequestId,
              PromotionStatus.approved,
              data.experience
            );
          })}
        >
          <StyledInput
            name="experience"
            register={register}
            type="number"
            label="Experience"
          />
          <StyledButton variant="solid" text="Approve" type="submit" />
        </form>
      </StyledModal>
      {areRequestsLoading ? (
        <Text>Loading requests...</Text>
      ) : isRequestsFetchingError ? (
        <Box
          margin={'auto 0'}
          display={'flex'}
          flexDir={'column'}
          gap={'1rem'}
          alignItems={'center'}
        >
          <Text color={'red'} fontSize={'2rem'} textAlign={'center'}>
            There was a problem while getting the requests
          </Text>
          <StyledButton
            text="Get requests again"
            type="button"
            variant="solid"
            onClick={refetchRequests}
            styles={{
              width: 'max-content',
            }}
          />
        </Box>
      ) : (
        <>
          <Heading>Pending requests</Heading>
          <Table>
            <Thead>
              <Tr>
                <Th>Photo</Th>
                <Th>Name</Th>
                <Th>Rank</Th>
                <Th>Email</Th>
                <Th>Last Active</Th>
                <Th>Experience</Th>
                <Th>Games Played</Th>
                <Th>Reasons</Th>
                <Th>Action</Th>
              </Tr>
            </Thead>
            <Tbody>
              {allRequests?.length &&
                allRequests.length > 0 &&
                allRequests.map((request: MemberRequest) => (
                  <Tr key={request.id}>
                    <Td>
                      <img
                        src={
                          request.user.image
                            ? `/cdn/${request.user.image}`
                            : avatar
                        }
                        alt="member_avatar"
                      />
                    </Td>
                    <Td>{request.user.name}</Td>
                    <Td>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <img
                          src={createImageSrc(request.user.rankEmblem)}
                          alt="rank insignia"
                        />
                        {request.user.rank}
                      </div>
                    </Td>
                    <Td>{request.user.email}</Td>
                    <Td>{request.user.lastActive}</Td>
                    <Td>{request.user.experience}</Td>
                    <Td>{request.user.gamesPlayed}</Td>
                    <Td>
                      {request.reasons.map(
                        (reason: ReasonExtended) => `${reason.name}, `
                      )}
                    </Td>
                    <Td>
                      <div style={{ display: 'flex' }}>
                        {request.type === PromotionType.promotion ? (
                          <StyledButton
                            text="Approve"
                            variant="solid"
                            type="button"
                            styles={{ marginRight: '1rem' }}
                            onClick={() => {
                              respondToPromotionRequest(
                                request.id,
                                PromotionStatus.approved,
                                null
                              );
                            }}
                          />
                        ) : (
                          request.type === PromotionType.experience && (
                            <StyledButton
                              text="Respond"
                              variant="solid"
                              type="button"
                              styles={{ marginRight: '1rem' }}
                              onClick={() => {
                                setSelectedRequestId(request.id);
                              }}
                            />
                          )
                        )}
                        <StyledButton
                          text="Deny"
                          variant="transparent"
                          type="button"
                          styles={{ marginRight: '1rem' }}
                          onClick={() => {
                            respondToPromotionRequest(
                              request.id,
                              PromotionStatus.denied,
                              null
                            );
                          }}
                        />
                      </div>
                    </Td>
                  </Tr>
                ))}
            </Tbody>
          </Table>
        </>
      )}

      <Heading>All members</Heading>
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
              <Th>Rank</Th>
              <Th>Email</Th>
              <Th>Role</Th>
              <Th>Last Active</Th>
              <Th>Experience</Th>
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
                  <Td
                    sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    <img
                      src={createImageSrc(member.rankEmblem)}
                      alt="rank insignia"
                    />
                    {member.rank}
                  </Td>
                  <Td>{member.email}</Td>
                  <Td>{member.role}</Td>
                  <Td>{member.lastActive}</Td>
                  <Td>{member.experience}</Td>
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
