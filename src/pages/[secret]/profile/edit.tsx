import { useSession } from 'next-auth/react'

import EmployeeFormPage from '@/components/Employee/EmployeeForm'

export default function EditUserProfilePage() {
  const { data: session } = useSession()
  const user = session?.user.user

  return <EmployeeFormPage employee={user} />
}

EditUserProfilePage.requiresAuthRole = 'staff'
