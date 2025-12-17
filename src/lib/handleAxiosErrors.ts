import { ErrorResponse } from '@/types/types'

export function handleAxiosError(err: any): ErrorResponse {
  const errors: ErrorResponse = {
    status: err.response?.status,
    axiosError: err.message,
    message: err.response?.data.message || 'Unknown error',
    errorsArray: err.response?.data.errors || {},
  }
  return errors
}
