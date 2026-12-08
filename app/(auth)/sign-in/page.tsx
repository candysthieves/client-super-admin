'use client'

import { SignInForm } from '@/features/auth/signin'
import s from './page.module.scss'

export default function SignInPage() {
  return (
    <div className={s.pageWrapper}>
      <SignInForm />
    </div>
  )
}
