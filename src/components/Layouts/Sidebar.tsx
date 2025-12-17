import Image from 'next/image'
import { signOut, useSession } from 'next-auth/react'

import BlankUser from '../../../public/images/BlankUser.png'
import NavLink from '../NavLink'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'

import navLinkData from '@/constants/navLinks'

interface ModalProps {
  setter: React.Dispatch<React.SetStateAction<boolean>>
}

function ModalOverlay({ setter }: ModalProps) {
  const handleClick = () => {
    setter(oldVal => !oldVal)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      className="fixed inset-0 z-30 flex bg-black/50 md:hidden"
      onClick={handleClick}
      onKeyDown={() => {}}
    />
  )
}

interface SidebarProps {
  show: boolean
  setter: React.Dispatch<React.SetStateAction<boolean>>
}

export default function Sidebar({ show, setter }: SidebarProps) {
  const { data: session } = useSession()
  const user = session?.user.user
  const isManager = user?.role === 'manager'

  const navData = navLinkData
  const className =
    'bg-neutral-900 text-neutral-50 w-[250px] h-screen transition-[margin-left] flex flex-col justify-between px-6 py-12 ease-in-out duration-500 fixed md:static top-0 bottom-0 left-0 z-40'
  // Append class based on state of sidebar visiblity
  const appendClass = show ? ' ml-0' : ' ml-[-250px] tablet:ml-0'

  const handleLogout = () => {
    signOut({ callbackUrl: `/${process.env.NEXT_PUBLIC_STAFF_URL}/login` })
    signOut({ callbackUrl: `/${process.env.NEXT_PUBLIC_STAFF_URL}/login` })
  }
  return (
    <>
      <div className={`${className}${appendClass}`}>
        <div>
          <Avatar className="size-12 lg:size-24">
            <AvatarImage asChild src={user?.image} alt="Profile Picture">
              <Image src={user?.image || BlankUser.src} fill alt="Profile Picture" />
            </AvatarImage>
            <AvatarFallback>Marita Salon</AvatarFallback>
          </Avatar>

          <h1 className="mt-6 text-3xl font-bold">
            {user?.first_name} {user?.last_name}
          </h1>
          <h1 className="mt-1 text-sm capitalize text-neutral-200">{user?.role}</h1>

          <div className="mt-6 flex flex-col gap-0.5">
            {navData
              .filter(link => link.category === 'general')
              .map(link => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  icon={link.icon}
                  category={link.category}
                />
              ))}
          </div>

          {isManager && (
            <div className="mt-6 flex flex-col gap-0.5">
              <h1 className="text-sm font-bold uppercase text-neutral-500">Admin</h1>
              {navData
                .filter(link => link.category === 'admin')
                .map(link => (
                  <NavLink
                    key={link.href}
                    href={link.href}
                    label={link.label}
                    icon={link.icon}
                    category={link.category}
                  />
                ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex flex-col gap-0.5">
            <h1 className="text-sm font-bold uppercase text-neutral-500">Settings</h1>
            {navData
              .filter(link => link.category === 'settings')
              .map(link => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  icon={link.icon}
                  category={link.category}
                  logoutOnClick={link.label === 'Logout' ? () => handleLogout() : undefined}
                />
              ))}
          </div>
        </div>
      </div>
      {show && <ModalOverlay setter={setter} />}
    </>
  )
}
