import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import {
  transactionArchiveIndex,
  transactionArchiveUpdate,
  transactionDelete,
} from '@/api/transactionService'
import AppLayout from '@/components/Layouts/AppLayout'
import TableSection from '@/components/Section/TableSection'
import { TransactionArchiveColumns } from '@/components/Transaction/TransactionArchiveColumns'
import { transactionTableSelectOptions } from '@/constants/tableSelectOptions'
import { useErrorToast } from '@/hooks/useErrorToast'
import { TransactionTable } from '@/types/transaction'
import { ErrorResponse } from '@/types/types'

type TransactionArchivePageProps = {
  transactionData: TransactionTable[]
  transactionErrors: ErrorResponse
}

export default function TransactionArchivePage(props: TransactionArchivePageProps) {
  const { transactionData, transactionErrors } = props
  useErrorToast({ errors: transactionErrors })

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Transactions Archive</title>
      </Head>
      <TableSection
        title="Archived Transactions"
        dataTableProps={{
          columns: TransactionArchiveColumns,
          data: transactionData,
          selectOptions: transactionTableSelectOptions,
          actionService: { delete: transactionDelete, restore: transactionArchiveUpdate },
          dateRange: true,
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
  const { data: transactionData, errors: transactionErrors } = await transactionArchiveIndex(
    session,
    query,
  )

  return { props: { transactionData, transactionErrors } }
}

TransactionArchivePage.requiresAuthRole = 'staff'
