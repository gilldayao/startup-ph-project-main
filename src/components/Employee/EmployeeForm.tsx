import Head from 'next/head'

import EmployeeCreateFormFragment from './EmployeeCreateFormFragment'
import EmployeeUpdateFormFragment from './EmployeeUpdateFormFragment'

import AppLayout from '@/components/Layouts/AppLayout'
import { Employee } from '@/types/employee'

type EmployeeFormProps = {
  employee?: Employee
}

export default function EmployeeForm(props: EmployeeFormProps) {
  const { employee } = props

  const formMode = employee ? 'edit' : 'add'
  const formHeader = formMode === 'add' ? 'Add' : 'Edit'

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - {formHeader} Employee</title>
      </Head>
      <div className="flex flex-col p-8 font-Inter md:p-12">
        <h1 className="mb-8 text-3xl font-bold">{formHeader} Profile</h1>
        {employee ? (
          <EmployeeUpdateFormFragment employee={employee} />
        ) : (
          <EmployeeCreateFormFragment />
        )}
      </div>
    </AppLayout>
  )
}
