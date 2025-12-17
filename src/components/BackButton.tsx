import { ChevronLeft } from 'lucide-react'
import { useRouter } from 'next/router'
import { twMerge } from 'tailwind-merge'

import { Button } from '@/components/ui/button'

type BackButtonProps = {
  className?: string
}

export default function BackButton(props: BackButtonProps) {
  const { className } = props
  const router = useRouter()

  return (
    <Button
      className={twMerge('flex max-w-fit items-center gap-2', className)}
      onClick={() => router.back()}>
      <ChevronLeft /> Back
    </Button>
  )
}
