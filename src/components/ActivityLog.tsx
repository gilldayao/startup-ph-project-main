import React from 'react'

import { Home } from 'lucide-react'
import Image from 'next/image'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface ActivityLogProps {
  timestamp: string
  avatarSrc: string
  avatarAlt: string
  name: string
  role: string
  transactionTitle: string
  transactionDescription: string
}

function ActivityLog({
  timestamp,
  avatarSrc,
  avatarAlt,
  name,
  role,
  transactionTitle,
  transactionDescription,
}: ActivityLogProps) {
  return (
    <div className="flex items-start gap-8">
      <div className="flex items-center gap-4 py-4">
        <div className="flex size-12 items-center justify-center rounded-full bg-teal-500 text-white">
          <Home />
        </div>
        <p className="text-sm text-neutral-500">{timestamp}</p>
      </div>
      <div className="flex grow items-start gap-8 rounded border-2 border-neutral-200 bg-white p-4">
        <div className="flex w-72 items-center gap-8">
          <Avatar className="size-12">
            <AvatarImage asChild src={avatarSrc} alt={avatarAlt}>
              <Image src={avatarSrc} alt={avatarAlt} width={200} height={200} />
            </AvatarImage>
            <AvatarFallback>{avatarAlt}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-neutral-600">{role}</p>
          </div>
        </div>
        <Accordion type="single" collapsible className="grow">
          <AccordionItem value="item-1">
            <AccordionTrigger>
              <p className="font-semibold text-teal-600">{transactionTitle}</p>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-neutral-600">{transactionDescription}</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}

export default ActivityLog

/*



*/
