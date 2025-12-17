/* eslint-disable no-param-reassign */
/* eslint-disable func-names */
// eslint-disable-next-line import/no-extraneous-dependencies
import * as Excel from 'exceljs'
import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { categoryIndex } from '@/api/categoryService'
import { itemArchiveUpdate, itemDelete, itemIndex, exportIndex } from '@/api/itemService'
import AppLayout from '@/components/Layouts/AppLayout'
import TableSection from '@/components/Section/TableSection'
import { ItemColumns } from '@/components/Service/ItemColumns'
import { itemTableSelectOptions } from '@/constants/tableSelectOptions'
import { useErrorToast } from '@/hooks/useErrorToast'
import { convertDataToSelectOptions } from '@/lib/convertDataToSelectOptions'
import { Category } from '@/types/category'
import { ItemTable, ExportTable } from '@/types/item'
import { ErrorResponse } from '@/types/types'

type ServicePageProps = {
  exportData: ExportTable[]
  itemData: ItemTable[]
  categoryData: Category[]
  exportErrors: ErrorResponse
  itemErrors: ErrorResponse
  categoryErrors: ErrorResponse
}

export default function ServicePage(props: ServicePageProps) {
  const { itemData, categoryData, itemErrors, categoryErrors, exportData, exportErrors } = props
  useErrorToast({ errors: itemErrors })
  useErrorToast({ errors: categoryErrors })
  useErrorToast({ errors: exportErrors })

  const categoryOptions = convertDataToSelectOptions({
    title: 'Category',
    data: categoryData,
    queryKey: 'category',
  })

  const selectOptions = [...categoryOptions, ...itemTableSelectOptions]

  const exportToExcel = async () => {
    const workbook = new Excel.Workbook()
    const worksheet = workbook.addWorksheet('Services')

    // Add headers
    worksheet.columns = [
      { header: 'Item ID', key: 'id' },
      { header: 'Name', key: 'name' },
      { header: 'Price', key: 'price' },
      { header: 'Category', key: 'category_id' },
      { header: 'Subcategory', key: 'subcategory' },
      { header: 'Status', key: 'status' },
      { header: 'Number of Items Sold', key: 'number_of_items_sold' },
      { header: 'Image', key: 'image' },
      { header: 'Description', key: 'description' },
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
          category_id: row.category_id,
          subcategory: row.subcategory,
          status: row.status,
          number_of_items_sold: row.number_of_items_sold,
          price: row.price,
          description: row.description,
          created_at: row.created_at,
          updated_at: row.updated_at,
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
    const fileName = 'Services.xlsx'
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
        <title>Marita Salon - Services</title>
      </Head>
      <TableSection
        title="Services"
        addButtonText="Add Service"
        exportData={exportToExcel}
        dataTableProps={{
          columns: ItemColumns,
          data: itemData,
          selectOptions,
          actionService: { delete: itemDelete, restore: itemArchiveUpdate },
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
  const { data: itemData, errors: itemErrors } = await itemIndex(session, query)
  const { data: categoryData, errors: categoryErrors } = await categoryIndex(session, query)
  const { data: exportData, errors: exportErrors } = await exportIndex(session, query)

  return {
    props: { itemData, categoryData, itemErrors, categoryErrors, exportData, exportErrors },
  }
}

ServicePage.requiresAuthRole = 'staff'
