import { useState } from 'react'

import Link from 'next/link'
import { useRouter } from 'next/router'
import { twMerge } from 'tailwind-merge'

import { NavLinkType } from '@/constants/navLinks'

type NavLinkProps = NavLinkType & {
  logoutOnClick?: () => void
}

export default function NavLink(props: NavLinkProps) {
  const { href, label, icon: Icon, logoutOnClick } = props
  const [isHovered, setIsHovered] = useState(false)
  const router = useRouter()

  const currentPath = router.pathname.replace('[secret]', router.query.secret?.toString() || '')
  const isActive = currentPath.startsWith(href)

  const handleMouseEnter = () => {
    setIsHovered(true)
  }
  const handleMouseLeave = () => {
    setIsHovered(false)
  }

  const baseLinkClasses =
    'flex items-center gap-4 rounded-sm px-3 py-2 duration-75 hover:bg-neutral-50'
  const hoveredBaseLinkClass = isHovered || isActive ? 'bg-neutral-50' : ''
  const iconColor = isHovered || isActive ? '#222' : '#F7F7F7'
  const baseTextClasses = 'text-sm font-medium duration-75'
  const textColor = isHovered || isActive ? 'text-neutral-900' : ''

  return (
    <Link
      href={href}
      className={twMerge(baseLinkClasses, hoveredBaseLinkClass)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={logoutOnClick}>
      <Icon color={iconColor} size={16} />
      <p className={twMerge(baseTextClasses, textColor)}>{label}</p>
    </Link>
  )
}
