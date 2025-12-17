import { useEffect, useState } from 'react'

import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/router'

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
} from '@/components/ui/select'
import { capitalizeLetter } from '@/lib/capitalizeFirstLetter'
import { createQueryString } from '@/lib/createQueryString'
import { getSameCaseFromOptions } from '@/lib/getSameCaseFromOptions'
import { TableSelectOptions } from '@/types/types'

type SelectViewOptionInputProps = {
  selectOptions: TableSelectOptions
}

export function SelectViewOptionInput(props: SelectViewOptionInputProps) {
  const { selectOptions } = props
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentSearchOption = searchParams?.get(selectOptions.queryKey)

  const selectOptionInitialValue = currentSearchOption?.toString() || ''
  const initialValue = getSameCaseFromOptions({
    queryValue: selectOptionInitialValue,
    options: selectOptions.options,
  })

  const [selectOption, setSelectOption] = useState<string>(capitalizeLetter({ str: initialValue }))
  let currentPath = router.pathname.replace('[secret]', router.query.secret?.toString() || '')
  currentPath = currentPath.replace('[id]', router.query.id?.toString() || '')

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (selectOption !== '' && selectOption !== undefined && selectOption !== 'All') {
        const query = createQueryString({
          searchParams,
          name: selectOptions.queryKey,
          value: selectOption ?? '',
        })
        router.replace({ pathname: currentPath, search: query }, undefined, { scroll: false })
      } else if (selectOption === 'All' && currentSearchOption) {
        router.replace({ pathname: currentPath, search: '' }, undefined, { scroll: false })
      }
    }, 300)
    return () => clearTimeout(timeoutId)
  }, [selectOption])

  return (
    <div className="flex items-center">
      <Select onValueChange={setSelectOption} value={selectOption}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder={selectOptions.title} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{selectOptions.title}</SelectLabel>
            {selectOptions.options.map((option, index) => (
              <SelectItem key={index} value={option} className="cursor-pointer capitalize">
                {option}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
