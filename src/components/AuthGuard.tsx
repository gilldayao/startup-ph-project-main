import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'

import { toast } from './ui/use-toast'

import { UserRoles } from '@/types/types'

type AuthGuardProps = {
  role: UserRoles
  children: JSX.Element
}

export function AuthGuard(props: AuthGuardProps) {
  const { role, children } = props
  const router = useRouter()
  const secret = router.query.secret as string
  const { status, data: session } = useSession({
    required: true,
    onUnauthenticated() {
      if (secret === process.env.NEXT_PUBLIC_STAFF_URL) {
        router.push(`/${process.env.NEXT_PUBLIC_STAFF_URL}/login`)
        // toast({
        //   variant: 'destructive',
        //   title: `You're not authorized.`,
        //   description: `Please log in to continue.`,
        // })
      } else router.push('/404')
    },
  })

  const user = session?.user.user
  if (status !== 'loading') {
    if (secret !== process.env.NEXT_PUBLIC_STAFF_URL) {
      router.push('/404')
      return null
    }
    if (role === 'manager' && user.role === 'staff') {
      toast({
        variant: 'destructive',
        title: `Uh oh! Something went wrong.`,
        description: 'You do not have manager access to this page.',
      })
      router.push(`/${process.env.NEXT_PUBLIC_STAFF_URL}/dashboard`)
    } else return children
  }

  return null
}
