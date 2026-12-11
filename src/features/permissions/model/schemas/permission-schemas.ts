import { z } from 'zod'
import type { Permission } from '../types'
import { Permissions } from '../permissions'

export const permissionSchema = z.enum(Object.values(Permissions) as [Permission, ...Permission[]])
