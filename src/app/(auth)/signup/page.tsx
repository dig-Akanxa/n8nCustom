import { RegisterForm } from '@/features/auth/components/register-form'
import { requireAuth } from '@/lib/auth-utils'
import React from 'react'

const SignUp = async() => {
   await requireAuth()
  return (
    <div>
        <RegisterForm />
    </div>
  )
}

export default SignUp