/* eslint-disable react/function-component-definition */
import React, { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { toast } from '../ui/use-toast'

import { categoryStore } from '@/api/categoryService'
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
import { CategoryForm, CategoryFormSchema } from '@/types/category'
import { ErrorResponse } from '@/types/types'

type AddServiceCategoryDialogProps = {
  open: boolean
  onClose: () => void
}

export default function AddServiceCategoryDialog(props: AddServiceCategoryDialogProps) {
  const { open, onClose } = props
  const router = useRouter()
  const { data: session } = useSession()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})

  useErrorToast({ errors: axiosErrors })

  const form = useForm<CategoryForm>({
    resolver: zodResolver(CategoryFormSchema),
  })

  const { setError } = form

  async function onSubmit(values: CategoryForm) {
    const { data, errors } = await categoryStore(session, values)
    if (errors && errors.errorsArray) {
      setValidationErrors(setError, errors.errorsArray)
      setAxiosErrors(errors)
    } else if (data) {
      router.reload()
      toast({
        title: `Service Category created.`,
        description: `You've successfully created a service category record for ${data.name}.`,
      })
      onClose()
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} id="category_add">
        <Dialog open={open} onOpenChange={onClose}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Service Category</DialogTitle>
            </DialogHeader>
            {/* Service Category */}
            <div className="flex w-full flex-col gap-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="name">
                      Service Category Name <span className="text-red-700">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Service Category Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <div>
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </div>
              </DialogClose>
              <Button type="submit" form="category_add" isLoading={form.formState.isSubmitting}>
                Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </form>
    </Form>
  )
}
