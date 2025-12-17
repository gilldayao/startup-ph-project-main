/* eslint-disable react/function-component-definition */
import React, { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'

import ImageInput from '../Input/ImageInput'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { toast } from '../ui/use-toast'

import { mopStore } from '@/api/mopService'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useErrorToast } from '@/hooks/useErrorToast'
import { setValidationErrors } from '@/lib/setValidationErrors'
import { ModeOfPaymentForm, ModeOfPaymentFormSchema } from '@/types/mop'
import { ErrorResponse } from '@/types/types'

type AddModeOfPaymentDialogProps = {
  open: boolean
  onClose: () => void
}

export default function AddModeOfPaymentDialog(props: AddModeOfPaymentDialogProps) {
  const { open, onClose } = props
  const router = useRouter()
  const { data: session } = useSession()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})
  const [preview, setPreview] = useState('')

  useErrorToast({ errors: axiosErrors })

  const form = useForm<ModeOfPaymentForm>({
    resolver: zodResolver(ModeOfPaymentFormSchema),
  })

  const { setError } = form

  async function onSubmit(values: ModeOfPaymentForm) {
    const { data, errors } = await mopStore(session, values)
    if (errors && errors.errorsArray) {
      setValidationErrors(setError, errors.errorsArray)
      setAxiosErrors(errors)
    } else if (data) {
      router.reload()
      toast({
        title: `Mode of Payment created.`,
        description: `You've successfully created a mode of payment record for ${data.name}.`,
      })
      onClose()
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} id="mop_add">
        <Dialog open={open} onOpenChange={onClose}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Mode of Payment</DialogTitle>
            </DialogHeader>
            {/* Mode of Payment */}
            <div className="flex w-full flex-col gap-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="name">
                      Mode of Payment Name <span className="text-red-700">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Mode of Payment Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            {/* Upload QR Code Image */}
            <div className="flex w-full flex-col gap-2">
              {preview && (
                <Image
                  src={preview}
                  className="flex size-full items-center justify-center rounded-lg bg-gray-300 object-cover"
                  alt="Mode of Payment Image"
                  width={0}
                  height={0}
                  sizes="100vw"
                />
              )}
              <ImageInput form={form} setPreview={setPreview} />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <div>
                  <Button type="button" variant="outline" onClick={() => setPreview('')}>
                    Cancel
                  </Button>
                </div>
              </DialogClose>
              <Button type="submit" form="mop_add" isLoading={form.formState.isSubmitting}>
                Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </form>
    </Form>
  )
}
