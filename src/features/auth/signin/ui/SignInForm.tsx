'use client'

import { Button, Typography } from '@candy.thieves/ui-kit-lumos'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { SubmitHandler, useForm } from 'react-hook-form'
import type { LoginRequest } from '@/shared/model'
import { mapLoginDomainError, mapLoginValidationError } from '@/features/auth/signin/model/lib'
import { useLogin } from '@/features/auth/signin/model/mutations/use-login'
import { ApiError, isErrorResponse } from '@/shared/api'
import { SIGN_IN_SUCCESS_MESSAGE, SIGN_IN_SUCCESS_TITLE } from '@/shared/constants'
import { loginSchema } from '@/shared/model'
import { FormInput, FormPasswordInput, ToastError, ToastSuccess } from '@/shared/ui'
import s from './SignInForm.module.scss'

export const SignInForm = () => {
  const router = useRouter()
  const { mutate: loginUser, isPending } = useLogin()

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isValid },
  } = useForm<LoginRequest>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit: SubmitHandler<LoginRequest> = data => {
    loginUser(data, {
      onSuccess: () => {
        ToastSuccess({
          title: SIGN_IN_SUCCESS_TITLE,
          message: SIGN_IN_SUCCESS_MESSAGE,
        })

        router.replace('/users')
      },

      onError: (error: unknown) => {
        if (error instanceof ApiError && isErrorResponse(error.data)) {
          const isValidationError = mapLoginValidationError(error, setError)
          const isDomainError = mapLoginDomainError(error, setError)

          if (isValidationError) {
            ToastError({
              title: 'Validation Error',
              messages: error.data.errorsMessages,
            })
          } else if (isDomainError) {
            ToastError({
              title: 'Domain Error',
              messages: error.data.errorsMessages,
            })
          }
          return
        }
        ToastError({ messages: 'Something went wrong. Please try again.' })
      },
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={s.formContainer}>
      <Typography
        variant={'h1'}
        color={'var(--color-text-primary)'}
        align={'center'}
        mb={'1.25rem'}
      >
        Sign In
      </Typography>

      <div className={s.fieldsGroup}>
        <FormInput
          placeholder={'Epam@epam.com'}
          control={control}
          name={'email'}
          label={'Email'}
          type={'email'}
          error={errors.email?.message}
        />

        <div className={s.passwordFieldControl}>
          <FormPasswordInput
            control={control}
            name={'password'}
            label={'Password'}
            placeholder={'**********'}
            error={errors.password?.message}
          />
        </div>
      </div>

      <Button type={'submit'} fullWidth disabled={!isValid || isPending}>
        Sign In
      </Button>
    </form>
  )
}
