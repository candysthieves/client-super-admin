// Список доступных permissions
export const Permissions = {
  // Users
  UsersRead: 'users:read',
  UsersDelete: 'users:delete',
  UsersBlock: 'users:block',
  UsersUnblock: 'users:unblock',
  // Posts
  PostsRead: 'posts:read',
  PostsDelete: 'posts:delete',
  // Payments
  PaymentsRead: 'payments:read',
  // Statistics
  // StatisticsRead: 'statistics:read', // added
  // Other
  PremiumGrant: 'premium:grant',
  VerificationApprove: 'verification:approve',
  RolesManage: 'roles:manage',
  AuditRead: 'audit:read',
  // Special
  AllSuperAdmin: 'X',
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
// API - Проверка полномочий на сервере (со стороны backend)
