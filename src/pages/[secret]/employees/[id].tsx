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
  TransactionDropdownDataIndex,
  transactionIndex,
} from '@/api/transactionService'
import AppLayout from '@/components/Layouts/AppLayout'
import EmployeeProfileHeader from '@/components/Profile/EmployeeProfileHeader'
import { DataTable } from '@/components/tables/DataTable'
import { TransactionColumns } from '@/components/Transaction/TransactionColumns'
import { useErrorToast } from '@/hooks/useErrorToast'
import { generateTransactionTableSelectOptions } from '@/lib/selectOptionUtils'
import { Employee } from '@/types/employee'
import { TransactionDropdownData, TransactionTable } from '@/types/transaction'
import { ErrorResponse } from '@/types/types'

type ViewEmployeeTransactionPageProps = {
  transactionData: TransactionTable[]
  transactionErrors: ErrorResponse
  employeeData: Employee
  employeeErrors: ErrorResponse
  dropdownData: TransactionDropdownData
  dropdownErrors: ErrorResponse
}

export default function ViewEmployeeTransactionPage(props: ViewEmployeeTransactionPageProps) {
  const {
    employeeData,
    employeeErrors,
    transactionData,
    transactionErrors,
    dropdownData,
    dropdownErrors,
  } = props
  useErrorToast({ errors: employeeErrors })
  useErrorToast({ errors: transactionErrors })
  useErrorToast({ errors: dropdownErrors })

  const router = useRouter()
  let currentPath = router.pathname.replace('[secret]', router.query.secret?.toString() || '')
  currentPath = currentPath.replace('[id]', '')
  const transactionTableSelectOptions = generateTransactionTableSelectOptions(
    dropdownData.serviceData,
    dropdownData.mopData,
    dropdownData.serviceData,
  )

  return (
    <AppLayout>
      <Head>
        <title>
          View Employee - {employeeData.first_name} {employeeData.last_name}
        </title>
      </Head>

      <div className="flex flex-col gap-6 p-8 font-Inter md:p-12">
        <EmployeeProfileHeader
          employeeData={employeeData}
          transactionData={transactionData}
          editPath={`${currentPath}/edit/${employeeData.id}`}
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
  const { id: employee, ...rest } = query
  const session = await getServerSession(req, res, authOptions)
  const { data: transactionData, errors: transactionErrors } = await transactionIndex(session, {
    ...rest,
    employee,
  })
  const { data: employeeData, errors: employeeErrors } = await employeeShow(session, employee)
  const { data: dropdownData, errors: dropdownErrors } = await TransactionDropdownDataIndex(session)

  return {
    props: {
      transactionData,
      transactionErrors,
      employeeData,
      employeeErrors,
      dropdownData,
      dropdownErrors,
    },
  }
}

ViewEmployeeTransactionPage.requiresAuthRole = 'staff'
