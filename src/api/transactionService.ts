import axios from 'axios'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import { Session } from 'next-auth'

import buildQueryString from '../lib/buildQueryString'

import {
  TRANSACTION_URL,
  TRANSACTION_ARCHIVE_URL,
  ORDER_URL,
  TRANSACTION_PUBLIC_URL,
  TRANSACTION_EXPORT_URL,
  TRANSACTION_DROPDOWN_URL,
} from '@/constants/apiRoutes'
import { createFormDataWithImage } from '@/lib/createFormDataWithImage'
import { formatDateTimeRequest } from '@/lib/dateUtils'
import { handleAxiosError } from '@/lib/handleAxiosErrors'
import { ArchiveForm } from '@/types/archive'
import { Order } from '@/types/order'
import {
  ExportTable,
  Transaction,
  TransactionDropdownData,
  TransactionForm,
  TransactionReceipt,
  TransactionRequest,
  TransactionTable,
} from '@/types/transaction'
import { ErrorResponse } from '@/types/types'

export async function transactionIndex(session: Session | null, queryParams: NextParsedUrlQuery) {
  let data: TransactionTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${TRANSACTION_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function exportIndex(session: Session | null, queryParams: NextParsedUrlQuery) {
  let data: ExportTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${TRANSACTION_EXPORT_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function transactionShow(session: any, id: string) {
  let data: TransactionReceipt | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${TRANSACTION_URL}/${id}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function transactionShowPublic(slug: string) {
  let data: TransactionReceipt | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${TRANSACTION_PUBLIC_URL}/${slug}`
    const response = await axios.get(url)
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function orderIndex(session: Session | null, id: string) {
  let data: Order[] = []
  let errors: ErrorResponse = {}

  try {
    const url = `${ORDER_URL}/${id}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function transactionStore(
  session: any,
  values: TransactionForm,
): Promise<{ data: any; errors: ErrorResponse }> {
  let errors: ErrorResponse = {}
  let data: Transaction | null = null

  const itemsJsonArray = JSON.parse(values.items_json)

  const transactionData: TransactionRequest = {
    user_id: values.user_id,
    client_id: values.client_id,
    mode_of_payment_id: values.mode_of_payment_id,
    ref_number: values.ref_number,
    status: values.status,
    notes: values.notes,
    additional: values.additional,
    discount: values.discount,
    date_time: formatDateTimeRequest(values.date_time),
    total: values.total,
    service_id: values.service_id,
    order_payment: values.order_payment,
    items_json: itemsJsonArray,
  }

  try {
    const url = `${TRANSACTION_URL}`
    const response = await axios.post(url, transactionData, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })

    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }
  return { data, errors }
}

export async function transactionUpdate(
  session: any,
  values: TransactionForm,
  id: string,
): Promise<{ data: any; errors: ErrorResponse }> {
  let errors: ErrorResponse = {}
  let data: Transaction | null = null

  const itemsJsonArray = JSON.parse(values.items_json)

  const transactionData: TransactionRequest = {
    user_id: values.user_id,
    client_id: values.client_id,
    mode_of_payment_id: values.mode_of_payment_id,
    ref_number: values.ref_number,
    status: values.status,
    notes: values.notes,
    additional: values.additional,
    discount: values.discount,
    date_time: formatDateTimeRequest(values.date_time),
    total: values.total,
    service_id: values.service_id,
    order_payment: values.order_payment,
    items_json: itemsJsonArray,
  }

  try {
    const url = `${TRANSACTION_URL}/${id}`
    const response = await axios.post(url, transactionData, {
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

export async function transactionArchiveIndex(
  session: Session | null,
  queryParams: NextParsedUrlQuery,
) {
  let data: TransactionTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${TRANSACTION_ARCHIVE_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function transactionDelete(session: any, id: string, values: ArchiveForm) {
  let data: Transaction | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${TRANSACTION_URL}/${id}`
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

export async function transactionArchiveUpdate(session: any, id: string) {
  let errors: ErrorResponse = {}
  let data: Transaction | null = null

  try {
    const url = `${TRANSACTION_ARCHIVE_URL}/${id}`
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

export async function TransactionDropdownDataIndex(session: any) {
  let data: TransactionDropdownData | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${TRANSACTION_DROPDOWN_URL}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}
