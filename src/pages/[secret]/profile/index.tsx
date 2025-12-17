import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { employeeShow } from '@/api/employeeService'
import {
  transactionArchiveUpdate,
  transactionDelete,
  transactionIndex,
} from '@/api/transactionService'
import AppLayout from '@/components/Layouts/AppLayout'
import EmployeeProfileHeader from '@/components/Profile/EmployeeProfileHeader'
import { DataTable } from '@/components/tables/DataTable'
import { TransactionColumns } from '@/components/Transaction/TransactionColumns'
import { transactionTableSelectOptions } from '@/constants/tableSelectOptions'
import { useErrorToast } from '@/hooks/useErrorToast'
import { Employee } from '@/types/employee'
import { TransactionTable } from '@/types/transaction'
import { ErrorResponse } from '@/types/types'

type MyProfilePageProps = {
  transactionData: TransactionTable[]
  transactionErrors: ErrorResponse
  employeeData: Employee
  employeeErrors: ErrorResponse
}

export default function MyProfilePage(props: MyProfilePageProps) {
  const { employeeData, employeeErrors, transactionData, transactionErrors } = props
  useErrorToast({ errors: employeeErrors })
  useErrorToast({ errors: transactionErrors })
  const router = useRouter()
  const currentPath = router.pathname.replace('[secret]', process.env.NEXT_PUBLIC_STAFF_URL || '')

  if (!employeeData || !transactionData) {
    return <div>Loading...</div>
  }

  return (
    <AppLayout>
      <Head>
        <title>
          My Profile - {employeeData.first_name} {employeeData.last_name}
        </title>
      </Head>

      <div className="flex flex-col gap-6 p-8 font-Inter md:p-12">
        <EmployeeProfileHeader
          employeeData={employeeData}
          transactionData={transactionData}
          editPath={`${currentPath}/edit`}
          showEdit
        />

        {/* Divider */}
        <div className="my-8 h-0.5 w-full bg-neutral-100" />

        <div className="w-full">
          <DataTable
            columns={TransactionColumns}
            data={transactionData}
            selectOptions={transactionTableSelectOptions}
            actionService={{ delete: transactionDelete, restore: transactionArchiveUpdate }}
            dateRange
          />
        </div>
      </div>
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
  const { id: employee, secret, ...rest } = query
  const session = await getServerSession(req, res, authOptions)
  const { data: transactionData, errors: transactionErrors } = await transactionIndex(session, {
    ...rest,
    employee: session?.user.user.id,
  })
  const { data: employeeData, errors: employeeErrors } = await employeeShow(
    session,
    session?.user.user.id,
  )
  return { props: { transactionData, transactionErrors, employeeData, employeeErrors } }
}

MyProfilePage.requiresAuthRole = 'staff'
