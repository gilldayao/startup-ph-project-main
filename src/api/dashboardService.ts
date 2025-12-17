import axios from 'axios'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import { Session } from 'next-auth'

import { DASHBOARD_GRAPH_URL, DASHBOARD_URL } from '@/constants/apiRoutes'
import buildQueryString from '@/lib/buildQueryString'
import { handleAxiosError } from '@/lib/handleAxiosErrors'
import { DashboardMetrics } from '@/types/dashboard'
import { ErrorResponse } from '@/types/types'

export async function dashboardIndex(session: Session | null) {
  let data: DashboardMetrics | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${DASHBOARD_URL}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function dashboardGraphIndex(
  session: Session | null,
  queryParams: NextParsedUrlQuery,
) {
  let data: DashboardMetrics | null = null
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${DASHBOARD_GRAPH_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}
