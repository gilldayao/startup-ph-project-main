import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { clientShow } from '@/api/clientService'
import {
  transactionArchiveUpdate,
  transactionDelete,
  TransactionDropdownDataIndex,
  transactionIndex,
} from '@/api/transactionService'
import AppLayout from '@/components/Layouts/AppLayout'
import ClientProfileHeader from '@/components/Profile/ClientProfileHeader'
import { DataTable } from '@/components/tables/DataTable'
import { TransactionColumns } from '@/components/Transaction/TransactionColumns'
import { useErrorToast } from '@/hooks/useErrorToast'
import { generateTransactionTableSelectOptions } from '@/lib/selectOptionUtils'
import { Client } from '@/types/client'
import { TransactionDropdownData, TransactionTable } from '@/types/transaction'
import { ErrorResponse } from '@/types/types'

type ViewClientTransactionPageProps = {
  transactionData: TransactionTable[]
  transactionErrors: ErrorResponse
  clientData: Client
  clientErrors: ErrorResponse
  dropdownData: TransactionDropdownData
  dropdownErrors: ErrorResponse
}

export default function ViewClientTransactionPage(props: ViewClientTransactionPageProps) {
  const {
    clientData,
    clientErrors,
    transactionData,
    transactionErrors,
    dropdownData,
    dropdownErrors,
  } = props
  useErrorToast({ errors: clientErrors })
  useErrorToast({ errors: transactionErrors })
  useErrorToast({ errors: dropdownErrors })

  const router = useRouter()
  let currentPath = router.pathname.replace('[secret]', router.query.secret?.toString() || '')
  currentPath = currentPath.replace('[id]', '')
  const transactionTableSelectOptions = generateTransactionTableSelectOptions(
    dropdownData.serviceData,
    dropdownData.mopData,
    dropdownData.categoryData,
  )

  return (
    <AppLayout>
      <Head>
        <title>
          View Employee - {clientData.first_name} {clientData.last_name}
        </title>
      </Head>

      <div className="flex flex-col gap-6 p-8 font-Inter md:p-12">
        <ClientProfileHeader
          clientData={clientData}
          transactionData={transactionData}
          editPath={`${currentPath}/edit/${clientData.id}`}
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
  const { id: client, ...rest } = query
  const session = await getServerSession(req, res, authOptions)
  const { data: transactionData, errors: transactionErrors } = await transactionIndex(session, {
    ...rest,
    client,
  })
  const { data: clientData, errors: clientErrors } = await clientShow(session, client)
  const { data: dropdownData, errors: dropdownErrors } = await TransactionDropdownDataIndex(session)

  return {
    props: {
      transactionData,
      transactionErrors,
      clientData,
      clientErrors,
      dropdownData,
      dropdownErrors,
    },
  }
}

ViewClientTransactionPage.requiresAuthRole = 'staff'
