import axios from 'axios'

import { SERVICE_LIST_URL } from '@/constants/apiRoutes'
import { handleAxiosError } from '@/lib/handleAxiosErrors'
import { ServiceList } from '@/types/serviceList'
import { ErrorResponse } from '@/types/types'

export async function serviceListIndex(session: any) {
  let data: ServiceList = { category: '', services: [] }
  let errors: ErrorResponse = {}

  try {
    const url = `${SERVICE_LIST_URL}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}
