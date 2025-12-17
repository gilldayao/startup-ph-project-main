/* eslint-disable no-param-reassign */
/* eslint-disable func-names */
// eslint-disable-next-line import/no-extraneous-dependencies
import * as Excel from 'exceljs'
import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { clientIndex, clientArchiveUpdate, clientDelete, exportIndex } from '@/api/clientService'
import { ClientColumns } from '@/components/Client/ClientColumns'
import AppLayout from '@/components/Layouts/AppLayout'
import TableSection from '@/components/Section/TableSection'
import { clientTableSelectOptions } from '@/constants/tableSelectOptions'
import { useErrorToast } from '@/hooks/useErrorToast'
import { ClientTable, ExportTable } from '@/types/client'
import { ErrorResponse } from '@/types/types'

type ClientPageProps = {
  exportData: ExportTable[]
  clientData: ClientTable[]
  exportErrors: ErrorResponse
  clientErrors: ErrorResponse
}

export default function ClientPage(props: ClientPageProps) {
  const { clientData, clientErrors, exportData, exportErrors } = props
  useErrorToast({ errors: clientErrors })
  useErrorToast({ errors: exportErrors })

  const exportToExcel = async () => {
    const workbook = new Excel.Workbook()
    const worksheet = workbook.addWorksheet('Clients')

    // Add headers
    worksheet.columns = [
      { header: 'Client ID', key: 'id' },
      { header: 'Name', key: 'name' },
      { header: 'Email', key: 'email' },
      { header: 'Contact Number', key: 'contact_number' },
      { header: 'Address', key: 'full_address' },
      { header: 'Transactions', key: 'number_of_transactions' },
      { header: 'Most Recent Transaction', key: 'most_recent_transaction' },
      { header: 'Notes', key: 'notes' },
      { header: 'Time Created', key: 'created_at' },
      { header: 'Time Updated', key: 'updated_at' },
    ]

    // Add data rows
    exportData.forEach(row => {
      const imageCell = worksheet
        .addRow({
          id: row.id,
          name: row.name,
          email: {
            text: row.email,
            hyperlink: row.email,
            tooltip: row.email,
          },
          full_address: row.full_address,
          notes: row.notes,
          created_at: row.created_at,
          updated_at: row.updated_at,
          contact_number: row.contact_number,
          number_of_transactions: row.number_of_transactions,
          most_recent_transaction: row.most_recent_transaction,
        })
        .getCell('C') // hardcoded only for image hyperlink

      // Set background color only for the image cell
      imageCell.font = {
        color: { argb: 'FF0000FF' },
      }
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
    const fileName = 'Clients.xlsx'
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

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Clients</title>
      </Head>
      <TableSection
        title="Clients"
        addButtonText="Add Client"
        exportData={exportToExcel}
        dataTableProps={{
          columns: ClientColumns,
          data: clientData,
          selectOptions: clientTableSelectOptions,
          actionService: { delete: clientDelete, restore: clientArchiveUpdate },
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
  const { data: clientData, errors: clientErrors } = await clientIndex(session, query)
  const { data: exportData, errors: exportErrors } = await exportIndex(session, query)

  return {
    props: { clientData, clientErrors, exportData, exportErrors },
  }
}

ClientPage.requiresAuthRole = 'staff'
