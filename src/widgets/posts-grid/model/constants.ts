import { PERMISSIONS } from '@/shared/constants'

export const BAN_ICON_SIZE = 24
export const EMPTY_POSTS_TEXT = 'No posts found'
export const POSTS_ERROR_TEXT = 'Failed to load posts. Please try again later'
export const BAN_STATUS_ERROR_TEXT = 'Failed to check the user status. Please try again'

export const POSTS_LIST_BLOCK_USER_INSUFFICIENT_PERMISSION_ALERT_MESSAGE = `You don't have permission ${PERMISSIONS.UsersBlock}`
export const POSTS_LIST_UNBLOCK_USER_INSUFFICIENT_PERMISSION_ALERT_MESSAGE = `You don't have permission ${PERMISSIONS.UsersUnblock}`
