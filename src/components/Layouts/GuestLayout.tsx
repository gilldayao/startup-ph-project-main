import { PropsWithChildren } from 'react'

import Image from 'next/image'

import Logo from '../../../public/images/LogoCircle.png'

function GuestLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-screen flex-col bg-white font-Lato text-neutral-900">
      <nav className="flex h-20 w-full items-center justify-center bg-nightblue px-12 py-10 text-white md:px-28">
        <div className="flex gap-4">
          <Image src={Logo} alt="Marita Salon" width={40} height={40} />
          <h1 className="font-Serif text-3xl">Marita Salon</h1>
        </div>
      </nav>
      <main className="grow">{children}</main>
      <footer className="flex h-16 w-full items-center justify-between bg-neutral-100 px-12 text-neutral-400 md:px-28">
        <p className="text-xs">(c) Marita Salon 2024</p>
        <p className="text-xs">Developed by Startup PH</p>
      </footer>
    </div>
  )
}

export default GuestLayout
