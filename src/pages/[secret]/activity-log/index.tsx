'use client'

import React, { useState } from 'react'

import { format } from 'date-fns'
import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import { getServerSession } from 'next-auth'

import { authOptions } from '../../api/auth/[...nextauth]'

import { activityLogIndex } from '@/api/activityLogService'
import PaginationWithInput from '@/components/ActivityLog/PaginationWithInput'
import ActivityLogCard from '@/components/ActivityLogCard'
import SearchInput from '@/components/Input/SearchInput'
import { SelectViewOptionInput } from '@/components/Input/SelectViewOptionInput'
import AppLayout from '@/components/Layouts/AppLayout'
import { DataTableDateRange } from '@/components/tables/DataTableDateRange'
import { activityLogSelectOptionsAction } from '@/constants/tableSelectOptions'
import { useErrorToast } from '@/hooks/useErrorToast'
import { parseProperties } from '@/lib/activityLogUtils'
import { ActivityLog } from '@/types/activityLog'
import { ErrorResponse } from '@/types/types'

type ActivityLogPageProps = {
  logData: ActivityLog[]
  logErrors: ErrorResponse
}

export default function ActivityLogPage(props: ActivityLogPageProps) {
  let previousDate: string | null = null
  const { logData, logErrors } = props
  useErrorToast({ errors: logErrors })

  const rowsPerPage = 10
  const [startIndex, setStartIndex] = useState(0)
  const [endIndex, setEndIndex] = useState(rowsPerPage)

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Activity Log</title>
      </Head>
      <div className="flex flex-col p-8 font-Inter md:p-12">
        <h1 className="mb-8 text-3xl font-bold">Activity Log</h1>

        {/* Search */}
        <div className="mb-4 flex w-full max-w-sm items-center space-x-2">
          <SearchInput />
        </div>

        {/* Filters */}
        <div className="mb-8 flex items-center gap-2">
          {/* Action */}
          {activityLogSelectOptionsAction && (
            <>
              {activityLogSelectOptionsAction.map(option => (
                <SelectViewOptionInput key={option.title} selectOptions={option} />
              ))}
            </>
          )}

          {/* Calendar */}
          <DataTableDateRange />
        </div>

        {/* Day */}
        <div className="flex flex-col gap-4">
          {/* Activities */}
          {logData.length > 0 ? (
            <div className="flex flex-col gap-4">
              {logData.slice(startIndex, endIndex).map(log => {
                const currentDate = format(new Date(log.created_at), 'MMMM d, y')
                const displayDateHeader = currentDate !== previousDate
                const transactionDescription = parseProperties(log.properties)
                previousDate = currentDate
                return (
                  <div key={log.id}>
                    {displayDateHeader && <h1 className="font-semibold">{currentDate}</h1>}
                    <ActivityLogCard
                      timestamp={format(new Date(log.created_at), 'h:mm a')}
                      avatarSrc={log.image}
                      avatarAlt="Profile Picture"
                      name={log.causer_id ? `${log.first_name} ${log.last_name}` : 'Unknown User'}
                      role={log.causer_role ? log.causer_role : 'Unknown Role'}
                      transactionTitle={`${log.description} #${log.subject_id}`}
                      transactionDescription={transactionDescription}
                    />
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="flex h-40 items-center justify-center">
              <p className="text-lg text-gray-500">No logs found</p>
            </div>
          )}

          <PaginationWithInput
            startIndex={startIndex}
            endIndex={endIndex}
            setStartIndex={setStartIndex}
            setEndIndex={setEndIndex}
            rowsPerPage={rowsPerPage}
            logDataLength={logData.length}
          />
        </div>
      </div>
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
  const { data: logData, errors: logErrors } = await activityLogIndex(session, query)

  return { props: { logData, logErrors } }
}

ActivityLogPage.requiresAuthRole = 'manager'
