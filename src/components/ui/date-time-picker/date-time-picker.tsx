/* eslint-disable import/no-extraneous-dependencies */

'use client'

import React, { useRef, useState } from 'react'

import { CalendarIcon } from 'lucide-react'
import { DateValue, useButton, useDatePicker, useInteractOutside } from 'react-aria'
import { DatePickerStateOptions, useDatePickerState } from 'react-stately'

import { Calendar } from './calendar'
import { DateField } from './date-field'
import { TimeField } from './time-field'
import { Button } from '../button'
import { Popover, PopoverContent, PopoverTrigger } from '../popover'

import { useForwardedRef } from '@/lib/useForwardedRef'
import { cn } from '@/lib/utils'

const DateTimePicker = React.forwardRef<HTMLDivElement, DatePickerStateOptions<DateValue>>(
  (props, forwardedRef) => {
    const ref = useForwardedRef(forwardedRef)
    const buttonRef = useRef<HTMLButtonElement | null>(null)
    const contentRef = useRef<HTMLDivElement | null>(null)

    const [open, setOpen] = useState(false)

    const state = useDatePickerState(props)
    const {
      groupProps,
      fieldProps,
      buttonProps: buttonPropsFromDatePicker,
      dialogProps,
      calendarProps,
    } = useDatePicker(props, state, ref)
    const { buttonProps } = useButton(buttonPropsFromDatePicker, buttonRef)
    useInteractOutside({
      ref: contentRef,
      onInteractOutside: () => {
        setOpen(false)
      },
    })

    return (
      <div
        {...groupProps}
        ref={ref}
        className={cn(
          groupProps.className,
          'flex items-center rounded-md ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
        )}>
        <DateField {...fieldProps} />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              {...buttonProps}
              variant="outline"
              className="rounded-l-none"
              disabled={props.isDisabled}
              onClick={() => setOpen(true)}>
              <CalendarIcon className="size-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent ref={contentRef} className="w-full">
            <div {...dialogProps} className="space-y-3">
              <Calendar {...calendarProps} />
              {!!state.hasTime && (
                <TimeField value={state.timeValue} onChange={state.setTimeValue} />
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    )
  },
)

DateTimePicker.displayName = 'DateTimePicker'

export { DateTimePicker }
