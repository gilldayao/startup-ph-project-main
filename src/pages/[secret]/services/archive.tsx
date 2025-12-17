import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { categoryIndex } from '@/api/categoryService'
import { itemArchiveIndex, itemArchiveUpdate, itemDelete } from '@/api/itemService'
import AppLayout from '@/components/Layouts/AppLayout'
import TableSection from '@/components/Section/TableSection'
import { ItemArchivedColumns } from '@/components/Service/ItemArchivedColumns'
import { itemTableSelectOptions } from '@/constants/tableSelectOptions'
import { useErrorToast } from '@/hooks/useErrorToast'
import { convertDataToSelectOptions } from '@/lib/convertDataToSelectOptions'
import { Category } from '@/types/category'
import { ItemTable } from '@/types/item'
import { ErrorResponse } from '@/types/types'

type ItemArchivePageProps = {
  itemData: ItemTable[]
  categoryData: Category[]
  itemErrors: ErrorResponse
  categoryErrors: ErrorResponse
}

export default function ItemArchivePage(props: ItemArchivePageProps) {
  const { itemData, categoryData, itemErrors, categoryErrors } = props
  useErrorToast({ errors: itemErrors })
  useErrorToast({ errors: categoryErrors })

  const categoryOptions = convertDataToSelectOptions({
    title: 'Category',
    data: categoryData,
    queryKey: 'category',
  })

  const selectOptions = [...categoryOptions, ...itemTableSelectOptions]

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Services Archive</title>
      </Head>
      <TableSection
        title="Archived Services"
        dataTableProps={{
          columns: ItemArchivedColumns,
          data: itemData,
          selectOptions,
          actionService: { delete: itemDelete, restore: itemArchiveUpdate },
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
  const { data: itemData, errors: itemErrors } = await itemArchiveIndex(session, query)
  const { data: categoryData, errors: categoryErrors } = await categoryIndex(session, query)

  return {
    props: { itemData, categoryData, itemErrors, categoryErrors },
  }
}

ItemArchivePage.requiresAuthRole = 'staff'
