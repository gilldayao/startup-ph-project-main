import { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'

import EmployeePasswordDetails from './EmployeePasswordDetails'
import EmployeeUserDetails from './EmployeeUserDetails'
import { Separator } from '../ui/separator'
import { toast } from '../ui/use-toast'

import { employeeUpdatePassword, employeeUpdateUserDetails } from '@/api/employeeService'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useErrorToast } from '@/hooks/useErrorToast'
import { setValidationErrors } from '@/lib/setValidationErrors'
import {
  Employee,
  EmployeePasswordForm,
  EmployeePasswordSchema,
  EmployeeUserDetailsForm,
  EmployeeUserDetailsFormSchema,
} from '@/types/employee'
import { ErrorResponse } from '@/types/types'

type EmployeeUpdateFormFragmentProps = {
  employee: Employee
}

export default function EmployeeUpdateFormFragment(props: EmployeeUpdateFormFragmentProps) {
  const { employee } = props
  const router = useRouter()
  const { data: session, update } = useSession()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})

  const user = session?.user.user
  const isCurrentUser = user?.id === employee.id

  useErrorToast({ errors: axiosErrors })

  const userDetailsForm = useForm<EmployeeUserDetailsForm>({
    resolver: zodResolver(EmployeeUserDetailsFormSchema),
    defaultValues: {
      ...employee,
      middle_name: employee.middle_name ?? '',
      image: null,
      bio: employee.bio ?? '',
    },
  })
  const { setError: setErrorUserDetailsForm } = userDetailsForm
  async function onSubmitUserDetails(values: EmployeeUserDetailsForm) {
    const { data, errors } = await employeeUpdateUserDetails(
      session,
      employee.id,
      values,
      isCurrentUser,
    )
    if (errors && errors.errorsArray) {
      setValidationErrors(setErrorUserDetailsForm, errors.errorsArray)
      setAxiosErrors(errors)
    } else if (data) {
      if (isCurrentUser) await update(data)
      router.back()
      toast({
        title: `User Details Updated.`,
        description: `You've successfully updated ${data.first_name} ${data.last_name}'s user details.`,
      })
    }
  }

  const passwordDetailsForm = useForm<EmployeePasswordForm>({
    resolver: zodResolver(EmployeePasswordSchema),
    defaultValues: {},
  })
  const { setError: setErrorPasswordDetailsForm } = passwordDetailsForm
  async function onSubmitPasswordDetails(values: EmployeePasswordForm) {
    const { data, errors } = await employeeUpdatePassword(session, employee.id, values)
    if (errors && errors.errorsArray) {
      setValidationErrors(setErrorPasswordDetailsForm, errors.errorsArray)
      setAxiosErrors(errors)
    } else if (data) {
      router.back()
      toast({
        title: `Password Details Updated.`,
        description: `You've successfully updated ${data.first_name} ${data.last_name}'s password details.`,
      })
    }
  }
  return (
    <>
      <Form {...userDetailsForm}>
        <form onSubmit={userDetailsForm.handleSubmit(onSubmitUserDetails)}>
          <EmployeeUserDetails employee={employee} form={userDetailsForm} />

          {/* Buttons */}
          <div className="mt-8 flex justify-end">
            <div className="flex gap-4 ">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="w-full"
                isLoading={
                  userDetailsForm.formState.isSubmitting ||
                  userDetailsForm.formState.isSubmitSuccessful
                }>
                Save
              </Button>
            </div>
          </div>
        </form>
      </Form>

      <Separator className="my-8" />

      <Form {...passwordDetailsForm}>
        <form onSubmit={passwordDetailsForm.handleSubmit(onSubmitPasswordDetails)}>
          <EmployeePasswordDetails form={passwordDetailsForm} currentUser={isCurrentUser} />
          {/* Buttons */}
          <div className="mt-8 flex justify-end">
            <div className="flex gap-4 ">
              <Button
                type="submit"
                className="w-full"
                isLoading={
                  passwordDetailsForm.formState.isSubmitting ||
                  passwordDetailsForm.formState.isSubmitSuccessful
                }>
                Save New Password
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </>
  )
}
