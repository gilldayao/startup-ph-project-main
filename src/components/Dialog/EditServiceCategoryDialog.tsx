/* eslint-disable react/function-component-definition */
import React, { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { toast } from '../ui/use-toast'

import { categoryUpdate } from '@/api/categoryService'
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
import { Category, CategoryForm, CategoryFormSchema } from '@/types/category'
import { ErrorResponse } from '@/types/types'

type EditServiceCategoryDialogProps = {
  open: boolean
  onClose: () => void
  dataCategory: Category
}

export default function EditServiceCategoryDialog(props: EditServiceCategoryDialogProps) {
  const { open, onClose, dataCategory } = props
  const router = useRouter()
  const { data: session } = useSession()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})

  useErrorToast({ errors: axiosErrors })

  const formValues = dataCategory || {}

  const form = useForm<CategoryForm>({
    resolver: zodResolver(CategoryFormSchema),
    defaultValues: {
      ...formValues,
    },
  })

  const { setError } = form

  async function onSubmit(values: CategoryForm) {
    const { data, errors } = await categoryUpdate(session, dataCategory.id, values)
    if (errors && errors.errorsArray) {
      setValidationErrors(setError, errors.errorsArray)
      setAxiosErrors(errors)
    } else if (data) {
      router.reload()
      toast({
        title: `Service Category Updated.`,
        description: `You've successfully updated a service category record for ${data.name}.`,
      })
      onClose()
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} id="category_edit">
        <Dialog open={open} onOpenChange={onClose}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit Service Category</DialogTitle>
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
              <Button type="submit" form="category_edit" isLoading={form.formState.isSubmitting}>
                Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </form>
    </Form>
  )
}
