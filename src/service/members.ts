import { Member, MemberRaw } from 'src/types';

export const membersMapper = (members: MemberRaw[]): Member[] | [] => {
  if (members?.length && members.length > 0) {
    const mappedMembers = members.map((member) => ({
      ...member,
      lastActive: member.last_active,
      gamesPlayed: member.games_played,
      dateJoined: member.date_joined,
    }));
    return mappedMembers;
  }
  return [];
};
