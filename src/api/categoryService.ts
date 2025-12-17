import axios from 'axios'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'

import buildQueryString from '../lib/buildQueryString'
import { handleAxiosError } from '../lib/handleAxiosErrors'

import { CATEGORY_ARCHIVE_URL, CATEGORY_URL } from '@/constants/apiRoutes'
import { createFormDataWithImage } from '@/lib/createFormDataWithImage'
import { ArchiveForm } from '@/types/archive'
import { Category, CategoryForm, CategoryTable } from '@/types/category'
import { ErrorResponse } from '@/types/types'

export async function categoryIndex(session: any, queryParams: NextParsedUrlQuery) {
  let data: CategoryTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${CATEGORY_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function categoryShow(session: any, id: string) {
  let data: Category | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${CATEGORY_URL}/${id}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function categoryStore(
  session: any,
  values: CategoryForm,
): Promise<{ data: any; errors: ErrorResponse }> {
  let data: Category | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${CATEGORY_URL}`
    const response = await axios.post(url, formData, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })

    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function categoryUpdate(session: any, id: string, values: CategoryForm) {
  let data: Category | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${CATEGORY_URL}/${id}`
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

export async function categoryArchiveIndex(session: any, queryParams: NextParsedUrlQuery) {
  let data: CategoryTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${CATEGORY_ARCHIVE_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function categoryDelete(session: any, id: string, values: ArchiveForm) {
  let data: Category | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${CATEGORY_URL}/${id}`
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

export async function categoryArchiveUpdate(session: any, id: string) {
  let data: Category | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${CATEGORY_ARCHIVE_URL}/${id}`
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
