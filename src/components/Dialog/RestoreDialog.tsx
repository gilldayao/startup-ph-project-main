/* eslint-disable react/function-component-definition */
import React, { useState } from 'react'

import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'

import { toast } from '../ui/use-toast'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { useErrorToast } from '@/hooks/useErrorToast'
import { ErrorResponse } from '@/types/types'

interface RestoreDialogProps {
  open: boolean
  recordId: string
  onClose: () => void
  onRestore: (session: any, id: string) => Promise<{ data: any; errors: ErrorResponse }>
}

export default function RestoreDialog(props: RestoreDialogProps) {
  const { open, recordId, onClose, onRestore } = props
  const [isLoading, setIsLoading] = useState(false)
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})
  const router = useRouter()
  const { data: session } = useSession()
  useErrorToast({ errors: axiosErrors })

  async function onClick() {
    setIsLoading(true)
    const { data, errors } = await onRestore(session, recordId)
    if (errors && errors.errorsArray) {
      setAxiosErrors(errors)
    } else if (data) {
      router.replace({ pathname: router.pathname, query: { ...router.query } }, undefined, {
        scroll: false,
      })
      toast({
        title: `Record restored successfully.`,
        description: `You've successfully restored the record.`,
      })
      onClose()
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Confirm Restore</DialogTitle>
          <DialogDescription>
            Are you sure you want to restore the selected record(s)? Restored records will be
            visible in your records unless archived again.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button variant="accent" onClick={() => onClick()} isLoading={isLoading}>
            Restore
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
