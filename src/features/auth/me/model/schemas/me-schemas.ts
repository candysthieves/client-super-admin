import { z } from 'zod'
import { emailSchema } from '@/shared/model'
import { permissionSchema } from '../../../../permissions/model/schemas/permission-schemas'

export enum UserStatus {
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
}

export const userStatusSchema = z.enum(UserStatus)

export const meResponseSchema = z.object({
  id: z.string(),
  email: emailSchema,
  status: userStatusSchema,
  createdAt: z.iso.datetime(),
  permissions: z.array(permissionSchema),
})
