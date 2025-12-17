import React, { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import Head from 'next/head'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'

import SampleImage from '../../../public/images/SampleImage1.jpg'
import ComboboxInput from '../Input/ComboboxInput'
import ImageInput from '../Input/ImageInput'
import RadioGroupInput from '../Input/RadioGroupInput'
import AppLayout from '../Layouts/AppLayout'
import { Button } from '../ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { toast } from '../ui/use-toast'

import { itemStore, itemUpdate } from '@/api/itemService'
import { itemSubcategory, statusOptions } from '@/constants/enum'
import { useErrorToast } from '@/hooks/useErrorToast'
import { setValidationErrors } from '@/lib/setValidationErrors'
import { Category } from '@/types/category'
import { Item, ItemForm, ItemFormSchema } from '@/types/item'
import { ComboOption, ErrorResponse } from '@/types/types'

type ServiceFormProps = {
  dataItem?: Item
  dataCategory: Category[]
}

export default function ServiceForm(props: ServiceFormProps) {
  const { dataItem, dataCategory } = props
  const router = useRouter()
  const { data: session } = useSession()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})
  const [preview, setPreview] = useState('')

  useErrorToast({ errors: axiosErrors })

  let comboOptions: ComboOption[] = []
  if (dataCategory) {
    comboOptions = Object.values(dataCategory).map((category: any) => ({
      name: category.name,
      id: category.id,
    }))
  }

  const formValues = dataItem || {}

  const form = useForm<ItemForm>({
    resolver: zodResolver(ItemFormSchema),
    defaultValues: {
      ...formValues,
      image: null,
    },
  })
  const { setError } = form
  async function onSubmit(values: ItemForm) {
    if (dataItem) {
      const { data, errors } = await itemUpdate(session, dataItem.id, values)
      if (errors && errors.errorsArray) {
        setValidationErrors(setError, errors.errorsArray)
        setAxiosErrors(errors)
      } else if (data) {
        router.back()
        toast({
          title: `Service / Item Updated.`,
          description: `You've successfully updated a service / item record for ${data.name}.`,
        })
      }
    } else {
      const { data, errors } = await itemStore(session, values)
      if (errors && errors.errorsArray) {
        setValidationErrors(setError, errors.errorsArray)
        setAxiosErrors(errors)
      } else if (data) {
        router.back()
        toast({
          title: `Service / Item created.`,
          description: `You've successfully created a service / item record for ${data.name}.`,
        })
      }
    }
  }

  const formHeader = dataItem ? 'Edit' : 'Add'

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - {formHeader} Service / Items</title>
      </Head>
      <div className="flex flex-col p-8 font-Inter md:p-12">
        <h1 className="mb-8 text-3xl font-bold">{formHeader} Service</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="lw-full flex flex-col gap-5 lg:flex-row">
              {/* Left */}
              <div className="w-full">
                <div className="flex w-full flex-col gap-5">
                  {/* Service Name */}
                  <div className="flex w-full flex-col gap-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel htmlFor="name">
                            Service Name <span className="text-red-700">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="Service Name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  {/* Price */}
                  <div className="flex w-full flex-col gap-2">
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel htmlFor="price">
                            Price <span className="text-red-700">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="0.00" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  {/* Category */}
                  <div className="flex w-full flex-col gap-2">
                    <div className="w-full">
                      <ComboboxInput
                        data={comboOptions}
                        form={form}
                        name="category_id"
                        label="category"
                        required
                      />
                    </div>
                  </div>
                  {/* Subcategory */}
                  <div>
                    <RadioGroupInput
                      form={form}
                      name="subcategory"
                      radioItems={itemSubcategory}
                      required
                    />
                  </div>

                  {/* Status */}
                  <div>
                    <RadioGroupInput
                      form={form}
                      name="status"
                      radioItems={statusOptions}
                      required
                    />
                  </div>
                </div>
              </div>
              {/* Right */}
              <div className="w-full">
                {/* Upload Image */}
                <div className="flex w-full flex-col gap-2">
                  <Image
                    src={preview || dataItem?.image || SampleImage}
                    className="flex h-[235px] w-full items-center justify-center rounded-lg bg-gray-300 object-cover lg:h-[322px]"
                    alt="Service Image"
                    width={0}
                    height={0}
                    sizes="100vw"
                  />
                  <ImageInput form={form} setPreview={setPreview} />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-8 flex flex-col gap-2">
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="description">Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Write your remarks here"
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

            {/* Buttons */}
            <div className="mt-8 flex justify-end">
              <div className="flex gap-4 ">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
                <Button type="submit" className="w-full" isLoading={form.formState.isSubmitting}>
                  Save
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </AppLayout>
  )
}
