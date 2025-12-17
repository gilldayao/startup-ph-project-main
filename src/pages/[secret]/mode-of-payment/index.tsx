import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { mopArchiveUpdate, mopDelete, mopIndex } from '@/api/mopService'
import AddModeOfPaymentDialog from '@/components/Dialog/AddModeOfPaymentDialog'
import AppLayout from '@/components/Layouts/AppLayout'
import { ModeOfPaymentColumns } from '@/components/ModeOfPayment/ModeOfPaymentColumns'
import TableSection from '@/components/Section/TableSection'
import { useDialogState } from '@/hooks/useDialogState'
import { useErrorToast } from '@/hooks/useErrorToast'
import { ModeOfPaymentTable } from '@/types/mop'
import { ErrorResponse } from '@/types/types'

type ModeOfPaymentTablePageProps = {
  ModeOfPaymentData: ModeOfPaymentTable[]
  ModeOfPaymentErrors: ErrorResponse
}

export default function ModeOfPaymentTablePage(props: ModeOfPaymentTablePageProps) {
  const { ModeOfPaymentData, ModeOfPaymentErrors } = props
  useErrorToast({ errors: ModeOfPaymentErrors })

  const { isAddDialogOpen, openAddDialog, closeAddDialog } = useDialogState()

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Mode of Payment </title>
      </Head>
      <TableSection
        title="Mode of Payment"
        addButtonText="Add Mode of Payment"
        addButtonAction={openAddDialog}
        hideExport
        dataTableProps={{
          columns: ModeOfPaymentColumns,
          data: ModeOfPaymentData,
          actionService: { delete: mopDelete, restore: mopArchiveUpdate },
        }}
      />
      <AddModeOfPaymentDialog open={isAddDialogOpen} onClose={closeAddDialog} />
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
  const { data: ModeOfPaymentData, errors: ModeOfPaymentErrors } = await mopIndex(session, query)

  return {
    props: { ModeOfPaymentData, ModeOfPaymentErrors },
  }
}

ModeOfPaymentTablePage.requiresAuthRole = 'staff'
