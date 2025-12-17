import { Plus, FileSymlink, Archive } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'

import BackButton from '../BackButton'

import { DataTable } from '@/components/tables/DataTable'
import { Button, buttonVariants } from '@/components/ui/button'
import { DataTableProps } from '@/types/types'

type TableSectionProps<TData, TValue> = {
  title: string
  addButtonText?: string
  addButtonAction?: () => void
  hideExport?: boolean
  exportData?: () => void
  hideButtonForStaff?: boolean
  dataTableProps: DataTableProps<TData, TValue>
}

export default function TableSection<TData, TValue>(props: TableSectionProps<TData, TValue>) {
  const { title, addButtonText, addButtonAction, dataTableProps, hideButtonForStaff, exportData } =
    props
  const { data: session } = useSession()
  const isManager = session?.user.user.role === 'manager'
  const router = useRouter()
  const currentPath = router.pathname.replace('[secret]', process.env.NEXT_PUBLIC_STAFF_URL || '')

  const handleExportData = () => {
    if (exportData) {
      exportData()
    }
  }

  return (
    <div className="flex flex-col gap-6 p-8 font-Inter md:p-12">
      {currentPath.includes('archive') && <BackButton />}
      <div className="flex flex-col">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <h1 className="mb-3 text-3xl font-bold">{title}</h1>
          <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
            {!currentPath.includes('archive') && (
              <>
                {(!hideButtonForStaff || isManager) && (
                  <>
                    {addButtonText && !addButtonAction && (
                      <Link href={`${currentPath}/add`} className={buttonVariants({})}>
                        <Plus className="mr-2 size-4" /> {addButtonText}
                      </Link>
                    )}
                    {addButtonText && addButtonAction && (
                      <Button onClick={addButtonAction}>
                        <Plus className="mr-2 size-4" /> {addButtonText}
                      </Button>
                    )}
                    {!props.hideExport && isManager && (
                      <Button variant="outline" onClick={handleExportData}>
                        <FileSymlink className="mr-2 size-4" />
                        Export Data
                      </Button>
                    )}
                  </>
                )}
                <Link
                  href={`${currentPath}/archive`}
                  className={buttonVariants({ variant: 'outline' })}>
                  <Archive className="size-4" />
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="w-full">
          <DataTable {...dataTableProps} />
        </div>
      </div>
    </div>
  )
}
