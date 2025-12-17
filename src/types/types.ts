import { Dispatch, SetStateAction } from 'react'

import { ColumnDef } from '@tanstack/react-table'
import { Session } from 'next-auth'

import { ArchiveForm } from './archive'

declare type AuthMiddleware = 'auth' | 'guest' | 'manager'

export type IUseAuth = {
  middleware: AuthMiddleware
  redirectIfAuthenticated?: string
}

export type IApiRequest = {
  setErrors: Dispatch<SetStateAction<never[]>>
  setStatus: Dispatch<SetStateAction<any | null>>
  [key: string]: any
}

export type CustomAuthComponent = {
  requiresAuthRole?: UserRoles
}

export type UserRoles = 'staff' | 'manager'

export type ErrorResponse = {
  status?: number
  axiosError?: string
  message?: string
  errorsArray?: {
    [key: string]: string[]
  }
}

export type TableSelectOptions = {
  title: string
  options: string[]
  queryKey: string
}

export type ComboOption = {
  name: string
  id: string
}

export type MultipleComboOption = {
  value: string
  name: string
  category?: string
}

export type ActionService = {
  delete: (session: Session | null, id: string, values: ArchiveForm) => Promise<any>
  restore: (session: Session | null, id: string) => Promise<any>
}

export type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  selectOptions?: TableSelectOptions[]
  actionService: ActionService
  dateRange?: boolean
}
