import axios from 'axios'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'

import buildQueryString from '../lib/buildQueryString'
import { handleAxiosError } from '../lib/handleAxiosErrors'

import { MODE_OF_PAYMENT_ARCHIVE_URL, MODE_OF_PAYMENT_URL } from '@/constants/apiRoutes'
import { createFormDataWithImage } from '@/lib/createFormDataWithImage'
import { ArchiveForm } from '@/types/archive'
import { ModeOfPayment, ModeOfPaymentForm } from '@/types/mop'
import { ErrorResponse } from '@/types/types'

export async function mopIndex(session: any, queryParams: NextParsedUrlQuery) {
  let data: ModeOfPayment[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${MODE_OF_PAYMENT_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function mopShow(session: any, id: string) {
  let data: ModeOfPayment | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${MODE_OF_PAYMENT_URL}/${id}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function mopStore(
  session: any,
  values: ModeOfPaymentForm,
): Promise<{ data: any; errors: ErrorResponse }> {
  let data: ModeOfPayment | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${MODE_OF_PAYMENT_URL}`
    const response = await axios.post(url, formData, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })

    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function mopUpdate(session: any, id: string, values: ModeOfPaymentForm) {
  let data: ModeOfPayment | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${MODE_OF_PAYMENT_URL}/${id}`
    const response = await axios.post(url, formData, {
      headers: {
        Authorization: `Bearer ${session?.user.access_token}`,
        'X-HTTP-Method-Override': 'PUT',
      },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function mopArchiveIndex(session: any, queryParams: NextParsedUrlQuery) {
  let data: ModeOfPayment[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${MODE_OF_PAYMENT_ARCHIVE_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function mopDelete(session: any, id: string, values: ArchiveForm) {
  let data: ModeOfPayment | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${MODE_OF_PAYMENT_URL}/${id}`
    const response = await axios.post(url, formData, {
      headers: {
        Authorization: `Bearer ${session?.user.access_token}`,
        'X-HTTP-Method-Override': 'DELETE',
      },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function mopArchiveUpdate(session: any, id: string) {
  let data: ModeOfPayment | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${MODE_OF_PAYMENT_ARCHIVE_URL}/${id}`
    const response = await axios.put(
      url,
      {},
      {
        headers: {
          Authorization: `Bearer ${session?.user.access_token}`,
        },
      },
    )
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}
