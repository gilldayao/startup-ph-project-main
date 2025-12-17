import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { categoryIndex } from '@/api/categoryService'
import ServiceForm from '@/components/Service/ServiceForm'
import { useErrorToast } from '@/hooks/useErrorToast'
import { Category } from '@/types/category'
import { ErrorResponse } from '@/types/types'

type AddServicePageProps = {
  categoryData: Category[]
  categoryErrors: ErrorResponse
}

export default function AddServicePage(props: AddServicePageProps) {
  const { categoryData, categoryErrors } = props
  useErrorToast({ errors: categoryErrors })

  return <ServiceForm dataCategory={categoryData} />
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

AddServicePage.requiresAuthRole = 'manager'
