import React, { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'

import { Button } from '../ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { toast } from '../ui/use-toast'

import { clientStore, clientUpdate } from '@/api/clientService'
import AppLayout from '@/components/Layouts/AppLayout'
import { useErrorToast } from '@/hooks/useErrorToast'
import { setValidationErrors } from '@/lib/setValidationErrors'
import { Client, CombinedForm, CombinedFormSchema } from '@/types/client'
import { ErrorResponse } from '@/types/types'

type ClientFormProps = {
  client?: Client
}

export default function ClientForm(props: ClientFormProps) {
  const { client } = props
  const router = useRouter()
  const { data: session } = useSession()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})

  useErrorToast({ errors: axiosErrors })

  const form = useForm<CombinedForm>({
    resolver: zodResolver(CombinedFormSchema),
    defaultValues: {
      first_name: client?.first_name || '',
      middle_name: client?.middle_name || '',
      last_name: client?.last_name || '',
      contact_number: client?.contact_number || '',
      email: client?.email || '',
      notes: client?.notes || '',
      street: client?.address?.street || '',
      barangay: client?.address?.barangay || '',
      city: client?.address?.city || '',
    },
  })

  const { setError } = form
  async function onSubmit(values: CombinedForm) {
    if (client) {
      const { data, errors } = await clientUpdate(session, client.id, values)
      if (errors && errors.errorsArray) {
        setValidationErrors(setError, errors.errorsArray)
        setAxiosErrors(errors)
      } else if (data) {
        router.push(`/${router.query.secret}/clients`)
        toast({
          title: `Client Updated.`,
          description: `You've successfully updated a client record for ${data.first_name} ${data.last_name}.`,
        })
      }
    } else {
      const { data, errors } = await clientStore(session, values)
      if (errors && errors.errorsArray) {
        setValidationErrors(setError, errors.errorsArray)
        setAxiosErrors(errors)
      } else if (data) {
        router.push(`/${router.query.secret}/clients`)
        toast({
          title: `Client created.`,
          description: `You've successfully created a client record for ${data.first_name} ${data.last_name}.`,
        })
      }
    }
  }

  const formHeader = client ? 'Edit' : 'Add'

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - {formHeader} Client</title>
      </Head>
      <div className="flex flex-col p-8 font-Inter md:p-12">
        <h1 className="mb-8 text-3xl font-bold">{formHeader} Client</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            {/* Client Information */}
            <h1 className="text-xl font-semibold text-teal-600">Client Information</h1>
            <div className="my-4 flex flex-col gap-5">
              <div className="flex flex-col justify-between gap-2 lg:flex-row">
                {/* First Name */}
                <div className="flex w-full flex-col gap-2">
                  <FormField
                    control={form.control}
                    name="first_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="first_name">
                          First Name <span className="text-red-700">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="First Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {/* Middle Name */}
                <div className="flex w-full flex-col gap-2">
                  <FormField
                    control={form.control}
                    name="middle_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="middle_name">Middle Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Middle Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {/* Last Name */}
                <div className="flex w-full flex-col gap-2">
                  <FormField
                    control={form.control}
                    name="last_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="last_name">
                          Last Name <span className="text-red-700">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="Last Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <h1 className="text-xl font-semibold text-teal-600">Contact Information</h1>
            <div className="my-4 flex flex-col gap-5">
              <div className="flex flex-col justify-between gap-2 lg:flex-row">
                {/* Contact Number */}
                <div className="flex w-full flex-col gap-2">
                  <FormField
                    control={form.control}
                    name="contact_number"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="contact_number">Contact Number</FormLabel>
                        <FormControl>
                          <Input placeholder="09XX XXX XXXX" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {/* Email Address */}
                <div className="flex w-full flex-col gap-2">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="email">Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="your@mail.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>

            {/* Client Address */}
            <h1 className="text-xl font-semibold text-teal-600">Client Address</h1>
            <div className="my-4 flex flex-col gap-5">
              <div className="flex flex-col justify-between gap-2 lg:flex-row">
                {/* Street */}
                <div className="flex w-full flex-col gap-2">
                  <FormField
                    control={form.control}
                    name="street"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="street">Street</FormLabel>
                        <FormControl>
                          <Input placeholder="Street" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {/* Barangay */}
                <div className="flex w-full flex-col gap-2">
                  <FormField
                    control={form.control}
                    name="barangay"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="barangay">Barangay</FormLabel>
                        <FormControl>
                          <Input placeholder="Barangay" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {/* City */}
                <div className="flex w-full flex-col gap-2">
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="city">City</FormLabel>
                        <FormControl>
                          <Input placeholder="City" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="flex flex-col gap-2">
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="notes">Additional Notes</FormLabel>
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
                <Button
                  type="submit"
                  className="w-full"
                  isLoading={form.formState.isSubmitting || form.formState.isSubmitSuccessful}>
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
