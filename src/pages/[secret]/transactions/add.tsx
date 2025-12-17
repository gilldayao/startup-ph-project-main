import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { TransactionDropdownDataIndex } from '@/api/transactionService'
import TransactionFormPage from '@/components/Transaction/TransactionForm'
import { useErrorToast } from '@/hooks/useErrorToast'
import { TransactionDropdownData } from '@/types/transaction'
import { ErrorResponse } from '@/types/types'

type AddTransactionPageProps = {
  dropdownData: TransactionDropdownData
  dropdownErrors: ErrorResponse
}
export default function AddTransactionPage(props: AddTransactionPageProps) {
  const { dropdownData, dropdownErrors } = props
  useErrorToast({ errors: dropdownErrors })

  return (
    <TransactionFormPage
      clientData={dropdownData.clientData}
      mopData={dropdownData.mopData}
      serviceData={dropdownData.serviceData}
      employeeData={dropdownData.employeeData}
    />
  )
}

export async function getServerSideProps({
  req,
  res,
}: {
  req: NextApiRequest
  res: NextApiResponse
  query: NextParsedUrlQuery
}) {
  const session = await getServerSession(req, res, authOptions)
  const { data: dropdownData, errors: dropdownErrors } = await TransactionDropdownDataIndex(session)

  return {
    props: {
      dropdownData,
      dropdownErrors,
    },
  }
}

AddTransactionPage.requiresAuthRole = 'staff'
