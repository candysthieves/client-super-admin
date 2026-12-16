export const providePermissionsKeys = {
  all: ['permission'] as const,
  permissions: () => [...providePermissionsKeys.all, 'permissions'] as const,
  admins: () => [...providePermissionsKeys.all, 'admins'] as const,
}
