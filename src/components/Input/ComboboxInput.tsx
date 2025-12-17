import { Check, ChevronsUpDown } from 'lucide-react'
import { UseFormReturn } from 'react-hook-form'
import { twMerge } from 'tailwind-merge'

import { Button } from '../ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '../ui/command'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'

import { ComboOption } from '@/types/types'

type ComboboxInputProps = {
  data: ComboOption[]
  form: UseFormReturn<any>
  name: string
  label?: string
  required?: boolean
}

export default function ComboboxInput(props: ComboboxInputProps) {
  const { data, form, name, label, required } = props
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex w-full flex-col">
          <FormLabel className="capitalize">
            {label} {required && <span className="text-red-700">*</span>}
          </FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  className={twMerge(
                    'w-full justify-between',
                    !field.value && 'text-muted-foreground',
                  )}>
                  {field.value
                    ? data.find(item => item.id === field.value)?.name
                    : `Select ${label || 'an Item'}`}
                  <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="popover-content-width max-h-80 p-0">
              <Command>
                <CommandInput placeholder={`Search ${label || 'an Item'}...`} />
                <CommandEmpty>No {label} found.</CommandEmpty>
                {/* <ScrollArea */}
                <CommandGroup className="max-h-80 overflow-y-auto">
                  {data.map(item => (
                    <CommandItem
                      value={item.name}
                      key={item.id}
                      onSelect={() => {
                        form.setValue(name, item.id)
                      }}
                      className="cursor-pointer">
                      <Check
                        className={twMerge(
                          'mr-2 h-4 w-4',
                          item.id === field.value ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                      {item.name}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </Command>
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
