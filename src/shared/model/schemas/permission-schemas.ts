import { z } from 'zod'
import { PERMISSIONS } from '../../constants'
import { Permission } from '../../types'

export const permissionSchema = z.enum(Object.values(PERMISSIONS) as [Permission, ...Permission[]])
export const permissionsCollectionSchema = z.array(permissionSchema)
