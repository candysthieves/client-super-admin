import { z } from 'zod'
import { emailSchema } from '@/shared/model'
import { permissionSchema } from '../../../../permissions/model/schemas/permission-schemas'

export const meResponseSchema = z.object({
  id: z.string(),
  email: emailSchema,
  createdAt: z.iso.datetime(),
  permissions: z.array(permissionSchema),
})
