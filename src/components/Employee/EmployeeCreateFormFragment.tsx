import { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'

import EmployeePasswordDetails from './EmployeePasswordDetails'
import EmployeeUserDetails from './EmployeeUserDetails'
import { toast } from '../ui/use-toast'

import { employeeStore } from '@/api/employeeService'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useErrorToast } from '@/hooks/useErrorToast'
import { setValidationErrors } from '@/lib/setValidationErrors'
import { EmployeeCreateForm, EmployeeCreateFormSchema } from '@/types/employee'
import { ErrorResponse } from '@/types/types'

export default function EmployeeCreateFormFragment() {
  const router = useRouter()
  const { data: session } = useSession()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})

  useErrorToast({ errors: axiosErrors })

  const form = useForm<EmployeeCreateForm>({
    resolver: zodResolver(EmployeeCreateFormSchema),
    defaultValues: {},
  })
  const { setError } = form

  async function onSubmit(values: EmployeeCreateForm) {
    const { data, errors } = await employeeStore(session, values)
    if (errors && errors.errorsArray) {
      setValidationErrors(setError, errors.errorsArray)
      setAxiosErrors(errors)
    } else if (data) {
      router.push(`/${router.query.secret}/employees`)
      toast({
        title: `Employee profile created.`,
        description: `You've successfully created ${data.first_name} ${data.last_name}'s employee profile.`,
      })
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <EmployeeUserDetails form={form} />
        <EmployeePasswordDetails form={form} />

        {/* Buttons */}
        <div className="mt-8 flex justify-end">
          <div className="flex gap-4 ">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>

            <Button
              type="submit"
              className="w-full"
              isLoading={form.formState.isSubmitting || form.formState.isSubmitSuccessful}>
              Save
            </Button>
          </div>
        </div>
      </form>
    </Form>
  )
}
