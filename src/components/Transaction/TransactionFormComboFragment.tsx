import React, { useEffect } from 'react'

import { QrCode } from 'lucide-react'
import Image from 'next/image'
import { UseFormReturn } from 'react-hook-form'

import ComboboxInput from '../Input/ComboboxInput'
import { FancyMultiSelect } from '../ui/fancy-multi-select'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { DropdownData, TransactionForm } from '@/types/transaction'
import { ComboOption, MultipleComboOption } from '@/types/types'

type TransactionFormComboFragmentProps = {
  form: UseFormReturn<TransactionForm>
  clientData: DropdownData[]
  employeeData: DropdownData[]
  mopData: DropdownData[]
  assignedEmployees: MultipleComboOption[]
}
export default function TransactionFormComboFragment(props: TransactionFormComboFragmentProps) {
  const { form, clientData, employeeData, mopData, assignedEmployees } = props

  let clientComboOptions: ComboOption[] = []
  if (clientData) {
    clientComboOptions = Object.values(clientData).map((client: any) => ({
      name: client.name,
      id: client.id,
    }))
  }

  let employeeComboOptions: MultipleComboOption[] = []
  if (employeeData) {
    employeeComboOptions = Object.values(employeeData).map((employee: any) => ({
      name: employee.name,
      value: employee.id,
    }))
  }

  let mopComboOptions: ComboOption[] = []
  if (mopData) {
    mopComboOptions = Object.values(mopData).map(mop => ({
      name: mop.name,
      id: mop.id,
    }))
  }

  const initialQrCodeImage = mopData.find(
    mop => String(mop.id) === String(form.getValues().mode_of_payment_id),
  )?.image
  const [qrCodeImage, setQrCodeImage] = React.useState(initialQrCodeImage || '')

  useEffect(() => {
    const modeOfPaymentId = form.watch('mode_of_payment_id')
    if (modeOfPaymentId === 1) {
      form.setValue('ref_number', '')
    }
    setQrCodeImage(mopData.find(mop => String(mop.id) === String(modeOfPaymentId))?.image || '')
  }, [form.watch('mode_of_payment_id')])

  return (
    <div className="flex w-full flex-col gap-5">
      <ComboboxInput
        data={clientComboOptions}
        form={form}
        name="client_id"
        label="client"
        required
      />
      <FormField
        control={form.control}
        name="user_id"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              Employee/s <span className="text-red-700">*</span>
            </FormLabel>
            <FormControl>
              <FancyMultiSelect
                data={employeeComboOptions}
                placeholder="Select employees..."
                onChange={values => {
                  field.onChange(values.map(({ value }) => value))
                }}
                {...(assignedEmployees && assignedEmployees.length > 0
                  ? { defaultOptions: assignedEmployees }
                  : {})}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="flex gap-4">
          <div className="w-full md:w-60">
            <ComboboxInput
              data={mopComboOptions}
              form={form}
              name="mode_of_payment_id"
              label="mode of payment"
              required
            />
          </div>
          {form.watch('mode_of_payment_id') > 1 && (
            <Dialog>
              <DialogTrigger asChild>
                <Button className="mt-[22px] w-max">
                  <QrCode />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>QR Code</DialogTitle>
                </DialogHeader>
                <div className="flex w-full justify-center">
                  {qrCodeImage && (
                    <Image
                      className="size-full"
                      src={qrCodeImage || ''}
                      alt="MOP QR Code"
                      width={0}
                      height={0}
                      sizes="100vh"
                    />
                  )}
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
        {form.watch('mode_of_payment_id') !== 1 && (
          <FormField
            control={form.control}
            name="ref_number"
            render={({ field }) => (
              <FormItem className="flex w-full flex-col gap-0">
                <FormLabel>Reference No.</FormLabel>
                <FormControl>
                  <Input placeholder="Reference No." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
      </div>
    </div>
  )
}
