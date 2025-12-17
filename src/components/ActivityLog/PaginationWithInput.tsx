import React from 'react'

import { Input } from '@/components/ui/input'
import {
  Pagination as BasePagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination-logs'

type PaginationProps = {
  startIndex: number
  endIndex: number
  setStartIndex: React.Dispatch<React.SetStateAction<number>>
  setEndIndex: React.Dispatch<React.SetStateAction<number>>
  rowsPerPage: number
  logDataLength: number
}
export default function PaginationWithInput(props: PaginationProps) {
  const { startIndex, endIndex, setStartIndex, setEndIndex, rowsPerPage, logDataLength } = props
  const handlePreviousClick = () => {
    const newStartIndex = Math.max(startIndex - rowsPerPage, 0)
    setStartIndex(newStartIndex)
    setEndIndex(newStartIndex + rowsPerPage)
  }

  const handleNextClick = () => {
    const newStartIndex = Math.min(startIndex + rowsPerPage, logDataLength - rowsPerPage)
    setStartIndex(newStartIndex)
    setEndIndex(newStartIndex + rowsPerPage)
  }

  const handleFirstClick = () => {
    setStartIndex(0)
    setEndIndex(rowsPerPage)
  }

  const handleLastClick = () => {
    const totalPages = Math.ceil(logDataLength / rowsPerPage)
    const newStartIndex = (totalPages - 1) * rowsPerPage
    setStartIndex(newStartIndex)
    setEndIndex(logDataLength)
  }

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber > 0) {
      const newStartIndex = (pageNumber - 1) * rowsPerPage
      setStartIndex(newStartIndex)
      setEndIndex(Math.min(newStartIndex + rowsPerPage, logDataLength))
    }
  }

  return (
    <BasePagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            className={startIndex === 0 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
            onClick={handlePreviousClick}
          />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink className="cursor-pointer" onClick={handleFirstClick} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink>
            <Input
              className="w-20"
              type="number"
              min="1"
              max={Math.ceil(logDataLength / rowsPerPage)}
              value={Math.floor(startIndex / rowsPerPage) + 1}
              onChange={e => handlePageChange(parseInt(e.target.value, 10))}
            />
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink className="mx-6 cursor-pointer" onClick={handleLastClick}>
            of {Math.ceil(logDataLength / rowsPerPage)} {/* Display the total number of pages */}
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext
            className={
              endIndex >= logDataLength ? 'pointer-events-none opacity-50' : 'cursor-pointer'
            }
            onClick={handleNextClick}
          />
        </PaginationItem>
      </PaginationContent>
    </BasePagination>
  )
}
