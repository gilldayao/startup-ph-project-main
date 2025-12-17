import {
  Briefcase,
  CreditCard,
  Home,
  LogOut,
  LucideIcon,
  Newspaper,
  Package,
  SlidersHorizontal,
  TimerReset,
  User,
  Users,
} from 'lucide-react'

export type NavLinkType = {
  href: string
  label: string
  icon: LucideIcon
  category: 'general' | 'admin' | 'settings'
}

const navLinkData: NavLinkType[] = [
  {
    href: `/${process.env.NEXT_PUBLIC_STAFF_URL}/dashboard`,
    label: 'Dashboard',
    icon: Home,
    category: 'general',
  },
  {
    href: `/${process.env.NEXT_PUBLIC_STAFF_URL}/transactions`,
    label: 'Transactions',
    icon: Newspaper,
    category: 'general',
  },
  {
    href: `/${process.env.NEXT_PUBLIC_STAFF_URL}/clients`,
    label: 'Clients',
    icon: Users,
    category: 'general',
  },
  {
    href: `/${process.env.NEXT_PUBLIC_STAFF_URL}/services`,
    label: 'Services',
    icon: Package,
    category: 'general',
  },
  {
    href: `/${process.env.NEXT_PUBLIC_STAFF_URL}/employees`,
    label: 'Employees',
    icon: Briefcase,
    category: 'admin',
  },
  {
    href: `/${process.env.NEXT_PUBLIC_STAFF_URL}/service-category`,
    label: 'Service Categories',
    icon: SlidersHorizontal,
    category: 'admin',
  },
  {
    href: `/${process.env.NEXT_PUBLIC_STAFF_URL}/mode-of-payment`,
    label: 'Mode of Payment',
    icon: CreditCard,
    category: 'admin',
  },
  {
    href: `/${process.env.NEXT_PUBLIC_STAFF_URL}/activity-log`,
    label: 'Activity Log',
    icon: TimerReset,
    category: 'admin',
  },
  {
    href: `/${process.env.NEXT_PUBLIC_STAFF_URL}/profile`,
    label: 'My Profile',
    icon: User,
    category: 'settings',
  },
  {
    href: `/${process.env.NEXT_PUBLIC_STAFF_URL}/login`,
    label: 'Logout',
    icon: LogOut,
    category: 'settings',
  },
]

export default navLinkData
