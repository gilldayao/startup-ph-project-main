import Head from 'next/head'
import generatePDF, { Resolution, Margin } from 'react-to-pdf'

import GuestLayout from '../../components/Layouts/GuestLayout'

import { transactionShowPublic } from '@/api/transactionService'
import ReceiptInfo from '@/components/Transaction/Receipt/ReceiptInfo'
import { Button } from '@/components/ui/button'
import { useErrorToast } from '@/hooks/useErrorToast'
import { formatDateTimeFileName } from '@/lib/dateUtils'
import { TransactionReceipt } from '@/types/transaction'
import { ErrorResponse } from '@/types/types'

type ReceiptPageProps = {
  transactionData: TransactionReceipt
  transactionErrors: ErrorResponse
}

export default function Receipt(props: ReceiptPageProps) {
  const { transactionData, transactionErrors } = props
  useErrorToast({ errors: transactionErrors })

  const currentDate = new Date() // Get current date and time
  const fileNameDate: string = formatDateTimeFileName(currentDate)

  // pdf export config
  const getTargetElement = () => document.getElementById('receipt-div')
  const options: any = {
    filename: `transaction_${transactionData?.id}_${fileNameDate}`,
    resolution: Resolution.MEDIUM,
    page: {
      margin: Margin.SMALL,
      format: [145, 80],
      orientation: 'portrait',
    },
    overrides: {
      pdf: {
        compress: true,
      },
      canvas: {
        useCORS: true,
        height: 700,
      },
    },
  }
  return (
    <GuestLayout>
      <Head>
        <title>Marita Salon</title>
      </Head>
      {transactionData ? (
        <div className="flex w-full flex-col items-center justify-center gap-8 p-8 font-Inter md:p-12">
          {/* Receipt Container */}
          <div className="rounded-lg border p-6 shadow">
            <div className="sm:max-w-[425px]">
              <div id="receipt-div">
                <ReceiptInfo transaction={transactionData} />
              </div>
            </div>
          </div>
          {/* Download Button */}
          <Button onClick={() => generatePDF(getTargetElement, options)}>Download</Button>
        </div>
      ) : (
        <div className="flex h-screen items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold">Transaction Receipt not found</h1>
            <p className="font-medium text-gray-600">
              This transaction does not exist, or has been archived.
            </p>
          </div>
        </div>
      )}
    </GuestLayout>
  )
}

export async function getServerSideProps({ query }: { query: { slug: string } }) {
  const { slug } = query
  const { data: transactionData, errors: transactionErrors } = await transactionShowPublic(slug)
  return {
    props: {
      transactionData,
      transactionErrors,
    },
  }
}
