import { useEffect, useState } from 'react'

import { ChevronsUpDown } from 'lucide-react'
import { UseFormReturn } from 'react-hook-form'
import { twMerge } from 'tailwind-merge'

import { Button } from '../ui/button'

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ComboOption } from '@/types/types'

type ComboboxInputProps = {
  data: ComboOption[]
  label?: string
  form: UseFormReturn<any>
  formInput: string
  maxItems: number
  resetFlag: boolean
  resetCheckedItems: any
  onSelectionChange?: (selectedIds: string) => void
  inEditMode?: boolean
}

export default function CheckboxInput(props: ComboboxInputProps) {
  const {
    data,
    label,
    form,
    maxItems,
    resetFlag,
    resetCheckedItems,
    formInput,
    onSelectionChange,
    inEditMode,
  } = props
  const [checkedItems, setCheckedItems] = useState<boolean[]>(Array(data.length).fill(false))
  const [selectedLabels, setSelectedLabels] = useState<string[]>([])
  const [buttonLabel, setButtonLabel] = useState(`Select ${label}`)

  const handleCheckedChange = (id: string) => {
    setCheckedItems(prevState => {
      const index = data.findIndex(option => option.id === id)
      const newCheckedItems = [...prevState]
      if (index !== -1) {
        newCheckedItems[index] = !newCheckedItems[index]
      }
      return newCheckedItems
    })
  }

  useEffect(() => {
    if (resetFlag) {
      setCheckedItems(Array(data.length).fill(false))
      resetCheckedItems(false) // Reset the reset flag
    }
  }, [resetFlag, data.length, resetCheckedItems])

  useEffect(() => {
    if (inEditMode) {
      const selectedIdsString = form.getValues('user_id') || '' // Get the string of selected ids from the form
      const selectedIds = selectedIdsString.split(',').filter(Boolean) // Split the string into array of ids
      setCheckedItems(prevState => {
        return prevState.map((checked, index) => selectedIds.includes(data[index].id.toString()))
      })
    }
  }, [inEditMode])

  useEffect(() => {
    const selectedIds = checkedItems
      .map((checked, index) => (checked ? data[index].id : null))
      .filter(Boolean)
      .join(',')
    form.setValue(formInput, selectedIds)

    if (onSelectionChange) {
      onSelectionChange(selectedIds)
    }
    const labels = checkedItems
      .map((checked, index) => (checked ? data[index].name : null))
      .filter(Boolean) as string[]
    setSelectedLabels(labels)

    if (labels.length > 1) {
      const firstLabel = labels[0]
      const remainingCount = labels.length - 1
      setButtonLabel(`${firstLabel} (+ ${remainingCount} more)`)
    } else if (labels.length === 1) {
      setButtonLabel(labels[0])
    } else {
      setButtonLabel(`Select ${label}`)
    }
  }, [checkedItems, data, form, label, onSelectionChange])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          className={twMerge(
            'w-full justify-between',
            selectedLabels.length < 1 && 'text-muted-foreground',
          )}>
          {buttonLabel}
          <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="max-h-80 overflow-y-auto" onSelect={e => e.preventDefault()}>
        <DropdownMenuLabel>
          <span className="capitalize">{label}</span> &#40; Maximum of {maxItems} &#41;
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {data.map(option => (
          <DropdownMenuCheckboxItem
            key={option.id}
            checked={checkedItems[data.findIndex(item => item.id === option.id)]}
            onCheckedChange={() => handleCheckedChange(option.id)}
            onSelect={e => e.preventDefault()}
            onClick={e => {
              const index = data.findIndex(item => item.id === option.id)
              if (checkedItems.filter(Boolean).length >= maxItems && !checkedItems[index]) {
                e.preventDefault()
              }
            }}
            className="cursor-pointer">
            {option.name}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
