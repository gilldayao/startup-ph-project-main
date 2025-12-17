import { TableSelectOptions } from '@/types/types'

type ConvertDataToSelectOptionsProps = {
  title: string
  data: any[]
  queryKey: string
}

export function convertDataToSelectOptions(
  props: ConvertDataToSelectOptionsProps,
): TableSelectOptions[] {
  const { title, data, queryKey } = props
  const options = data.map(item => item.name)
  return [
    {
      title,
      options: ['All', ...options],
      queryKey,
    },
  ]
}
