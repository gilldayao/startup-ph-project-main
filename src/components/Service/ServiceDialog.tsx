/* eslint-disable react/function-component-definition */
import React from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'

import HeroImage from '../../../public/images/heroimage.jpg'

import { Button, buttonVariants } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogClose } from '@/components/ui/dialog'
import { Item } from '@/types/item'

interface ServiceDialogProps {
  item?: Item
  open: boolean
  onClose: () => void
}

export function ServiceDialog(props: ServiceDialogProps) {
  const { item, open, onClose } = props
  const { data: session } = useSession()
  const router = useRouter()

  const isManager = session?.user.user.role === 'manager'
  const label = item?.subcategory === 'service' ? 'Service' : 'Item'
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[440px]">
        <div className="flex flex-col gap-3.5">
          {/* Service Number */}
          <h1 className="text-xl font-semibold">{label} Details</h1>
          {/* Service Name */}
          <div className="flex flex-col">
            <p className="text-sm text-neutral-500">{label} Name</p>
            <p className="text-md font-semibold">{item?.name}</p>
          </div>
          {/* Service Category */}
          <div className="flex flex-col">
            <p className="text-sm text-neutral-500">{label} Category</p>
            <p className="text-md font-semibold">{item?.category_name}</p>
          </div>
          {/* Price */}
          <div className="flex flex-col">
            <p className="text-sm text-neutral-500">Price</p>
            <p className="text-md font-semibold">₱ {item?.price}</p>
          </div>
          {/* Description */}
          <div className="flex flex-col">
            <p className="text-sm text-neutral-500">Description</p>
            <p className="text-md">{item?.description}</p>
          </div>
          {/* Image */}
          <div className="relative mt-1">
            <Image
              src={item?.image || HeroImage}
              alt="Service Image"
              width={500}
              height={500}
              className="h-44 w-full rounded-lg object-cover object-center"
            />
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Close
            </Button>
          </DialogClose>
          {isManager && (
            <Link
              href={`/${router.query.secret}/services/edit/${item?.id}`}
              className={buttonVariants({})}>
              Edit
            </Link>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
