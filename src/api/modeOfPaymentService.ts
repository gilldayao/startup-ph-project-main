import axios from 'axios'
import { Session } from 'next-auth'

import { MODE_OF_PAYMENT_URL } from '@/constants/apiRoutes'
import { handleAxiosError } from '@/lib/handleAxiosErrors'
import { ModeOfPayment } from '@/types/modeOfPayment'
import { ErrorResponse } from '@/types/types'

export async function mopIndex(session: Session | null) {
  let data: ModeOfPayment[] = []
  let errors: ErrorResponse = {}

  try {
    const url = `${MODE_OF_PAYMENT_URL}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}
