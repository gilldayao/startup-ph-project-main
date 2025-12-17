import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { mopArchiveIndex, mopArchiveUpdate, mopDelete } from '@/api/mopService'
import AppLayout from '@/components/Layouts/AppLayout'
import { ModeOfPaymentArchivedColumns } from '@/components/ModeOfPayment/ModeOfPaymentArchivedColumns'
import TableSection from '@/components/Section/TableSection'
import { useErrorToast } from '@/hooks/useErrorToast'
import { ModeOfPaymentTable } from '@/types/mop'
import { ErrorResponse } from '@/types/types'

type ModeOfPaymentTablePageProps = {
  ModeOfPaymentData: ModeOfPaymentTable[]
  ModeOfPaymentErrors: ErrorResponse
}

export default function ArchiveModeOfPaymentTablePage(props: ModeOfPaymentTablePageProps) {
  const { ModeOfPaymentData, ModeOfPaymentErrors } = props
  useErrorToast({ errors: ModeOfPaymentErrors })
  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Mode of Payment Archive</title>
      </Head>
      <TableSection
        title="Archived Mode of Payment"
        dataTableProps={{
          columns: ModeOfPaymentArchivedColumns,
          data: ModeOfPaymentData,
          actionService: { delete: mopDelete, restore: mopArchiveUpdate },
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
  const { data: ModeOfPaymentData, errors: ModeOfPaymentErrors } = await mopArchiveIndex(
    session,
    query,
  )

  return {
    props: { ModeOfPaymentData, ModeOfPaymentErrors },
  }
}

ArchiveModeOfPaymentTablePage.requiresAuthRole = 'staff'
