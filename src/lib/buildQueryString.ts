import { NextParsedUrlQuery } from 'next/dist/server/request-meta'

export default function buildQueryString(params: NextParsedUrlQuery): string {
  if (!params) return ''

  return Object.entries(params)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&')
}
