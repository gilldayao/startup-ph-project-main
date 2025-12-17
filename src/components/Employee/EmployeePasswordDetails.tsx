import { UseFormReturn } from 'react-hook-form'

import { PasswordInput } from '../ui/password-input'

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'

type EmployeePasswordDetailsProps = {
  form: UseFormReturn<any>
  currentUser?: boolean
}

export default function EmployeePasswordDetails(props: EmployeePasswordDetailsProps) {
  const { form, currentUser } = props

  return (
    <>
      {/* Password */}
      <h1 className="text-xl font-semibold text-teal-600">Password</h1>
      <div className="mb-8 mt-2 flex flex-col gap-5">
        <div className="flex flex-col justify-between gap-5 lg:flex-row">
          {currentUser && (
            // Old Password
            <div className="flex w-full flex-col gap-2">
              <FormField
                control={form.control}
                name="password_old"
                defaultValue=""
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="password">
                      Old Password <span className="text-red-700">*</span>
                    </FormLabel>
                    <FormControl>
                      <PasswordInput placeholder="Old Password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}
          {/* Password */}
          <div className="flex w-full flex-col gap-2">
            <FormField
              control={form.control}
              name="password"
              defaultValue=""
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="password">
                    Password <span className="text-red-700">*</span>
                  </FormLabel>
                  <FormControl>
                    <PasswordInput placeholder="Password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          {/* Confirm Password */}
          <div className="flex w-full flex-col gap-2">
            <FormField
              control={form.control}
              name="password_confirm"
              defaultValue=""
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="password_confirm">
                    Confirm Password <span className="text-red-700">*</span>
                  </FormLabel>
                  <FormControl>
                    <PasswordInput placeholder="Confirm Password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
      </div>
    </>
  )
}
