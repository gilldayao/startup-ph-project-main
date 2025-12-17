import axios from 'axios'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import { Session } from 'next-auth'

import buildQueryString from '../lib/buildQueryString'
import { createFormDataWithImage } from '../lib/createFormDataWithImage'

import {
  EMPLOYEE_ARCHIVE_URL,
  EMPLOYEE_EXPORT_URL,
  EMPLOYEE_URL,
  PROFILE_URL,
} from '@/constants/apiRoutes'
import { handleAxiosError } from '@/lib/handleAxiosErrors'
import { ArchiveForm } from '@/types/archive'
import {
  Employee,
  ExportTable,
  EmployeeCreateForm,
  EmployeePasswordForm,
  EmployeeTable,
  EmployeeUserDetailsForm,
} from '@/types/employee'
import { ErrorResponse } from '@/types/types'

export async function employeeIndex(session: Session | null, queryParams: NextParsedUrlQuery) {
  let data: EmployeeTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${EMPLOYEE_URL}?${queryString}`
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
    const url = `${EMPLOYEE_EXPORT_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function employeeShow(session: any, id: string | string[] | undefined) {
  let data: Employee | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${EMPLOYEE_URL}/${id}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function employeeStore(
  session: Session | null,
  values: EmployeeCreateForm,
): Promise<{ data: any; errors: ErrorResponse }> {
  let data: Employee | null = null
  let errors: ErrorResponse = {}

  try {
    const employeeFormData = createFormDataWithImage(values)
    const url = `${EMPLOYEE_URL}`
    const response = await axios.post(url, employeeFormData, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })

    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function employeeUpdateUserDetails(
  session: Session | null,
  id: string,
  values: EmployeeUserDetailsForm,
  isProfile?: boolean,
) {
  let data: Employee | null = null
  let errors: ErrorResponse = {}

  try {
    const employeeFormData = createFormDataWithImage(values)
    let url = `${EMPLOYEE_URL}/${id}`
    if (isProfile) {
      url = `${PROFILE_URL}/${id}`
    }
    const response = await axios.post(url, employeeFormData, {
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

export async function employeeUpdatePassword(
  session: Session | null,
  id: string,
  values: EmployeePasswordForm,
) {
  let data: Employee | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${EMPLOYEE_URL}/password/${id}`
    const response = await axios.post(url, values, {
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

export async function employeeArchiveIndex(
  session: Session | null,
  queryParams: NextParsedUrlQuery,
) {
  let data: EmployeeTable[] = []
  let errors: ErrorResponse = {}

  try {
    const queryString = buildQueryString(queryParams)
    const url = `${EMPLOYEE_ARCHIVE_URL}?${queryString}`
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${session?.user.access_token}` },
    })
    data = response.data
  } catch (err: any) {
    errors = handleAxiosError(err)
  }

  return { data, errors }
}

export async function employeeDelete(session: any, id: string, values: ArchiveForm) {
  let data: Employee | null = null
  let errors: ErrorResponse = {}

  try {
    const formData = createFormDataWithImage(values)
    const url = `${EMPLOYEE_URL}/${id}`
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

export async function employeeArchiveUpdate(session: any, id: string) {
  let data: Employee | null = null
  let errors: ErrorResponse = {}

  try {
    const url = `${EMPLOYEE_ARCHIVE_URL}/${id}`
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
