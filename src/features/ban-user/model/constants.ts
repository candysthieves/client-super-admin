export const USER_ACCESS_CONTROL_ACTION = {
  ban: 'ban',
  unban: 'unban',
} as const

export const USER_ACCESS_CONTROL_DICTIONARY = {
  [USER_ACCESS_CONTROL_ACTION.ban]: {
    modalTitle: 'Ban user',
    description: 'Are you sure you want to ban this user?',
    cancelButton: 'No',
    confirmButton: 'Yes',
    pendingButton: 'Banning...',
  },
  [USER_ACCESS_CONTROL_ACTION.unban]: {
    modalTitle: 'Unblock user',
    description: 'Are you sure you want to unblock this user?',
    cancelButton: 'No',
    confirmButton: 'Yes',
    pendingButton: 'Unblocking...',
  },
} as const
