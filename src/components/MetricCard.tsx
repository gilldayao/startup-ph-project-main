import React from 'react'

import { Card } from '@/components/ui/card'

interface MetricCardProps {
  title: string
  count: string
}

function MetricCard({ title, count }: MetricCardProps) {
  return (
    <Card className="flex w-full flex-col gap-2 p-4">
      <p className="text-sm font-medium text-neutral-600">{title}</p>
      <p className="text-xl font-bold">{count}</p>
    </Card>
  )
}

export default MetricCard
