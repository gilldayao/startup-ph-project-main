import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { clientArchiveUpdate, clientDelete, clientArchiveIndex } from '@/api/clientService'
import { ClientArchivedColumns } from '@/components/Client/ClientArchivedColumns'
import AppLayout from '@/components/Layouts/AppLayout'
import TableSection from '@/components/Section/TableSection'
import { useErrorToast } from '@/hooks/useErrorToast'
import { ClientTable } from '@/types/client'
import { ErrorResponse } from '@/types/types'

type ClientPageProps = {
  clientData: ClientTable[]
  clientErrors: ErrorResponse
}

export default function ClientPage(props: ClientPageProps) {
  const { clientData, clientErrors } = props
  useErrorToast({ errors: clientErrors })
  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Archived Clients</title>
      </Head>
      <TableSection
        title="Archived Clients"
        dataTableProps={{
          columns: ClientArchivedColumns,
          data: clientData,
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
  const { data: clientData, errors: clientErrors } = await clientArchiveIndex(session, query)
  return {
    props: { clientData, clientErrors },
  }
}

ClientPage.requiresAuthRole = 'staff'
