import { UseFormReturn } from 'react-hook-form'

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { Input } from '../ui/input'

import { getImageData } from '@/lib/previewImageInput'

type ImageInputProps = {
  form: UseFormReturn<any>
  setPreview: React.Dispatch<string>
}

export default function ImageInput(props: ImageInputProps) {
  const { form, setPreview } = props

  return (
    <FormField
      control={form.control}
      name="image"
      render={({ field: { onChange, value, ...rest } }) => (
        <FormItem>
          <FormLabel htmlFor="image">Upload Image</FormLabel>
          <FormControl>
            <Input
              type="file"
              accept="image/*"
              {...rest}
              onChange={event => {
                const { files, displayUrl } = getImageData(event)
                setPreview(displayUrl)
                onChange(files)
              }}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
