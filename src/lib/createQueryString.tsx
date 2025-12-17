import { ReadonlyURLSearchParams } from 'next/navigation'

type CreateQueryStringProps = {
  searchParams: ReadonlyURLSearchParams | null
  name: string
  value: string
}

export const createQueryString = (props: CreateQueryStringProps) => {
  const { searchParams, name, value } = props

  const params = new URLSearchParams(searchParams?.toString())
  params.set(name, value)
  return params.toString()
}
