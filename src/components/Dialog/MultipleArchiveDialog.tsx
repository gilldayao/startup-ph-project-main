/* eslint-disable react/function-component-definition */
import React, { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { Textarea } from '../ui/textarea'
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
import { setValidationErrors } from '@/lib/setValidationErrors'
import { ArchiveForm, ArchiveFormSchema } from '@/types/archive'
import { ErrorResponse } from '@/types/types'

interface MultipleArchiveDialogProps {
  open: boolean
  recordIds: string[]
  onClose: () => void
  onDelete: (
    session: any,
    id: string,
    values: ArchiveForm,
  ) => Promise<{ data: any; errors: ErrorResponse }>
  setRowSelection: React.Dispatch<React.SetStateAction<any>>
}

export default function MultipleArchiveDialog(props: MultipleArchiveDialogProps) {
  const { open, recordIds, onClose, onDelete, setRowSelection } = props
  const router = useRouter()
  const { data: session } = useSession()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})

  useErrorToast({ errors: axiosErrors })

  const form = useForm<ArchiveForm>({
    resolver: zodResolver(ArchiveFormSchema),
    defaultValues: {},
  })
  const { setError } = form

  async function onSubmit(values: ArchiveForm) {
    console.log(values)
    await Promise.all(recordIds.map(id => onDelete(session, id, values)))
      .then(() => {
        toast({
          title: `${recordIds.length} Records(s) Archived`,
          description: `You've successfully archived the selected record(s).`,
        })
      })
      .catch(error => {
        console.log(error)
        setValidationErrors(setError, error.errorsArray)
        setAxiosErrors(error)
      })
      .finally(() => {
        router.replace({ pathname: router.pathname, query: { ...router.query } }, undefined, {
          scroll: false,
        })
        setRowSelection({})
        onClose()
      })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} id="archive" className="hidden">
        <Dialog open={open} onOpenChange={onClose}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Confirm Archive</DialogTitle>
              <DialogDescription>
                Are you sure you want to archive the selected record(s)? This record will be kept in
                your archives unless it is restored.
              </DialogDescription>
            </DialogHeader>
            <div className="">
              <FormField
                control={form.control}
                name="archived_reason"
                defaultValue=""
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="archived_reason">
                      Reason for archiving <span className="text-red-700">*</span>
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Please enter the reason for archiving this record."
                        className="resize-none"
                        {...field}
                        value={field.value || ''}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button
                type="submit"
                variant="destructive"
                form="archive"
                isLoading={form.formState.isSubmitting}>
                Archive
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </form>
    </Form>
  )
}
