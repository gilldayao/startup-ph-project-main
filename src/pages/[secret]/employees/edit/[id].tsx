import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'

import { employeeShow } from '@/api/employeeService'
import EmployeeForm from '@/components/Employee/EmployeeForm'
import { useErrorToast } from '@/hooks/useErrorToast'
import { authOptions } from '@/pages/api/auth/[...nextauth]'
import { Employee } from '@/types/employee'
import { ErrorResponse } from '@/types/types'

type EditEmployeePageProps = {
  employeeData: Employee
  employeeErrors: ErrorResponse
}

export default function EditEmployeePage(props: EditEmployeePageProps) {
  const { employeeData, employeeErrors } = props
  useErrorToast({ errors: employeeErrors })

  return <EmployeeForm employee={employeeData} />
}

export async function getServerSideProps({
  req,
  res,
  query,
}: {
  req: NextApiRequest
  res: NextApiResponse
  query: { id: string }
}) {
  const { id } = query
  const session = await getServerSession(req, res, authOptions)
  const { data: employeeData, errors: employeeErrors } = await employeeShow(session, id)

  return { props: { employeeData, employeeErrors } }
}

EditEmployeePage.requiresAuthRole = 'manager'
