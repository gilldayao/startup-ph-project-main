import axios from 'axios'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'

import buildQueryString from '../lib/buildQueryString'
import { createFormDataWithImage } from '../lib/createFormDataWithImage'
import { handleAxiosError } from '../lib/handleAxiosErrors'

import { ITEM_ARCHIVE_URL, ITEM_EXPORT_URL, ITEM_URL } from '@/constants/apiRoutes'
import { ArchiveForm } from '@/types/archive'
import { ExportTable, Item, ItemForm, ItemTable } from '@/types/item'
import { ErrorResponse } from '@/types/types'

export async function itemIndex(session: any, queryParams: NextParsedUrlQuery) {
  let data: ItemTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${ITEM_URL}?${queryString}`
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
    const url = `${ITEM_EXPORT_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function itemShow(session: any, id: string) {
  let data: Item | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${ITEM_URL}/${id}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function itemStore(
  session: any,
  values: ItemForm,
): Promise<{ data: any; errors: ErrorResponse }> {
  let data: Item | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${ITEM_URL}`
    const response = await axios.post(url, formData, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })

    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function itemUpdate(session: any, id: string, values: ItemForm) {
  let data: Item | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${ITEM_URL}/${id}`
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

export async function itemArchiveIndex(session: any, queryParams: NextParsedUrlQuery) {
  let data: ItemTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${ITEM_ARCHIVE_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function itemDelete(session: any, id: string, values: ArchiveForm) {
  let data: Item | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${ITEM_URL}/${id}`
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

export async function itemArchiveUpdate(session: any, id: string) {
  let data: Item | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${ITEM_ARCHIVE_URL}/${id}`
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
