import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { employeeArchiveIndex, employeeArchiveUpdate, employeeDelete } from '@/api/employeeService'
import { EmployeeArchiveColumns } from '@/components/Employee/EmployeeArchiveColumns'
import AppLayout from '@/components/Layouts/AppLayout'
import TableSection from '@/components/Section/TableSection'
import { employeeTableSelectOptions } from '@/constants/tableSelectOptions'
import { useErrorToast } from '@/hooks/useErrorToast'
import { EmployeeTable } from '@/types/employee'
import { ErrorResponse } from '@/types/types'

type EmployeeArchivePageProps = {
  employeeData: EmployeeTable[]
  employeeErrors: ErrorResponse
}

export default function EmployeeArchivePage(props: EmployeeArchivePageProps) {
  const { employeeData, employeeErrors } = props
  useErrorToast({ errors: employeeErrors })
  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Employees Archive</title>
      </Head>
      <TableSection
        title="Archived Employees"
        dataTableProps={{
          columns: EmployeeArchiveColumns,
          data: employeeData,
          selectOptions: employeeTableSelectOptions,
          actionService: { delete: employeeDelete, restore: employeeArchiveUpdate },
        }}
      />
    </AppLayout>
  )
}

export async function getServerSideProps({
  req,
  res,
  query,
}: {
  req: NextApiRequest
  res: NextApiResponse
  query: NextParsedUrlQuery
}) {
  const session = await getServerSession(req, res, authOptions)
  const { data: employeeData, errors: employeeErrors } = await employeeArchiveIndex(session, query)

  return {
    props: { employeeData, employeeErrors },
  }
}

EmployeeArchivePage.requiresAuthRole = 'staff'
