import { UseFormReturn } from 'react-hook-form'

import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '../ui/form'
import { RadioGroup, RadioGroupItem } from '../ui/radio-group'

type RadioGroupInputProps = {
  form: UseFormReturn<any>
  name: string
  radioItems: string[]
  required?: boolean
}

export default function RadioGroupInput(props: RadioGroupInputProps) {
  const { form, name, radioItems, required } = props
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel htmlFor={name} className="capitalize">
            {name} {required && <span className="text-red-700">*</span>}
          </FormLabel>
          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              defaultValue={field.value}
              className="flex gap-4">
              {radioItems.map(radioItem => (
                <FormItem
                  key={radioItem}
                  className="flex cursor-pointer items-center space-x-2 space-y-0">
                  <FormControl>
                    <RadioGroupItem id={radioItem} value={radioItem} />
                  </FormControl>
                  <FormLabel htmlFor={radioItem} className="cursor-pointer capitalize">
                    {radioItem}
                  </FormLabel>
                </FormItem>
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
