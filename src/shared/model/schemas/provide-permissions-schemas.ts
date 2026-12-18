import { z } from 'zod'
import {
  adminPersonStatusSchema,
  permissionSchema,
  permissionsCollectionSchema,
} from '@/shared/model'

// Get all admins
export const adminPersonSchema = z.object({
  id: z.number().positive(),
  email: z.email(),
  status: adminPersonStatusSchema,
  permissions: permissionsCollectionSchema,
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
})

export const adminPersonResponseSchema = z.array(adminPersonSchema)

// Get all permissions
export const permissionDataSchema = z.object({
  id: z.number().positive(),
  code: permissionSchema,
  description: z.string(),
})

export const permissionDataResponseSchema = z.array(permissionDataSchema)

// Provide permissions to moderator
export const providePermissionsRequestSchema = z.object({
  permissions: permissionsCollectionSchema,
})

export const providePermissionsErrorFieldSchema = z.enum(['permissions'])
