import { useEffect, useState } from 'react'

import { ChevronDown } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/router'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { createQueryString } from '@/lib/createQueryString'
import { TableSelectOptions } from '@/types/types'

type MultiSelectViewOptionInputProps = {
  selectOptions: TableSelectOptions
}
export function MultiSelectViewOptionInput(props: MultiSelectViewOptionInputProps) {
  const { selectOptions } = props

  const router = useRouter()
  const searchParams = useSearchParams()

  const [checkedItems, setCheckedItems] = useState<boolean[]>(
    Array(selectOptions.options.length).fill(false),
  )
  const [buttonLabel, setButtonLabel] = useState<string>(selectOptions.title)

  let currentPath = router.pathname.replace('[secret]', router.query.secret?.toString() || '')
  currentPath = currentPath.replace('[id]', router.query.id?.toString() || '')

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (checkedItems.some(item => item === true) && !checkedItems[0] === true) {
        const selectedNames = selectOptions.options.filter((_, index) => checkedItems[index])
        const query = createQueryString({
          searchParams,
          name: selectOptions.queryKey,
          value: selectedNames.join(','),
        })
        if (selectedNames.length === 1) {
          setButtonLabel(selectedNames[0])
        } else {
          const remainingCount = selectedNames.length - 1
          setButtonLabel(`${selectedNames[0]} (+ ${remainingCount} more)`)
        }
        router.replace({ pathname: currentPath, search: query }, undefined, { scroll: false })
      } else {
        setButtonLabel(checkedItems[0] ? 'All' : selectOptions.title)
        router.replace({ pathname: currentPath, search: '' }, undefined, { scroll: false })
      }
    }, 300)
    return () => clearTimeout(timeoutId)
  }, [checkedItems])

  const handleCheckedChange = (index: number) => {
    if (selectOptions.options[index] === 'All') {
      setCheckedItems(prevCheckedItems => prevCheckedItems.map((_, i) => i === index))
    } else {
      setCheckedItems(prevCheckedItems => {
        const newCheckedItems = [...prevCheckedItems]
        newCheckedItems[index] = !newCheckedItems[index]
        if (newCheckedItems[0]) {
          newCheckedItems[0] = false
        }
        return newCheckedItems
      })
    }
  }

  return (
    <div className="flex items-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild className="w-[180px]">
          <div className="w-56">
            <Button variant="outline" role="combobox" className="w-full justify-between">
              <span className="truncate">{buttonLabel}</span>
              <ChevronDown className="ml-2 size-4 shrink-0 opacity-50" />
            </Button>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="max-h-80 w-[180px] overflow-y-auto">
          <DropdownMenuLabel>{selectOptions.title}</DropdownMenuLabel>
          {selectOptions.options.map((option, index) => (
            <DropdownMenuCheckboxItem
              key={index}
              checked={checkedItems[index]}
              onCheckedChange={() => handleCheckedChange(index)}>
              {option}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
