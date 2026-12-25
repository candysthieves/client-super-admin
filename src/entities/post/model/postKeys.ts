export const postKeys = {
  all: ['posts'] as const,
  post: (postId: string) => [...postKeys.all, 'post', postId] as const,
}
