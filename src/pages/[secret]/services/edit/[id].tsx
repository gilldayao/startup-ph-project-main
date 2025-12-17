import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'

import { categoryIndex } from '@/api/categoryService'
import { itemShow } from '@/api/itemService'
import ServiceForm from '@/components/Service/ServiceForm'
import { useErrorToast } from '@/hooks/useErrorToast'
import { authOptions } from '@/pages/api/auth/[...nextauth]'
import { Category } from '@/types/category'
import { Item } from '@/types/item'
import { ErrorResponse } from '@/types/types'

type EditItemPageProps = {
  itemData: Item
  categoryData: Category[]
  itemErrors: ErrorResponse
  categoryErrors: ErrorResponse
}

export default function EditItemPage(props: EditItemPageProps) {
  const { itemData, categoryData, itemErrors, categoryErrors } = props
  useErrorToast({ errors: itemErrors })
  useErrorToast({ errors: categoryErrors })

  return <ServiceForm dataItem={itemData} dataCategory={categoryData} />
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
  const { data: itemData, errors: itemErrors } = await itemShow(session, id)
  const { data: categoryData, errors: categoryErrors } = await categoryIndex(session, query)

  return {
    props: { itemData, categoryData, itemErrors, categoryErrors },
  }
}

EditItemPage.requiresAuthRole = 'manager'
