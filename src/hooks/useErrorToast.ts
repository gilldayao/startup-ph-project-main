import { useEffect } from 'react'

import { useRouter } from 'next/router'
import { signOut } from 'next-auth/react'

import { useToast } from '@/components/ui/use-toast'
import { ErrorResponse } from '@/types/types'

type ErrorToastProps = {
  errors?: ErrorResponse
}

export const useErrorToast = (props: ErrorToastProps): void => {
  const { errors } = props
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    if (errors && Object.keys(errors).length !== 0) {
      console.log(errors)
      if (errors.status === 422) {
        toast({
          variant: 'destructive',
          title: `That doesn't look right.`,
          description: `You've entered incorrect form details.`,
        })
      } else if (errors.status === 401) {
        signOut({ redirect: false }).finally(() => {
          toast({
            variant: 'destructive',
            title: `You're not authorized.`,
            description: `Please log in to continue.`,
          })
          router.push(`/${router.query.secret}/login`)
        })
      } else {
        toast({
          variant: 'destructive',
          title: `Uh oh! Something went wrong. [Status: ${errors.status}]`,
          description: errors.message,
        })
      }
    }
  }, [errors])
}
