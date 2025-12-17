import { useRouter } from 'next/router'
import { signOut } from 'next-auth/react'

export const useSignOutAndRedirect = () => {
  const router = useRouter()

  signOut({ redirect: false }).then(() => {
    router.push('/')
  })
}
