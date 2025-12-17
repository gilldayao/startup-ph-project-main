import React from 'react'

import {
  Briefcase,
  CreditCard,
  Home,
  Newspaper,
  Package,
  SlidersHorizontal,
  Users,
} from 'lucide-react'
import Image from 'next/image'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface ActivityLogCardProps {
  timestamp: string
  avatarSrc: string
  avatarAlt: string
  name: string
  role: string
  transactionTitle: string
  transactionDescription: string[]
}

function getIcon(transactionTitle: string) {
  if (transactionTitle.includes('Transaction')) {
    return <Newspaper className="size-4 md:size-6" />
  }
  if (transactionTitle.includes('Client')) {
    return <Users className="size-4 md:size-6" />
  }
  if (transactionTitle.includes('Employee')) {
    return <Briefcase className="size-4 md:size-6" />
  }
  if (transactionTitle.includes('Service')) {
    return <Package className="size-4 md:size-6" />
  }
  if (transactionTitle.includes('Service Category')) {
    return <SlidersHorizontal className="size-4 md:size-6" />
  }
  if (transactionTitle.includes('Mode of Payment')) {
    return <CreditCard className="size-4 md:size-6" />
  }
  return <Home className="size-4 md:size-6" />
}

function ActivityLogCard({
  timestamp,
  avatarSrc,
  avatarAlt,
  name,
  role,
  transactionTitle,
  transactionDescription,
}: ActivityLogCardProps) {
  const icon = getIcon(transactionTitle)

  return (
    <div className="flex flex-col md:flex-row md:items-start md:gap-8">
      <div className="flex items-center gap-4 py-4">
        <div
          className={`flex size-8 items-center justify-center rounded-full ${transactionTitle.includes('Deleted') ? 'bg-neutral-400' : 'bg-teal-500'} text-white md:size-12`}>
          {icon}
        </div>
        <p className="text-sm text-neutral-500">{timestamp}</p>
      </div>
      <div className="flex grow items-start gap-8 rounded border-2 border-neutral-200 bg-white p-4">
        <div className="w-30 flex items-center gap-8 md:w-72">
          <Avatar className="hidden size-12 md:block">
            <AvatarImage asChild src={avatarSrc} alt={avatarAlt}>
              <Image src={avatarSrc} alt={avatarAlt} width={200} height={200} />
            </AvatarImage>
            <AvatarFallback>{avatarAlt}</AvatarFallback>
          </Avatar>
          <div className="w-30 flex flex-col md:w-auto">
            <p className="truncate text-sm font-semibold md:text-base">{name}</p>
            <p className="truncate text-sm capitalize text-neutral-600">{role}</p>
          </div>
        </div>
        <Accordion type="single" collapsible className="grow">
          <AccordionItem value="item-1">
            <AccordionTrigger>
              <p
                className={`text-left text-xs font-semibold ${transactionTitle.includes('Deleted') ? 'text-neutral-600' : 'text-teal-600'} sm:text-base`}>
                {transactionTitle}
              </p>
            </AccordionTrigger>
            <AccordionContent>
              {transactionDescription.map((description, index) => (
                <p key={index} className="text-sm text-neutral-600">
                  {description}
                </p>
              ))}{' '}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}

export default ActivityLogCard
