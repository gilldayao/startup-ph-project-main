import React, { useState, PropsWithChildren } from 'react'

import MenuBarMobile from './MenuBarMobile'
import Sidebar from './Sidebar'
import { Toaster } from '../ui/toaster'

export default function AppLayout({ children }: PropsWithChildren) {
  const [showSidebar, setShowSidebar] = useState(false)
  return (
    <div className="min-h-screen bg-neutral-50 font-Inter text-neutral-900">
      <div className="flex">
        <MenuBarMobile setter={setShowSidebar} />
        <div className="fixed z-50 block">
          <Sidebar show={showSidebar} setter={setShowSidebar} />
        </div>
        <div className="flex min-h-screen w-screen grow flex-col pt-14 tablet:w-full tablet:pl-[250px] tablet:pt-0">
          {children}
        </div>
      </div>
      <Toaster />
    </div>
  )
}
