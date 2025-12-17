import { useEffect, useRef, useState } from 'react'

import { format } from 'date-fns'
import { Calendar as CalendarIcon } from 'lucide-react'
import { useRouter } from 'next/router'
import { DateRange } from 'react-day-picker'

import { Button } from '../ui/button'

import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'

export function DataTableDateRange() {
  const router = useRouter()
  const initialDateRange = router.query.date
    ? {
        from: new Date((router.query.date as string).split('/')[0]),
        to: new Date((router.query.date as string).split('/')[1]),
      }
    : undefined

  const [selectedDate, setSelectedDate] = useState<DateRange | undefined>(initialDateRange)
  const isFirstRender = useRef(true)

  let currentPath = router.pathname.replace('[secret]', router.query.secret?.toString() || '')
  currentPath = currentPath.replace('[id]', router.query.id?.toString() || '')

  const { secret, id, date, ...rest } = router.query

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (selectedDate?.from && selectedDate?.to) {
      router.replace(
        {
          pathname: currentPath,
          query: {
            ...rest,
            date:
              selectedDate?.to && selectedDate?.from
                ? `${selectedDate.from?.toDateString()}/${selectedDate.to.toDateString()}`
                : '',
          },
        },
        undefined,
        { scroll: false },
      )
    } else {
      router.replace(
        {
          pathname: currentPath,
          query: {
            ...rest,
          },
        },
        undefined,
        { scroll: false },
      )
    }
  }, [selectedDate])

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          id="date"
          variant="outline"
          className={cn(
            'md:w-[300px] justify-start text-left font-normal',
            !selectedDate && 'text-muted-foreground',
          )}>
          <CalendarIcon className="mr-2 size-4" />
          {selectedDate?.from ? (
            selectedDate.to ? (
              <>
                {format(selectedDate.from, 'LLL dd, y')} - {format(selectedDate.to, 'LLL dd, y')}
              </>
            ) : (
              format(selectedDate.from, 'LLL dd, y')
            )
          ) : (
            <span>Pick a date</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          initialFocus
          mode="range"
          defaultMonth={selectedDate?.from}
          selected={selectedDate}
          onSelect={setSelectedDate}
          numberOfMonths={2}
        />
      </PopoverContent>
    </Popover>
  )
}
