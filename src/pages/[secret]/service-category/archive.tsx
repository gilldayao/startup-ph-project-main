import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { categoryArchiveIndex, categoryArchiveUpdate, categoryDelete } from '@/api/categoryService'
import { CategoryArchivedColumns } from '@/components/Category/CategoryArchivedColumns'
import AppLayout from '@/components/Layouts/AppLayout'
import TableSection from '@/components/Section/TableSection'
import { useErrorToast } from '@/hooks/useErrorToast'
import { CategoryTable } from '@/types/category'
import { ErrorResponse } from '@/types/types'

type ArchiveServiceCategoryTablePageProps = {
  categoryData: CategoryTable[]
  categoryErrors: ErrorResponse
}

export default function ArchiveServiceCategoryTablePage(
  props: ArchiveServiceCategoryTablePageProps,
) {
  const { categoryData, categoryErrors } = props
  useErrorToast({ errors: categoryErrors })

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Services Category Archive</title>
      </Head>
      <TableSection
        title="Archived Service Categories"
        dataTableProps={{
          columns: CategoryArchivedColumns,
          data: categoryData,
          actionService: { delete: categoryDelete, restore: categoryArchiveUpdate },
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
  const { data: categoryData, errors: categoryErrors } = await categoryArchiveIndex(session, query)

  return {
    props: { categoryData, categoryErrors },
  }
}

ArchiveServiceCategoryTablePage.requiresAuthRole = 'staff'
