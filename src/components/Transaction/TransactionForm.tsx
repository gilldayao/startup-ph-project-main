import * as React from 'react'
import { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'

import TransactionFormComboFragment from './TransactionFormComboFragment'
import TransactionFormOrderFragment from './TransactionFormOrderFragment'
import RadioGroupInput from '../Input/RadioGroupInput'
import { Calendar } from '../ui/calendar'
import { TimePickerDemo } from '../ui/date-time-picker-v2/time-picker-demo'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { toast } from '../ui/use-toast'

import { transactionStore, transactionUpdate } from '@/api/transactionService'
import AppLayout from '@/components/Layouts/AppLayout'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'
import { paymentStatusOptions } from '@/constants/enum'
import { useErrorToast } from '@/hooks/useErrorToast'
import { setValidationErrors } from '@/lib/setValidationErrors'
import { cn } from '@/lib/utils'
import { Employee } from '@/types/employee'
import { Order } from '@/types/order'
import {
  DropdownData,
  ServiceDropdownData,
  Transaction,
  TransactionForm,
  TransactionFormSchema,
} from '@/types/transaction'
import { ErrorResponse, MultipleComboOption } from '@/types/types'

type TransactionFormPageProps = {
  clientData: DropdownData[]
  mopData: DropdownData[]
  serviceData: ServiceDropdownData[]
  employeeData: DropdownData[]
  transaction?: Transaction
  orders?: Order[]
}

export default function TransactionFormPage(props: TransactionFormPageProps) {
  const { clientData, mopData, serviceData, employeeData, transaction, orders } = props
  const router = useRouter()

  const { data: session } = useSession()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})

  useErrorToast({ errors: axiosErrors })

  let transactionForm: TransactionForm = {
    date_time: new Date(),
  } as TransactionForm
  const formMode = transaction ? 'edit' : 'add'
  const formHeader = formMode === 'add' ? 'Add' : 'Edit'

  const assignedEmployees: MultipleComboOption[] = []

  // filling transaction form on edit mode
  if (transaction) {
    transactionForm = {
      user_id: transaction.user_id,
      client_id: transaction.client_id,
      additional: transaction.additional ?? '',
      mode_of_payment_id: transaction.mode_of_payment_id,
      ref_number: transaction.ref_number ?? '',
      status: transaction.status,
      notes: transaction.notes ?? '',
      discount: transaction.discount ?? '0',
      date_time: new Date(transaction.date_time),
      total: transaction.total,
      service_id: null,
      order_payment: 0,
      items_json: '',
    }

    const employees: Employee[] = transaction.users
    employees.forEach(employee => {
      const option: MultipleComboOption = {
        value: employee.id,
        name: `${employee.first_name} ${employee.last_name}`,
      }
      assignedEmployees.push(option)
    })
  }

  const form = useForm<TransactionForm>({
    resolver: zodResolver(TransactionFormSchema),
    defaultValues: transactionForm,
  })
  const { setError } = form

  async function onSubmit(values: TransactionForm) {
    if (transaction) {
      const { data, errors } = await transactionUpdate(session, values, transaction.id)
      if (errors && errors.errorsArray) {
        setValidationErrors(setError, errors.errorsArray)
        setAxiosErrors(errors)
      } else if (data) {
        router.push(`/${process.env.NEXT_PUBLIC_STAFF_URL}/transactions`)
        toast({
          title: `Transaction edited.`,
          description: `You've successfully edited transaction # ${transaction.id}.`,
        })
      }
    } else {
      const { data, errors } = await transactionStore(session, values)
      if (errors && errors.errorsArray) {
        setValidationErrors(setError, errors.errorsArray)
        setAxiosErrors(errors)
      } else if (data) {
        router.push(`/${process.env.NEXT_PUBLIC_STAFF_URL}/transactions/qr/${data.slug}`)
        toast({
          title: `Transaction created.`,
          description: `You've successfully created transaction # ${data.id}.`,
        })
      }
    }
  }

  return (
    <AppLayout>
      <div className="flex flex-col p-8 font-Inter md:p-12">
        <h1 className="mb-8 text-3xl font-bold">{formHeader} Transaction</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex w-full flex-col gap-5 lg:flex-row">
              {/* Transaction Details */}
              <div className="w-full">
                <h1 className="text-xl font-semibold text-teal-600">Transaction Details</h1>
                <div className="my-4 flex w-full flex-col gap-5">
                  {/* Client, employee, mop, and ref no. */}
                  <TransactionFormComboFragment
                    form={form}
                    clientData={clientData}
                    employeeData={employeeData}
                    mopData={mopData}
                    assignedEmployees={assignedEmployees}
                  />
                  {/* Payment Status */}
                  <RadioGroupInput
                    form={form}
                    name="status"
                    radioItems={paymentStatusOptions}
                    required
                  />
                  {/* Date and Time */}
                  <div className="flex w-full flex-col gap-2">
                    <FormField
                      control={form.control}
                      name="date_time"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-left">Date and Time</FormLabel>
                          <Popover>
                            <FormControl>
                              <PopoverTrigger asChild>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    'w-full flex justify-between text-left font-normal',
                                    !field.value && 'text-muted-foreground',
                                  )}>
                                  {field.value ? (
                                    format(field.value, 'PPP, hh:mm a')
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="mr-2 size-4" />
                                </Button>
                              </PopoverTrigger>
                            </FormControl>
                            <PopoverContent className="w-full p-0">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                captionLayout="dropdown-buttons"
                                fromYear={2003}
                                toYear={2025}
                                initialFocus
                              />
                              <div className="border-t border-border p-3">
                                <TimePickerDemo setDate={field.onChange} date={field.value} />
                              </div>
                            </PopoverContent>
                          </Popover>
                        </FormItem>
                      )}
                    />
                  </div>
                  {/* Additional Notes */}
                  <div className="flex flex-col gap-2">
                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional Notes</FormLabel>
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
                </div>
              </div>

              {/* Divider */}
              <div className="h-0.5 w-full bg-neutral-100 lg:h-full lg:w-0.5" />

              {/* Service Availed and Total Computations */}
              <div className="w-full">
                <h1 className="text-xl font-semibold text-teal-600">Service Availed</h1>
                <TransactionFormOrderFragment
                  form={form}
                  serviceData={serviceData}
                  orders={orders}
                />
              </div>
            </div>
            {/* Buttons */}
            <div className="mt-8 flex justify-end">
              <div className="flex gap-4 ">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className={buttonVariants({})}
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
