import { Member, MemberRaw, MemberRequest, MemberRequestRaw } from 'src/types';

export const requestMapper = (
  requests: MemberRequestRaw[]
): MemberRequest[] | [] => {
  if (requests?.length && requests.length > 0) {
    const mappedRequests = requests.map((request) => ({
      ...request,
      userId: request.user_id,
      createdAt: request.created_at,
      updatedAt: request.updated_at,
      user: membersMapper([request.user])[0],
    }));
    return mappedRequests;
  }
  return [];
};

export const membersMapper = (members: MemberRaw[]): Member[] | [] => {
  if (members?.length && members.length > 0) {
    const mappedMembers = members.map((member) => ({
      ...member,
      lastActive: member.last_active,
      gamesPlayed: member.games_played,
      dateJoined: member.date_joined,
      rankEmblem: member.rank_emblem,
    }));
    return mappedMembers;
  }
  return [];
};
