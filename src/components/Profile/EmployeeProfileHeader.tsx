import React from 'react'

import { Edit, Mail, Phone } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useSession } from 'next-auth/react'

import BlankUser from '../../../public/images/BlankUser.png'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { buttonVariants } from '@/components/ui/button'
import { Employee } from '@/types/employee'

type EmployeeProfileHeaderProps = {
  employeeData: Employee
  transactionData: any[]
  editPath: string
  showEdit?: boolean
}

export default function EmployeeProfileHeader(props: EmployeeProfileHeaderProps) {
  const { employeeData, transactionData, editPath, showEdit } = props
  const { data: session } = useSession()
  const isManager = session?.user.user.role === 'manager'

  return (
    <>
      <div className="mb-4 flex flex-col gap-4 md:mb-8 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold">Employee Profile #{employeeData.id}</h1>
        <div className="flex items-center gap-2">
          {(isManager || showEdit) && (
            <Link href={editPath} className={buttonVariants({})}>
              <Edit className="mr-2 size-4" /> Edit Profile
            </Link>
          )}
        </div>
      </div>

      {/* Profile Picture */}
      <div className="mb-4 flex flex-col gap-6 sm:mb-8 sm:flex-row sm:items-center sm:gap-8">
        <Avatar className="size-28">
          <AvatarImage asChild src={employeeData?.image || ''} alt="Profile Picture">
            <Image src={employeeData?.image || BlankUser.src} fill alt="Profile Picture" />
          </AvatarImage>
          <AvatarFallback>
            <Image src={BlankUser.src} fill alt="Profile Picture" />
          </AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-2">
          {/* Name */}
          <h1 className="text-lg font-bold">
            {employeeData.first_name} {employeeData.last_name}
          </h1>
          {/* Contact Number */}
          <div className="flex items-center gap-1 text-neutral-500">
            <Phone className="mr-2 size-4" />
            <span>{employeeData.contact_number}</span>
          </div>
          {/* Email */}
          <div className="flex items-center gap-1 text-neutral-500">
            <Mail className="mr-2 size-4" />
            <span>{employeeData.email}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* Role */}
        <div className="flex items-center gap-2">
          <h1 className="font-bold">Role:</h1>
          <p className="text-sm capitalize">{employeeData.role}</p>
        </div>
        {/* No. of transactions */}
        <div className="flex items-center gap-2">
          <h1 className="font-bold">No. of transactions:</h1>
          <p className="text-sm">{transactionData.length} transactions</p>
        </div>
      </div>
    </>
  )
}
