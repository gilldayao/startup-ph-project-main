import * as React from 'react'

import { Command as CommandPrimitive } from 'cmdk'
import { X } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Command, CommandGroup, CommandItem } from '@/components/ui/command'
import { MultipleComboOption } from '@/types/types'

type FancyMultiSelectProps = {
  data: MultipleComboOption[]
  placeholder: string
  onChange?: (values: { value: string; name: string }[]) => void
  maxSelected?: number
  resetSelected?: boolean
  setResetSelected?: React.Dispatch<React.SetStateAction<boolean>>
  defaultOptions?: MultipleComboOption[]
}

export function FancyMultiSelect(props: FancyMultiSelectProps) {
  const {
    data,
    placeholder,
    onChange,
    maxSelected,
    resetSelected,
    setResetSelected,
    defaultOptions,
  } = props
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState<MultipleComboOption[]>([])
  const [inputValue, setInputValue] = React.useState('')

  const handleUnselect = React.useCallback((framework: MultipleComboOption) => {
    setSelected(prev => prev.filter(s => s.value !== framework.value))
  }, [])

  React.useEffect(() => {
    if (defaultOptions) {
      defaultOptions.forEach(option => {
        if (!selected.some(existing => existing.value === option.value)) {
          setSelected(prev => [...prev, option])
        }
      })
    }
  }, [defaultOptions])

  const handleKeyDown = React.useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const input = inputRef.current
    if (input) {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (input.value === '') {
          setSelected(prev => {
            const newSelected = [...prev]
            newSelected.pop()
            return newSelected
          })
        }
      }
      // This is not a default behaviour of the <input /> field
      if (e.key === 'Escape') {
        input.blur()
      }
    }
  }, [])

  const selectables = data.filter(framework => !selected.includes(framework))

  React.useEffect(() => {
    onChange?.(selected)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected])

  React.useEffect(() => {
    if (resetSelected && setResetSelected) {
      setSelected([])
      setResetSelected(false)
    }
  }, [resetSelected])

  const categoriesRendered = new Set()

  return (
    <Command onKeyDown={handleKeyDown} className="overflow-visible bg-transparent">
      <div className="group rounded-md border border-input bg-background px-3 py-2.5 text-sm ring-offset-background hover:bg-accent hover:text-accent-foreground">
        <div className="flex flex-wrap gap-1">
          {selected.map(framework => {
            return (
              <Badge key={framework.value} variant="secondary">
                {framework.name}
                <button
                  type="button"
                  className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2"
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      handleUnselect(framework)
                    }
                  }}
                  onMouseDown={e => {
                    e.preventDefault()
                    e.stopPropagation()
                  }}
                  onClick={() => handleUnselect(framework)}>
                  <X className="size-3 text-muted-foreground hover:text-foreground" />
                </button>
              </Badge>
            )
          })}
          <CommandPrimitive.Input
            ref={inputRef}
            value={inputValue}
            onValueChange={setInputValue}
            onBlur={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            placeholder={placeholder}
            className="-ml-2 flex-1 cursor-pointer border-none bg-transparent py-0 text-sm font-medium outline-none placeholder:text-muted-foreground focus:border-none focus:outline-none focus:ring-0 group-hover:placeholder:text-accent-foreground"
          />
        </div>
      </div>
      <div className="relative mt-2">
        {open && selectables.length > 0 ? (
          <div className="absolute top-0 z-10 w-full rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in">
            <CommandGroup className="max-h-80 overflow-y-auto">
              {selectables.map((framework, index) => {
                const isCategoryNew = !categoriesRendered.has(framework.category)

                if (isCategoryNew && framework.category) {
                  categoriesRendered.add(framework.category)
                }
                return (
                  <>
                    {isCategoryNew && framework.category && (
                      <div key={index} className="border-b pb-1 pl-6 pt-2.5 text-sm font-bold">
                        {framework.category}
                      </div>
                    )}
                    <CommandItem
                      key={framework.value}
                      onMouseDown={e => {
                        e.preventDefault()
                        e.stopPropagation()
                      }}
                      onSelect={() => {
                        if (!maxSelected || selected.length < maxSelected) {
                          setInputValue('')
                          setSelected(prev => [...prev, framework])
                        }
                      }}
                      className="cursor-pointer pl-6">
                      {framework.name}
                    </CommandItem>
                  </>
                )
              })}
            </CommandGroup>
          </div>
        ) : null}
      </div>
    </Command>
  )
}
