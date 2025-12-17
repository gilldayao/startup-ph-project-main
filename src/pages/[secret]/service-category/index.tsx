import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { categoryArchiveUpdate, categoryDelete, categoryIndex } from '@/api/categoryService'
import { CategoryColumns } from '@/components/Category/CategoryColumns'
import AddServiceCategoryDialog from '@/components/Dialog/AddServiceCategoryDialog'
import AppLayout from '@/components/Layouts/AppLayout'
import TableSection from '@/components/Section/TableSection'
import { useDialogState } from '@/hooks/useDialogState'
import { useErrorToast } from '@/hooks/useErrorToast'
import { CategoryTable } from '@/types/category'
import { ErrorResponse } from '@/types/types'

type ServiceCategoryTablePageProps = {
  categoryData: CategoryTable[]
  categoryErrors: ErrorResponse
}

export default function ServiceCategoryTablePage(props: ServiceCategoryTablePageProps) {
  const { categoryData, categoryErrors } = props
  useErrorToast({ errors: categoryErrors })

  const { isAddDialogOpen, openAddDialog, closeAddDialog } = useDialogState()

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Service Category</title>
      </Head>
      <TableSection
        title="Service Categories"
        addButtonText="Add Service Category"
        addButtonAction={openAddDialog}
        hideExport
        dataTableProps={{
          columns: CategoryColumns,
          data: categoryData,
          actionService: { delete: categoryDelete, restore: categoryArchiveUpdate },
        }}
      />
      <AddServiceCategoryDialog open={isAddDialogOpen} onClose={closeAddDialog} />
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
  const { data: categoryData, errors: categoryErrors } = await categoryIndex(session, query)

  return {
    props: { categoryData, categoryErrors },
  }
}

ServiceCategoryTablePage.requiresAuthRole = 'staff'
