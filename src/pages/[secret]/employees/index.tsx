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
  employeeArchiveUpdate,
  employeeDelete,
  employeeIndex,
  exportIndex,
} from '@/api/employeeService'
import { EmployeeColumns } from '@/components/Employee/EmployeeColumns'
import AppLayout from '@/components/Layouts/AppLayout'
import TableSection from '@/components/Section/TableSection'
import { employeeTableSelectOptions } from '@/constants/tableSelectOptions'
import { useErrorToast } from '@/hooks/useErrorToast'
import { EmployeeTable, ExportTable } from '@/types/employee'
import { ErrorResponse } from '@/types/types'

type EmployeePageProps = {
  employeeData: EmployeeTable[]
  exportData: ExportTable[]
  employeeErrors: ErrorResponse
  exportDataErrors: ErrorResponse
}

export default function EmployeePage(props: EmployeePageProps) {
  const { employeeData, employeeErrors, exportData, exportDataErrors } = props
  useErrorToast({ errors: employeeErrors })
  useErrorToast({ errors: exportDataErrors })

  const exportToExcel = async () => {
    const workbook = new Excel.Workbook()
    const worksheet = workbook.addWorksheet('Employees')

    // Add headers
    worksheet.columns = [
      { header: 'Employee ID', key: 'id' },
      { header: 'Name', key: 'name' },
      { header: 'Role', key: 'role' },
      { header: 'Email', key: 'email' },
      { header: 'Contact Number', key: 'contact_number' },
      { header: 'Transactions', key: 'transactions' },
      { header: 'Most Recent Transaction', key: 'most_recent_transaction' },
      { header: 'Image', key: 'image', width: 20 },
      { header: 'Bio', key: 'bio' },
      { header: 'Time Created', key: 'created_at' },
      { header: 'Time Updated', key: 'updated_at' },
    ]

    // Add data rows
    exportData.forEach(row => {
      const imageCell = worksheet
        .addRow({
          id: row.id,
          name: row.name,
          image: {
            text: row.image,
            hyperlink: row.image,
            tooltip: row.image,
          },
          role: row.role,
          bio: row.bio,
          created_at: row.created_at,
          updated_at: row.updated_at,
          email: row.email,
          contact_number: row.contact_number,
          transactions: row.transactions,
          most_recent_transaction: row.most_recent_transaction,
        })
        .getCell('H') // hardcoded only for image hyperlink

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
    const fileName = 'Employees.xlsx'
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
        <title>Marita Salon - Employees</title>
      </Head>
      <TableSection
        title="Employees"
        addButtonText="Add Employee"
        exportData={exportToExcel}
        dataTableProps={{
          columns: EmployeeColumns,
          data: employeeData,
          selectOptions: employeeTableSelectOptions,
          actionService: { delete: employeeDelete, restore: employeeArchiveUpdate },
        }}
        hideButtonForStaff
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
  const { data: employeeData, errors: employeeErrors } = await employeeIndex(session, query)
  const { data: exportData, errors: exportDataErrors } = await exportIndex(session, query)

  return {
    props: { employeeData, employeeErrors, exportData, exportDataErrors },
  }
}

EmployeePage.requiresAuthRole = 'staff'
