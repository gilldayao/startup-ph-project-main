import axios from 'axios'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import { Session } from 'next-auth'

import buildQueryString from '../lib/buildQueryString'

import { ACTIVITY_LOG_URL } from '@/constants/apiRoutes'
import { handleAxiosError } from '@/lib/handleAxiosErrors'
import { ActivityLog } from '@/types/activityLog'
import { ErrorResponse } from '@/types/types'

export async function activityLogIndex(session: Session | null, queryParams: NextParsedUrlQuery) {
  let data: ActivityLog[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${ACTIVITY_LOG_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}
