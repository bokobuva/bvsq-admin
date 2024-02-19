import { Rank, RankRaw } from 'src/types';

export const ranksMapper = (ranks: RankRaw[]): Rank[] | [] => {
  if (ranks?.length && ranks.length > 0) {
    const mappedRanks = ranks.map((rank) => ({
      ...rank,
      minimumExperience: rank.minimum_experience,
    }));
    return mappedRanks;
  }
  return [];
};
