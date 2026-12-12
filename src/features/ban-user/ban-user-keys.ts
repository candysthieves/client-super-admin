export const banUserKeys = {
  all: ['banUser'] as const,
  reasons: () => [...banUserKeys.all, 'reasons'] as const,
  ban: () => [...banUserKeys.all, 'ban'] as const,
  unBan: () => [...banUserKeys.all, 'unBan'] as const,
}
