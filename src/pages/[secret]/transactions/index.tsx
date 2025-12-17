/* eslint-disable no-param-reassign */
/* eslint-disable func-names */
// eslint-disable-next-line import/no-extraneous-dependencies
import * as Excel from 'exceljs'
import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import {
  exportIndex,
  TransactionDropdownDataIndex,
  transactionArchiveUpdate,
  transactionDelete,
  transactionIndex,
} from '@/api/transactionService'
import AppLayout from '@/components/Layouts/AppLayout'
import TableSection from '@/components/Section/TableSection'
import { TransactionColumns } from '@/components/Transaction/TransactionColumns'
import { useErrorToast } from '@/hooks/useErrorToast'
import { generateTransactionTableSelectOptions } from '@/lib/selectOptionUtils'
import { TransactionDropdownData, TransactionTable, ExportTable } from '@/types/transaction'
import { ErrorResponse } from '@/types/types'

type TransactionPageProps = {
  exportData: ExportTable[]
  transactionData: TransactionTable[]
  exportErrors: ErrorResponse
  transactionErrors: ErrorResponse
  dropdownData: TransactionDropdownData
  dropdownErrors: ErrorResponse
}

export default function TransactionPage(props: TransactionPageProps) {
  const {
    transactionData,
    transactionErrors,
    exportData,
    exportErrors,
    dropdownData,
    dropdownErrors,
  } = props
  useErrorToast({ errors: transactionErrors })
  useErrorToast({ errors: exportErrors })

  const exportToExcel = async () => {
    const workbook = new Excel.Workbook()
    const worksheet = workbook.addWorksheet('Transactions')

    // Add headers
    worksheet.columns = [
      { header: 'Transaction ID', key: 'id' },
      { header: 'Name', key: 'name' },
      { header: 'Service', key: 'service' },
      { header: 'Payment', key: 'payment' },
      { header: 'Discount', key: 'discount' },
      { header: 'Reference Number', key: 'ref_number' },
      { header: 'Transaction Status', key: 'transact_status' },
      { header: 'Notes', key: 'notes' },
      { header: 'Timestamp', key: 'timestamp' },
    ]

    // Add data rows
    exportData.forEach(row => {
      worksheet.addRow(row)
    })

    // Set the first row as bold
    if (worksheet.getRow(1)) {
      worksheet.getRow(1).eachCell(cell => {
        cell.font = { bold: true }
      })
    }

    // Loop through cells
    worksheet.eachRow({ includeEmpty: false }, function (row) {
      row.eachCell({ includeEmpty: false }, function (cell) {
        // Check if cell is not empty
        if (cell.value) {
          // Add borders to the cell
          // eslint-disable-next-line no-param-reassign
          cell.border = {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' },
          }

          cell.alignment = {
            horizontal: 'center',
            vertical: 'middle',
          }
        }
      })
    })

    // Automatically adjust column widths based on content
    if (worksheet.columns) {
      worksheet.columns.forEach(column => {
        if (column && column.eachCell) {
          let maxLength = 0
          column.eachCell({ includeEmpty: true }, cell => {
            const columnWidth = cell.value ? cell.value.toString().length : 10 // Minimum width
            maxLength = Math.max(maxLength, columnWidth)
          })
          // eslint-disable-next-line no-param-reassign
          column.width = maxLength < 10 ? 10 : maxLength // Minimum width of 10
        }
      })
    }

    // Set autofilter on the first column
    worksheet.autoFilter = {
      from: 'A1',
      to: { row: 1, column: worksheet.columns.length },
    }

    // Set response headers
    const fileName = 'Transactions.xlsx'
    const buffer = await workbook.xlsx.writeBuffer()

    // Trigger file download
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', fileName)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  useErrorToast({ errors: dropdownErrors })

  const transactionTableSelectOptions = generateTransactionTableSelectOptions(
    dropdownData.serviceData,
    dropdownData.mopData,
    dropdownData.categoryData,
  )

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Transactions</title>
      </Head>
      <TableSection
        title="Transactions"
        addButtonText="Add Transaction"
        exportData={exportToExcel}
        dataTableProps={{
          columns: TransactionColumns,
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
  const { data: transactionData, errors: transactionErrors } = await transactionIndex(
    session,
    query,
  )
  const { data: exportData, errors: exportErrors } = await exportIndex(session, query)
  const { data: dropdownData, errors: dropdownErrors } = await TransactionDropdownDataIndex(session)

  return {
    props: {
      transactionData,
      transactionErrors,
      exportData,
      exportErrors,
      dropdownData,
      dropdownErrors,
    },
  }
}

TransactionPage.requiresAuthRole = 'staff'
