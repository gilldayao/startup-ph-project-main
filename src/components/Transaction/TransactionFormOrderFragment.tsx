import React, { useState, useEffect } from 'react'

import { Trash2 } from 'lucide-react'
import { UseFormReturn } from 'react-hook-form'

import { Button } from '../ui/button'
import { FancyMultiSelect } from '../ui/fancy-multi-select'

import { FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Cart } from '@/types/interfaces'
import { Order } from '@/types/order'
import { ServiceDropdownData, TransactionForm } from '@/types/transaction'
import { MultipleComboOption } from '@/types/types'

type TransactionFormOrderFragmentProps = {
  form: UseFormReturn<TransactionForm>
  serviceData: ServiceDropdownData[]
  orders?: Order[]
}

export default function TransactionFormOrderFragment(props: TransactionFormOrderFragmentProps) {
  const { form, serviceData, orders } = props
  const [divs, setDivs] = useState<Cart[]>([])
  const [resetSelected, setResetSelected] = useState(false)
  const maxItems = 10
  const maxQty = 15

  let serviceComboOptions: MultipleComboOption[] = []
  if (serviceData) {
    serviceComboOptions = Object.values(serviceData).map(service => ({
      name: service.name,
      value: service.id,
      category: service.category_name,
    }))
  }

  const updateFormValues = (updatedDivs: any[], totalPayment: number) => {
    const updateDiscount = form.getValues('discount')
    const updateAdditional = form.getValues('additional')

    let adjustedTotal = totalPayment

    if (updateAdditional) {
      adjustedTotal += parseFloat(updateAdditional)
    }

    if (updateDiscount) {
      adjustedTotal -= parseFloat(updateDiscount)
    }

    const formattedTotal = parseFloat(adjustedTotal.toFixed(2))
    form.setValue('total', formattedTotal)

    const formattedOrderPayment = parseFloat(totalPayment.toFixed(2))
    form.setValue('order_payment', formattedOrderPayment)
    form.setValue('items_json', JSON.stringify(updatedDivs))
  }

  const handleAddDiv = () => {
    const serviceIds = form.getValues('service_id') as unknown as string[]
    setResetSelected(true)
    if (serviceIds && serviceIds.length > 0) {
      const selectedServices = serviceIds
        .map(serviceId =>
          serviceData.find(service => service.id.toString() === serviceId.toString()),
        )
        .filter(Boolean)

      if (divs.length + selectedServices.length <= maxItems) {
        selectedServices.forEach(selectedService => {
          if (selectedService) {
            const selectedPrice = selectedService.price
            const serviceExists = divs.some(div => div.serviceId === selectedService.id)

            if (
              divs.length < maxItems &&
              selectedService !== null &&
              selectedPrice !== null &&
              !serviceExists
            ) {
              setDivs(prevDivs => [
                ...prevDivs,
                {
                  id: parseInt(selectedService.id, 10),
                  name: selectedService.name,
                  orderId: '',
                  serviceId: selectedService.id,
                  price: selectedPrice,
                  qty: 1,
                },
              ])

              setDivs(updatedDivs => {
                const totalPayment = updatedDivs.reduce(
                  (total, div) => total + parseFloat(div.price.toString()) * div.qty,
                  0,
                )
                updateFormValues(updatedDivs, totalPayment)
                return updatedDivs
              })
            }
          }
        })
      }
    }
  }

  const handleQtyChange = (id: number, newQty: string) => {
    setDivs(prevDivs => {
      const updatedDivs = prevDivs.map(div => {
        if (div.id === id) {
          const qty = parseFloat(newQty) || 0
          return { ...div, qty: Math.min(qty, maxQty) }
        }
        return div
      })
      const totalPayment = updatedDivs.reduce(
        (total, div) => total + parseFloat(div.price.toString()) * div.qty,
        0,
      )
      updateFormValues(updatedDivs, totalPayment)
      return updatedDivs
    })
  }

  const handleDeleteDiv = (id: number) => {
    setDivs(prevDivs => {
      const deletedDiv = prevDivs.find(div => div.id === id)

      if (deletedDiv) {
        const updatedDivs = prevDivs.filter(div => div.id !== id)

        if (updatedDivs.length === 0) {
          form.setValue('discount', '')
          form.setValue('additional', '')
          form.setValue('order_payment', 0)
          form.setValue('total', 0)
        } else {
          const totalPayment = updatedDivs.reduce(
            (total, div) => total + parseFloat(div.price.toString()) * div.qty,
            0,
          )
          updateFormValues(updatedDivs, totalPayment)
        }

        form.setValue('items_json', JSON.stringify(updatedDivs))
        return updatedDivs
      }

      return prevDivs
    })
  }

  const handleExistingDivs = (existingOrders: Order[]) => {
    setDivs(prevDivs => {
      const updatedDivs = existingOrders.map((order, index) => {
        const existingDiv = prevDivs.find(div => div.id === index)

        if (existingDiv) {
          // If a div with the same id already exists, update its properties
          return {
            ...existingDiv,
            name: order.name,
            serviceId: order.item_id,
            orderId: order.id,
            price: order.price,
            qty: parseFloat(order.item_count),
          }
        }
        // If no div with the same id exists, create a new one
        return {
          id: index,
          name: order.name,
          serviceId: order.item_id,
          orderId: order.id,
          price: order.price,
          qty: parseFloat(order.item_count),
        }
      })

      const mergedDivs = [
        ...prevDivs.filter(div => !updatedDivs.some(updated => updated.id === div.id)),
        ...updatedDivs,
      ]

      const totalPayment = mergedDivs.reduce(
        (total, div) => total + parseFloat(div.price.toString()) * div.qty,
        0,
      )

      updateFormValues(mergedDivs, totalPayment)
      return mergedDivs
    })
  }

  const handleDiscountChange = (discountValue: string) => {
    const discount = parseFloat(discountValue) || 0
    const additionalInput = form.getValues('additional') || ''
    const additional = parseFloat(additionalInput) || 0

    const totalPayment = divs.reduce(
      (total, div) => total + parseFloat(div.price.toString()) * div.qty,
      0,
    )
    if (discount < totalPayment) {
      if (discount > 0) {
        const discountedTotal = totalPayment - discount + additional
        const formattedTotal = parseFloat(discountedTotal.toFixed(2))
        form.setValue('total', formattedTotal)
      }

      if (discount === 0) {
        form.setValue('total', totalPayment)
      }
    } else {
      form.setValue('discount', '0')
      form.setValue('total', totalPayment)
    }
  }

  const handleAdditionalChange = (additionalValue: string) => {
    const additional = parseFloat(additionalValue) || 0
    const discountInput = form.getValues('discount') || ''
    const discount = parseFloat(discountInput) || 0

    const totalPayment = divs.reduce(
      (total, div) => total + parseFloat(div.price.toString()) * div.qty,
      0,
    )
    if (additional > 0) {
      const additionalTotal = totalPayment + additional - discount
      const formattedTotal = parseFloat(additionalTotal.toFixed(2))
      form.setValue('total', formattedTotal)
    }

    if (additional === 0) {
      form.setValue('total', totalPayment)
    }
  }

  useEffect(() => {
    if (orders) {
      handleExistingDivs(orders)
    }
  }, [orders])

  return (
    <div className="w-full">
      <div className="my-4 flex w-full flex-col gap-5">
        <div className="flex w-full flex-col gap-2">
          <div className="flex w-full gap-4">
            <div className="w-full">
              <FormField
                control={form.control}
                name="service_id"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <FancyMultiSelect
                        data={serviceComboOptions}
                        placeholder="Select services..."
                        onChange={values => {
                          field.onChange(values.map(({ value }) => value))
                        }}
                        maxSelected={maxItems}
                        resetSelected={resetSelected}
                        setResetSelected={setResetSelected}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="button" onClick={handleAddDiv}>
              Add
            </Button>
          </div>
        </div>
        {divs.map(div => (
          <div key={div.id} className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16">
                <Input
                  type="number"
                  placeholder=""
                  value={div.qty}
                  aria-label="quantity"
                  min="1"
                  onChange={e => handleQtyChange(div.id, e.target.value)}
                />
              </div>
              <h1>{div.name}</h1>
            </div>

            <div className="flex items-center gap-8">
              <h4>₱{div.price}</h4>
              <Button type="button" variant="destructive" onClick={() => handleDeleteDiv(div.id)}>
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="h-0.5 w-full bg-neutral-100" />

      <div className="my-4 flex w-full flex-col gap-5">
        {/* Subtotal */}
        <div className="flex items-center justify-between">
          <p className=" text-sm font-medium text-neutral-700">Subtotal</p>
          <FormField
            control={form.control}
            name="order_payment"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    readOnly
                    id="order_payment"
                    placeholder="0.00"
                    {...field}
                    value={field.value}
                    aria-label="subtotal"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        {/* Additional */}
        <div className="flex items-center justify-between">
          <p className=" text-sm font-medium text-neutral-700">Additional</p>
          <FormField
            control={form.control}
            name="additional"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="number"
                    id="additional"
                    step="0.01"
                    min="0"
                    {...field}
                    value={field.value}
                    placeholder="0.00"
                    aria-label="additional"
                    onChange={e => {
                      field.onChange(e)
                      handleAdditionalChange(e.target.value)
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        {/* Discount */}
        <div className="flex items-center justify-between">
          <p className=" text-sm font-medium text-neutral-700">Discount</p>
          <FormField
            control={form.control}
            name="discount"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="number"
                    id="discount"
                    step="0.01"
                    min="0"
                    {...field}
                    value={field.value}
                    placeholder="0.00"
                    aria-label="discount"
                    onChange={e => {
                      field.onChange(e)
                      handleDiscountChange(e.target.value)
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        {/* Total */}
        <div className="flex items-center justify-between">
          <p className="font-bold">Total</p>
          <FormField
            control={form.control}
            name="total"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input readOnly aria-label="total" placeholder="0.00" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        {/* Hidden input to store orders */}
        <FormField
          control={form.control}
          name="items_json"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input aria-label="cart" className="hidden" type="hidden" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  )
}
