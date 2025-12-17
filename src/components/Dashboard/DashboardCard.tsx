import React from 'react'

type DashboardCardProps = {
  title: string
  data: string
}
export default function DashboardCard(props: DashboardCardProps) {
  const { title, data } = props
  return (
    <div className="max-w-7x1 mx-auto grow overflow-hidden bg-white shadow-sm dark:bg-gray-800 sm:rounded-lg">
      <div className="p-6 text-gray-900 dark:text-gray-100">
        <h2 className="text-left text-sm font-medium"> {title} </h2>
        <h2 className="text-left text-xl font-bold"> {data} </h2>
      </div>
    </div>
  )
}
