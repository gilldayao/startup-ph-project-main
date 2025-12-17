import { useEffect, useState } from 'react'

import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/router'

import { LoadingSpinner } from '../LoadingSpinner'

import { Input } from '@/components/ui/input'
import { createQueryString } from '@/lib/createQueryString'

function SearchInput() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams?.get('search')?.toString())
  const [isLoading, setIsLoading] = useState(false)
  let currentPath = router.pathname.replace('[secret]', router.query.secret?.toString() || '')
  currentPath = currentPath.replace('[id]', router.query.id?.toString() || '')

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchTerm !== '' && searchTerm !== undefined) {
        setIsLoading(true)
        const query = createQueryString({
          searchParams,
          name: 'search',
          value: searchTerm ?? '',
        })
        router
          .replace({ pathname: currentPath, search: query }, undefined, { scroll: false })
          .finally(() => setIsLoading(false))
      } else if (searchTerm === '' && searchParams?.get('search')) {
        router
          .replace({ pathname: currentPath, search: '' }, undefined, { scroll: false })
          .finally(() => setIsLoading(false))
      }
    }, 300)
    return () => clearTimeout(timeoutId)
  }, [searchTerm])

  const handleInputChange = (event: { target: { value: any } }) => {
    setSearchTerm(event.target.value)
  }

  return (
    <div className="flex items-center gap-2">
      <Input
        type="text"
        placeholder="Search..."
        value={searchTerm || ''}
        onChange={handleInputChange}
        className="w-full md:w-80"
      />
      {isLoading && <LoadingSpinner size={24} />}
    </div>
  )
}

export default SearchInput
