import { Permissions } from './permissions'
export type Permission = (typeof Permissions)[keyof typeof Permissions]
