import { Permissions } from '@/features/permissions/permissions'

export type Permission = (typeof Permissions)[keyof typeof Permissions]
