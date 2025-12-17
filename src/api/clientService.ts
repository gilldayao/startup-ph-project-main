import axios from 'axios'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'

import buildQueryString from '../lib/buildQueryString'
import { handleAxiosError } from '../lib/handleAxiosErrors'

import { CLIENT_ARCHIVE_URL, CLIENT_EXPORT_URL, CLIENT_URL } from '@/constants/apiRoutes'
import { createFormDataWithImage } from '@/lib/createFormDataWithImage'
import { ArchiveForm } from '@/types/archive'
import { Client, ClientForm, ClientTable, ExportTable } from '@/types/client'
import { ErrorResponse } from '@/types/types'

export async function clientIndex(session: any, queryParams: NextParsedUrlQuery) {
  let data: ClientTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${CLIENT_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function exportIndex(session: any, queryParams: NextParsedUrlQuery) {
  let data: ExportTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${CLIENT_EXPORT_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function clientShow(session: any, id: string | string[] | undefined) {
  let data: Client | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${CLIENT_URL}/${id}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function clientStore(
  session: any,
  values: ClientForm,
): Promise<{ data: any; errors: ErrorResponse }> {
  let data: Client | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${CLIENT_URL}`
    const response = await axios.post(url, formData, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })

    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function clientUpdate(session: any, id: string, values: ClientForm) {
  let data: Client | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${CLIENT_URL}/${id}`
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

export async function clientArchiveIndex(session: any, queryParams: NextParsedUrlQuery) {
  let data: ClientTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${CLIENT_ARCHIVE_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function clientDelete(session: any, id: string, values: ArchiveForm) {
  let data: Client | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${CLIENT_URL}/${id}`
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

export async function clientArchiveUpdate(session: any, id: string) {
  let data: Client | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${CLIENT_ARCHIVE_URL}/${id}`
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
