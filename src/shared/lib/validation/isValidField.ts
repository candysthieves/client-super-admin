import type { LoginField } from '@/shared/model'
import type {
  BanUserErrorField,
  DeletePostErrorField,
  DeleteUserErrorField,
  EditPostErrorField,
  LoginErrorField,
  ProvidePermissionsErrorField,
  VerifyUserErrorField,
} from '@/shared/types'
// isValidErrorLoginField !== isValidLoginField согласно ответам от бэкенда => далее будут две разных функции-валидатора:
// используем для проверки Domain ошибки при sign-in
import {
  VALID_BAN_USER_ERROR_FIELDS,
  VALID_DELETE_POST_ERROR_FIELDS,
  VALID_DELETE_USER_ERROR_FIELDS,
  VALID_EDIT_POST_ERROR_FIELDS,
  VALID_LOGIN_ERROR_FIELDS,
  VALID_LOGIN_FIELDS,
  VALID_VERIFY_USER_ERROR_FIELDS,
  VALID_PROVIDE_PERMISSION_ERROR_FIELDS,
} from '@/shared/constants'

export const isValidErrorLoginField = (field: string): field is LoginErrorField => {
  return VALID_LOGIN_ERROR_FIELDS.includes(field as LoginErrorField)
}

// используем для setError соотвествующего поля формы sign-in при Validation Error
export const isValidLoginField = (field: string): field is LoginField => {
  return VALID_LOGIN_FIELDS.includes(field as LoginField)
}

// используем для проверки Domain ошибки при delete user from users list
export const isValidDeleteUserField = (field: string): field is DeleteUserErrorField => {
  return VALID_DELETE_USER_ERROR_FIELDS.includes(field as DeleteUserErrorField)
}

// используем для проверки Domain ошибки при ban user in users list
export const isValidBanUserField = (field: string): field is BanUserErrorField => {
  return VALID_BAN_USER_ERROR_FIELDS.includes(field as BanUserErrorField)
}

// используем для проверки Domain ошибки при verify/unverify user from users list
export const isValidVerifyUserField = (field: string): field is VerifyUserErrorField => {
  return VALID_VERIFY_USER_ERROR_FIELDS.includes(field as VerifyUserErrorField)
}

// используем для проверки Domain / Validation ошибок при provide permissions
export const isValidProvidePermissionsField = (
  field: string
): field is ProvidePermissionsErrorField => {
  return VALID_PROVIDE_PERMISSION_ERROR_FIELDS.includes(field as ProvidePermissionsErrorField)
}

// используем для проверки Domain ошибки при delete post
export const isValidDeletePostField = (field: string): field is DeletePostErrorField => {
  return VALID_DELETE_POST_ERROR_FIELDS.includes(field as DeletePostErrorField)
}

// используем для проверки Domain ошибки при edit post
export const isValidEditPostField = (field: string): field is EditPostErrorField => {
  return VALID_EDIT_POST_ERROR_FIELDS.includes(field as EditPostErrorField)
}
