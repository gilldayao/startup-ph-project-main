import * as React from 'react'

import { AreaChart, BarChart, DonutChart, Legend } from '@tremor/react'
import { NextApiRequest, NextApiResponse } from 'next'
import { NextParsedUrlQuery } from 'next/dist/server/request-meta'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { getServerSession } from 'next-auth'
import { useSession } from 'next-auth/react'

import AppLayout from '../../../components/Layouts/AppLayout'
import { authOptions } from '../../api/auth/[...nextauth]'

import { dashboardGraphIndex, dashboardIndex } from '@/api/dashboardService'
import { SelectViewOptionInput } from '@/components/Input/SelectViewOptionInput'
import MetricCard from '@/components/MetricCard'
import { Card } from '@/components/ui/card'
import {
  incomePeriod,
  incomeServicePeriod,
  incomeModeOfPaymentPeriod,
} from '@/constants/tableSelectOptions'
import { useErrorToast } from '@/hooks/useErrorToast'
import { AssignColorCategories } from '@/lib/assignColorCategories'
import { GetBarGraphCategories } from '@/lib/getBarGraphCategories'
import { GetDonutGraphCategories } from '@/lib/getDonutGraphCategories'
import { DashboardMetrics, DashboardMetricsManager } from '@/types/dashboard'
import { ErrorResponse } from '@/types/types'

type DashboardProps = {
  dashboardData: DashboardMetrics
  logErrors: ErrorResponse
  dashboardManagerData: DashboardMetricsManager
  dashboardManagerErrors: ErrorResponse
}

export default function Dashboard(props: DashboardProps) {
  const { dashboardData, logErrors, dashboardManagerData, dashboardManagerErrors } = props
  useErrorToast({ errors: logErrors })
  useErrorToast({ errors: dashboardManagerErrors })
  const router = useRouter()
  const { data: session } = useSession()
  const isManager = session?.user.user.role === 'manager'

  let barCategories: string[] = []
  let assignedBarColors: string[] = []
  let donutCategories: string[] = []
  let assignedDonutColors: string[] = []

  if (isManager && dashboardManagerData) {
    barCategories = GetBarGraphCategories({ data: dashboardManagerData.income_service })
    assignedBarColors = AssignColorCategories({ categories: barCategories })

    donutCategories = GetDonutGraphCategories({ data: dashboardManagerData.income_mop })
    assignedDonutColors = AssignColorCategories({ categories: donutCategories })
  }

  const pesoValueFormatter = (number: number) =>
    `₱ ${Intl.NumberFormat('ph').format(number).toString()}`

  return (
    <AppLayout>
      <Head>
        <title>Marita Salon - Dashboard</title>
      </Head>

      <div className="p-8 md:p-12">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        {/* Transaction Row */}
        <div className="my-6">
          <h1 className="text-lg font-medium text-neutral-600">Transactions</h1>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <MetricCard
              title="Today's Transactions"
              count={dashboardData?.daily_transactions || '0'}
            />
            <MetricCard
              title="Weekly Transaction"
              count={dashboardData?.weekly_transactions || '0'}
            />
            <MetricCard
              title="Monthly Transaction"
              count={dashboardData?.monthly_transactions || '0'}
            />
          </div>
        </div>

        {/* Salon Metrics */}
        <div className="my-6">
          <h1 className="text-lg font-medium text-neutral-600">Salon Metrics</h1>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <MetricCard
              title="Top Service of the Month"
              count={dashboardData?.top_service || 'Service'}
            />
            <MetricCard title="Total Clients" count={dashboardData?.total_clients || '0'} />
            <MetricCard title="Monthly Order Count " count={dashboardData?.monthly_orders || '0'} />
          </div>
        </div>

        {/* Income */}
        <h1 className="mt-10 text-2xl font-bold">Notifications</h1>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="mt-4 p-6 lg:mt-0">
            <h2 className="text-lg font-semibold">Upcoming Transactions</h2>
            <div className="text-xs text-neutral-600">
              Manage upcoming appointments and transactions
            </div>

            {dashboardData?.upcoming_transactions.length > 0 ? (
              dashboardData?.upcoming_transactions.map((upcoming_transaction, index) => (
                <li className="list-none" key={index}>
                  <div className="my-5 flex flex-nowrap gap-2">
                    <div className="flex w-full flex-col justify-between">
                      <h2 className="font-semibold">{upcoming_transaction.client_name}</h2>
                      <p className="text-sm font-normal text-gray-600">
                        {upcoming_transaction.services}
                      </p>
                    </div>
                    <div className="flex w-full flex-col items-end">
                      <p className="text-right">₱ {upcoming_transaction.total}</p>
                      <p className="text-sm font-normal text-gray-600">
                        {upcoming_transaction.date_time}
                      </p>
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <div className="flex size-full items-center justify-center text-center">
                No upcoming transactions are found
              </div>
            )}
          </Card>

          <Card className="mt-4 p-6 lg:mt-0">
            <h2 className="text-lg font-semibold">Late Payments</h2>
            <div className="text-xs text-neutral-600">
              Track and address overdue client payments
            </div>

            {dashboardData?.late_payments.length > 0 ? (
              dashboardData?.late_payments.map((late_payment, index) => (
                <li className="list-none" key={index}>
                  <div className="my-5 flex flex-nowrap gap-2">
                    <div className="flex w-full flex-col justify-between">
                      <h2 className="font-semibold">{late_payment.client_name}</h2>
                      <p className="text-sm font-normal text-gray-600">{late_payment.services}</p>
                    </div>
                    <div className="flex w-full flex-col items-end">
                      <p className="text-right">₱ {late_payment.total}</p>
                      <p className="text-sm font-normal text-gray-600">{late_payment.date_time}</p>
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <div className="flex size-full items-center justify-center text-center">
                No transactions with late payment are found
              </div>
            )}
          </Card>

          <Card className="mt-4 size-full min-h-[400px] p-6 lg:mt-0">
            <h2 className="text-lg font-semibold">Client Follow-Up</h2>
            <div className="text-xs text-neutral-600">Re-engage clients who haven't visited</div>

            {dashboardData?.client_followups.length > 0 ? (
              dashboardData.client_followups.map((client_followup, index) => (
                <li className="list-none" key={index}>
                  <div className="my-5 flex flex-nowrap gap-2">
                    <div className="flex w-full flex-col justify-between">
                      <h2 className="font-semibold">{client_followup.client_name}</h2>
                    </div>
                    <div className="flex w-full flex-col items-end">
                      <p className="text-right">{client_followup.date_time}</p>
                      <p className="text-sm font-normal text-gray-600">Last transaction</p>
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <div className="flex size-full items-center justify-center text-center">
                No clients that need following up are found
              </div>
            )}
          </Card>
        </div>
        {isManager && dashboardManagerData && (
          <>
            {/* Income */}
            <h1 className="mt-10 text-2xl font-bold">Income</h1>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <MetricCard
                title="Today's Income"
                count={`₱ ${dashboardData?.daily_income || '0'}`}
              />
              <MetricCard
                title="Weekly Income"
                count={`₱ ${dashboardData?.weekly_income || '0'}`}
              />
              <MetricCard
                title="Monthly Income"
                count={`₱ ${dashboardData?.monthly_income || '0'}`}
              />
            </div>

            <div className="mt-4 grid w-full grid-cols-1  lg:grid-cols-3 lg:gap-4">
              <Card className="p-6 md:col-span-2">
                <div className="mb-4 flex justify-between text-gray-900 dark:text-gray-100">
                  <h2 className="text-lg font-semibold text-gray-600"> Overview </h2>

                  {incomePeriod.map(option => (
                    <SelectViewOptionInput key={option.title} selectOptions={option} />
                  ))}
                </div>

                {/* Income graph */}
                <AreaChart
                  className="h-96"
                  data={dashboardManagerData.income}
                  index="interval"
                  categories={['Income']}
                  colors={['emerald']}
                  valueFormatter={pesoValueFormatter}
                  yAxisWidth={60}
                  onValueChange={v => console.log(v)}
                />
              </Card>

              {/* Recent transactions list */}
              <Card className="mt-4 p-6 lg:mt-0">
                <div className="flex-end flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-neutral-600">Recent Transactions</h2>
                  <Link
                    href={`/${router.query.secret}/transactions`}
                    className="text-sm text-neutral-400">
                    See More
                  </Link>
                </div>

                {dashboardManagerData.recent_transactions.map((transaction, index) => (
                  <li className="list-none" key={index}>
                    <div className="my-5 flex flex-nowrap gap-2">
                      <div className="flex w-full flex-col justify-between">
                        <h2 className="font-semibold">{transaction.client_name}</h2>
                        <p className="text-sm font-normal text-gray-600">{transaction.services}</p>
                      </div>
                      <div className="flex w-full flex-col items-end">
                        <p className="text-right">₱ {transaction.total}</p>
                        <p className="text-sm font-normal text-gray-600">{transaction.date_time}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </Card>
            </div>

            {/* Income per Service Category */}
            <h1 className="mt-10 text-2xl font-bold">Income per Service Category</h1>
            <div className="mt-4 grid w-full grid-cols-1 lg:grid-cols-3 lg:gap-4">
              <Card className="p-6 md:col-span-2">
                <div className="flex justify-between text-gray-900 dark:text-gray-100">
                  <h2 className="text-lg font-semibold text-gray-600"> Overview </h2>

                  {/* Service Income combobox */}
                  {incomeServicePeriod.map(option => (
                    <SelectViewOptionInput key={option.title} selectOptions={option} />
                  ))}
                </div>

                {/* Income graph */}
                <BarChart
                  className="h-96"
                  data={dashboardManagerData.income_service}
                  index="interval"
                  categories={barCategories}
                  colors={assignedBarColors}
                  valueFormatter={pesoValueFormatter}
                  yAxisWidth={60}
                />
              </Card>

              {/* Service Categories list */}
              <Card className="no-scrollbar mt-4 max-h-[474px] overflow-scroll p-6 lg:mt-0">
                <div className="flex-end flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-neutral-600">Service Categories</h2>
                  <Link
                    href={`/${router.query.secret}/service-category`}
                    className="text-sm text-neutral-400">
                    See More
                  </Link>
                </div>

                {dashboardManagerData.service_list.map((service, index) => (
                  <li className="list-none" key={index}>
                    <div className="my-4 flex flex-nowrap">
                      <div className="grow">
                        <h2 className="font-semibold">{service.name}</h2>
                        <p className="text-sm font-normal text-gray-600">
                          {service.transaction_count} transactions
                        </p>
                      </div>
                      <p className="font-normal">₱ {service.total}</p>
                    </div>
                  </li>
                ))}
              </Card>
            </div>

            {/* Income per Mode of Payment */}
            <h1 className="mt-10 text-2xl font-bold">Income per Mode of Payment</h1>
            <div className="mt-4 grid w-full grid-cols-1 gap-4 md:grid-cols-3">
              <Card className="p-6 md:col-span-2">
                <div className="flex justify-between text-gray-900 dark:text-gray-100">
                  <h2 className="text-lg font-semibold text-gray-600"> Overview </h2>

                  {/* Payment Income combobox */}
                  {incomeModeOfPaymentPeriod.map(option => (
                    <SelectViewOptionInput key={option.title} selectOptions={option} />
                  ))}
                </div>

                {/* Income graph */}
                <div className="flex h-full flex-col items-center justify-center gap-4 lg:flex-row">
                  <DonutChart
                    data={dashboardManagerData.income_mop}
                    category="income"
                    index="name"
                    colors={assignedDonutColors}
                    valueFormatter={pesoValueFormatter}
                    className="z-10 h-72 max-w-xl text-2xl"
                  />
                  <Legend
                    categories={donutCategories}
                    colors={assignedDonutColors}
                    className="max-w-xs"
                  />
                </div>
              </Card>

              {/* Mode of Payment list */}
              <Card className="p-6">
                <div className="flex-end flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-neutral-600">Mode of Payment</h2>
                  <Link
                    href={`/${router.query.secret}/mode-of-payment`}
                    className="text-sm text-neutral-400">
                    See More
                  </Link>
                </div>

                {dashboardManagerData.mop_list.map((mop, index) => (
                  <li className="list-none" key={index}>
                    <div className="my-4 flex flex-nowrap">
                      <div className="grow">
                        <h2 className="font-semibold">{mop.name}</h2>
                        <p className="text-sm font-normal text-gray-600">
                          {mop.transactions_count} transactions
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </Card>
            </div>
          </>
        )}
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
  const { data: dashboardData, errors: logErrors } = await dashboardIndex(session)
  if (session?.user.user.role !== 'manager') {
    return { props: { dashboardData, logErrors } }
  }

  const { data: dashboardManagerData, errors: dashboardManagerErrors } = await dashboardGraphIndex(
    session,
    query,
  )
  return { props: { dashboardData, logErrors, dashboardManagerData, dashboardManagerErrors } }
}

Dashboard.requiresAuthRole = 'staff'
