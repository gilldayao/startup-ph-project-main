import { NextApiRequest, NextApiResponse } from 'next'
import { useRouter } from 'next/router'
import { getServerSession } from 'next-auth'

import { TransactionDropdownDataIndex, orderIndex, transactionShow } from '@/api/transactionService'
import TransactionFormPage from '@/components/Transaction/TransactionForm'
import { useErrorToast } from '@/hooks/useErrorToast'
import { authOptions } from '@/pages/api/auth/[...nextauth]'
import { Order } from '@/types/order'
import { Transaction, TransactionDropdownData } from '@/types/transaction'
import { ErrorResponse } from '@/types/types'

type EditTransactionPageProps = {
  transactionData: Transaction
  orderData: Order[]
  transactionErrors: ErrorResponse
  orderErrors: ErrorResponse
  dropdownData: TransactionDropdownData
  dropdownErrors: ErrorResponse
}
export default function AddTransactionPage(props: EditTransactionPageProps) {
  const {
    transactionData,
    orderData,
    transactionErrors,
    orderErrors,
    dropdownData,
    dropdownErrors,
  } = props
  useErrorToast({ errors: transactionErrors })
  useErrorToast({ errors: orderErrors })
  useErrorToast({ errors: dropdownErrors })
  const router = useRouter()

  return transactionData && orderData !== null ? (
    <TransactionFormPage
      clientData={dropdownData.clientData}
      mopData={dropdownData.mopData}
      serviceData={dropdownData.serviceData}
      employeeData={dropdownData.employeeData}
      transaction={transactionData}
      orders={orderData}
    />
  ) : (
    router.push('/transactions/add')
  )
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

  const { data: transactionData, errors: transactionErrors } = await transactionShow(session, id)
  const { data: orderData, errors: orderErrors } = await orderIndex(session, id)
  const { data: dropdownData, errors: dropdownErrors } = await TransactionDropdownDataIndex(session)

  return {
    props: {
      transactionData,
      orderData,
      dropdownData,
      transactionErrors,
      orderErrors,
      dropdownErrors,
    },
  }
}

AddTransactionPage.requiresAuthRole = 'staff'
