export const providePermissionsKeys = {
  all: ['permissions'] as const,
  permissions: () => [...providePermissionsKeys.all, 'list'] as const,
  admins: () => [...providePermissionsKeys.all, 'admins'] as const,
  // admins: (params?: GetAllAdminsParams) =>
  //   [...providePermissionsKeys.all, 'admins', params] as const, // Если будут фильтры для администраторов
}
