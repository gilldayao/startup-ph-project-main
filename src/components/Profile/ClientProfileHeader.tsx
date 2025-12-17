import React from 'react'

import { Edit, Mail, Phone } from 'lucide-react'
import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'
import { Client } from '@/types/client'

type ClientProfileHeaderProps = {
  clientData: Client
  transactionData: any[]
  editPath: string
}

export default function ClientProfileHeader(props: ClientProfileHeaderProps) {
  const { clientData, transactionData, editPath } = props
  return (
    <>
      <div className="mb-4 flex flex-col gap-4 md:mb-8 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold">Client Profile #{clientData.id}</h1>
        <div className="flex items-center gap-2">
          <Link href={editPath} className={buttonVariants({})}>
            <Edit className="mr-2 size-4" /> Edit Profile
          </Link>
        </div>
      </div>

      {/* Profile Picture */}
      <div className="mb-4 flex flex-col gap-6 sm:mb-8 sm:flex-row sm:items-center sm:gap-8">
        <div className="flex flex-col gap-2">
          {/* Name */}
          <h1 className="text-lg font-bold">
            {clientData.first_name} {clientData.last_name}
          </h1>
          {/* Contact Number */}
          <div className="flex items-center gap-1 text-neutral-500">
            <Phone className="mr-2 size-4" />
            <span>{clientData.contact_number}</span>
          </div>
          {/* Email */}
          <div className="flex items-center gap-1 text-neutral-500">
            <Mail className="mr-2 size-4" />
            <span>{clientData.email}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* Role */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <h1 className="w-fit font-bold">Address:</h1>
          <p className="text-sm capitalize">{clientData.full_address}</p>
        </div>
        {/* Role */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <h1 className="min-w-fit font-bold">Additional Notes:</h1>
          <p className="grow text-sm">{clientData.notes}</p>
        </div>
        {/* No. of transactions */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <h1 className="w-fit font-bold">No. of transactions:</h1>
          <p className="text-sm">{transactionData.length} transactions</p>
        </div>
      </div>
    </>
  )
}
