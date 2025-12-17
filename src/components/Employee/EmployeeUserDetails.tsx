import { useState } from 'react'

import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { UseFormReturn } from 'react-hook-form'

import ImageInput from '../Input/ImageInput'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { Employee } from '@/types/employee'

type EmployeeUserDetailsProps = {
  employee?: Employee
  form: UseFormReturn<any>
}

export default function EmployeeUserDetails(props: EmployeeUserDetailsProps) {
  const { employee, form } = props
  const [preview, setPreview] = useState('')
  const { data: session } = useSession()
  const user = session?.user.user
  const isStaffUser = user?.role === 'staff'

  return (
    <>
      {/* Profile Picture */}
      <div className="mb-8 flex items-center gap-8">
        <Avatar className="size-24 lg:size-28">
          <AvatarImage asChild src={preview || employee?.image || ''} alt="Profile Picture">
            <Image src={preview || employee?.image || ''} fill alt="Profile Picture" />
          </AvatarImage>
          <AvatarFallback>Marita Salon</AvatarFallback>
        </Avatar>
        <ImageInput form={form} setPreview={setPreview} />
      </div>

      {/* Employee Information */}
      <h1 className="text-xl font-semibold text-teal-600">Employee Information</h1>
      <div className="mb-8 mt-4 flex flex-col gap-5">
        <div className="flex flex-col justify-between gap-2 lg:flex-row">
          {/* First Name */}
          <div className="flex w-full flex-col gap-2">
            <FormField
              control={form.control}
              name="first_name"
              defaultValue=""
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="first_name">
                    First Name <span className="text-red-700">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="First Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          {/* Middle Name */}
          <div className="flex w-full flex-col gap-2">
            <FormField
              control={form.control}
              name="middle_name"
              defaultValue=""
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="middle_name">Middle Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Middle Name" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          {/* Last Name */}
          <div className="flex w-full flex-col gap-2">
            <FormField
              control={form.control}
              name="last_name"
              defaultValue=""
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="last_name">
                    Last Name <span className="text-red-700">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Last Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="mb-1 flex flex-col gap-4">
          {/* Role Selection */}
          {!isStaffUser && (
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel htmlFor="role">
                    Role <span className="text-red-700">*</span>
                  </FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex gap-4">
                      <FormItem className="flex cursor-pointer items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem id="staff" value="staff" />
                        </FormControl>
                        <FormLabel htmlFor="staff" className="cursor-pointer">
                          Staff
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex cursor-pointer items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem id="manager" value="manager" />
                        </FormControl>
                        <FormLabel htmlFor="manager" className="cursor-pointer">
                          Manager
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>
        {/* Bio */}
        <div className="flex flex-col gap-2">
          <FormField
            control={form.control}
            name="bio"
            defaultValue=""
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="bio">Bio</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Write your remarks here"
                    className="resize-none"
                    {...field}
                    value={field.value || ''}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      {/* Contact Information */}
      <h1 className="text-xl font-semibold text-teal-600">Contact Information</h1>
      <div className="mb-8 mt-2 flex flex-col gap-5">
        <div className="flex flex-col justify-between gap-5 lg:flex-row">
          {/* Contact Number */}
          <div className="flex w-full flex-col gap-2">
            <FormField
              control={form.control}
              name="contact_number"
              defaultValue=""
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="contact_number">
                    Contact Number <span className="text-red-700">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="09XX XXX XXXX" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Email Address */}
          <div className="flex w-full flex-col gap-2">
            <FormField
              control={form.control}
              name="email"
              defaultValue=""
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="email">
                    Email Address <span className="text-red-700">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="your@mail.com" {...field} />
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
