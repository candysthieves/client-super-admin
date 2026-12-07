// Список доступных permissions
export const Permissions = {
  UsersRead: 'users:read',
  UsersDelete: 'users:delete',
  UsersBlock: 'users:block',
  UsersUnblock: 'users:unblock',

  PostsRead: 'posts:read',
  PostsDelete: 'posts:delete',

  PaymentsRead: 'payments:read',

  StatisticsRead: 'statistics:read',

  // PremiunGrant: 'premium:grant',
  // VerificationApprove: 'verification:approve',
  // RolesManage: 'roles:manage',
  // AuditRead: 'audit:read',
} as const

// // Moderator
// users:read
// users:block
// users:unblock
// posts:read
// posts:delete
// // Admin
// users:read
// users:delete
// users:block
// users:unblock
// posts:read
// posts:delete
// payments:read
// premium:grant
// verification:approve
// roles:manage

// permissions используются для:
// Sidebar - Отображение доступных разделов
// Routes	- Проверка доступа к страницам
// Components	- Отображение доступных компонентов
// Buttons - Управление доступностью действий
// API - Проверка полномочий на сервере (со сторони backend)
