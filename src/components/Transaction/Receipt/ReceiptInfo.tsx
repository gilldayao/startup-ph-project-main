import React, { useEffect, useState } from 'react'

import { format } from 'date-fns'

import { TransactionReceipt } from '@/types/transaction'

type DashboardCardProps = {
  transaction: TransactionReceipt
  user?: any
}
export default function ReceiptInfo(props: DashboardCardProps) {
  const { transaction, user } = props

  const subtotal = transaction?.orders
    .reduce((total, order) => {
      return total + parseFloat(order.item.price.toString()) * order.item_count
    }, 0)
    .toFixed(2) // Convert to fixed 2 decimal places
  const [generatedTime, setGeneratedTime] = useState('')
  const formattedDate = format(transaction?.date_time, 'PPP, hh:mm a') || ''

  useEffect(() => {
    const date = new Date()
    const time = date.toLocaleString() // Convert date to a localized string
    setGeneratedTime(time)
  }, [])

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col">
        <h1 className="text-center font-semibold">Marita Salon</h1>
        <p className="text-center text-xs text-neutral-500">
          Antonia Mansion, 700 Banawe St, Quezon City, 1105 Metro Manila
        </p>
      </div>
      <div className="h-px w-full bg-neutral-100" />
      {/* Transaction Number */}
      <h1 className="font-semibold">Transaction Details # {transaction?.id}</h1>
      {/* Date and Time */}
      <div className="flex flex-col">
        <p className="text-xs text-neutral-500">Date and Time</p>
        <p className="text-xs font-semibold">{formattedDate}</p>
      </div>
      {/* Client Name */}
      <div className="flex flex-col">
        <p className="text-xs text-neutral-500">Client Name</p>
        <p className="text-xs font-semibold">
          {transaction?.client.first_name} {transaction?.client.last_name}
        </p>
      </div>
      {/* Stylist(s) */}
      <div className="flex flex-col">
        <p className="text-xs text-neutral-500">Stylist(s)</p>
        <p className="text-xs font-semibold">
          {transaction?.users
            .map(employee => `${employee.first_name} ${employee.last_name}`)
            .join(', ')}
        </p>
      </div>
      {/* Issuer Name */}
      {user && (
        <div className="flex flex-col">
          <p className="text-xs text-neutral-500">Issuer Name</p>
          <p className="text-xs font-semibold">
            {user?.first_name} {user?.last_name}
          </p>
        </div>
      )}
      {/* Service Offered */}
      <div className="flex flex-col gap-2">
        <p className="text-xs text-neutral-500">Service Offered</p>
        {transaction?.orders.map((order, index) => (
          <div key={index} className="flex justify-between">
            <p className="text-xs font-semibold">
              {order.item.name} &#40;{order.item_count}&#41;
            </p>
            <p className="text-xs text-neutral-500">
              ₱{(order.item.price * order.item_count).toFixed(2)}
            </p>
          </div>
        ))}
        <div className="h-px w-full border-t-DEFAULT border-dashed border-neutral-200" />
        <div className="flex justify-between">
          <p className="text-xs text-neutral-500">Subtotal</p>
          <p className="text-xs text-neutral-500">₱{subtotal}</p>
        </div>
        <div className="flex justify-between">
          <p className="text-xs text-neutral-500">Additional</p>
          <p className="text-xs text-neutral-500">
            {' '}
            {transaction?.additional && `₱${parseFloat(transaction.additional).toFixed(2)}`}
          </p>
        </div>
        <div className="flex justify-between">
          <p className="text-xs text-neutral-500">Discount</p>
          <p className="text-xs text-neutral-500">
            {' '}
            {transaction?.discount && `₱${parseFloat(transaction.discount).toFixed(2)}`}
          </p>
        </div>
        <div className="flex justify-between">
          <p className="text-xs text-neutral-500">Total</p>
          <p className="text-xs font-semibold">
            {' '}
            {transaction?.total && `₱${(transaction.total * 1).toFixed(2)}`}
          </p>
        </div>
      </div>

      <div className="h-px w-full bg-neutral-100" />

      <div className="flex">
        <div className="flex grow flex-col">
          <p className="text-xs text-neutral-500">Mode of Payment</p>
          <p className="text-xs font-semibold">{transaction?.mode_of_payment.name}</p>
        </div>
        {transaction?.mode_of_payment_id !== 1 && (
          <div className="flex grow flex-col">
            <p className="text-xs text-neutral-500">Reference No.</p>
            <p className="text-xs font-semibold">{transaction?.ref_number}</p>
          </div>
        )}
        <div className="flex grow flex-col">
          <p className="text-xs text-neutral-500">Status</p>
          <p className="text-xs font-semibold capitalize">{transaction?.status}</p>
        </div>
      </div>

      <div className="h-px w-full bg-neutral-100" />

      <p className="text-xs font-medium italic text-neutral-600">Generated: {generatedTime}</p>
    </div>
  )
}
