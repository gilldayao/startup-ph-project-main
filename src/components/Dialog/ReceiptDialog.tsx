/* eslint-disable react/function-component-definition */
import React from 'react'

import Link from 'next/link'
// eslint-disable-next-line import/no-extraneous-dependencies
import { useRouter } from 'next/router'
import generatePDF, { Resolution, Margin } from 'react-to-pdf'

import ReceiptInfo from '../Transaction/Receipt/ReceiptInfo'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog'
import { formatDateTimeFileName } from '@/lib/dateUtils'
import { TransactionReceipt } from '@/types/transaction'

interface ReceiptDialogProps {
  user?: any
  transaction?: TransactionReceipt
  open: boolean
  onClose: () => void
}

const ReceiptDialog: React.FC<ReceiptDialogProps> = ({ user, transaction, open, onClose }) => {
  const currentDate = new Date()
  const fileNameDate: string = formatDateTimeFileName(currentDate)
  const router = useRouter()
  // pdf export config
  const getTargetElement = () => document.getElementById('receipt-div')
  const options: any = {
    filename: `transaction_${transaction?.id}_${fileNameDate}`,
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
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <div id="receipt-div">
          {transaction && <ReceiptInfo transaction={transaction} user={user} />}
        </div>
        <DialogFooter className="flex flex-col-reverse gap-2 md:flex-row md:gap-0">
          <Link href={`/${router.query.secret}/transactions/edit/${transaction?.id}`}>
            <Button variant="outline" className="w-full">
              Edit
            </Button>
          </Link>
          <Button onClick={() => generatePDF(getTargetElement, options)}>Download</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ReceiptDialog
