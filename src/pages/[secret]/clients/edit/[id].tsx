import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'

import { clientShow } from '@/api/clientService'
import ClientForm from '@/components/Client/ClientForm'
import { useErrorToast } from '@/hooks/useErrorToast'
import { authOptions } from '@/pages/api/auth/[...nextauth]'
import { Client } from '@/types/client'
import { ErrorResponse } from '@/types/types'

type EditClientPageProps = {
  clientData: Client
  clientErrors: ErrorResponse
}

export default function EditClientPage(props: EditClientPageProps) {
  const { clientData, clientErrors } = props
  useErrorToast({ errors: clientErrors })

  return <ClientForm client={clientData} />
}

export async function getServerSideProps({
  req,
  res,
  query,
}: {
  req: NextApiRequest
  res: NextApiResponse
  query: { id: string }
}) {
  const { id } = query
  const session = await getServerSession(req, res, authOptions)
  const { data: clientData, errors: clientErrors } = await clientShow(session, id)

  return { props: { clientData, clientErrors } }
}

EditClientPage.requiresAuthRole = 'manager'
