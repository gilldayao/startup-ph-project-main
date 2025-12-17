import React from 'react'

import { Menu } from 'lucide-react'

interface MenuBarMobileProps {
  setter: React.Dispatch<React.SetStateAction<boolean>>
}

export default function MenuBarMobile({ setter }: MenuBarMobileProps) {
  return (
    <nav className="fixed inset-x-0 top-0 z-20 flex h-16 items-center px-6 tablet:hidden">
      <button
        type="button"
        onClick={() => {
          setter(oldVal => !oldVal)
        }}>
        <Menu color="#222222" size={24} />
      </button>
    </nav>
  )
}
