import '../../public/css/globals.css'
import '@fontsource/dm-serif-display'
import '@fontsource/lato'
import '@fontsource/inter'
import '@fontsource/inter/100.css'
import '@fontsource/inter/200.css'
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import '@fontsource/inter/900.css'
import 'react-day-picker/dist/style.css'

import React from 'react'

import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { NextComponentType } from 'next'
import type { AppProps } from 'next/app'
import { SessionProvider } from 'next-auth/react'
import { DefaultSeo } from 'next-seo'
import NextTopLoader from 'nextjs-toploader'

import SEO from '../../next-seo.config'

import { AuthGuard } from '@/components/AuthGuard'
import { CustomAuthComponent } from '@/types/types'

type ComponentAuthProps = AppProps & {
  Component: NextComponentType & CustomAuthComponent
}

function App({ Component, pageProps: { session, ...pageProps } }: ComponentAuthProps) {
  // suppress useLayoutEffect warnings when running outside a browser
  if (!process.browser) React.useLayoutEffect = React.useEffect

  return (
    <SessionProvider session={session} refetchInterval={5 * 60} refetchOnWindowFocus>
      <NextTopLoader color="#079A82" />
      <DefaultSeo {...SEO} />
      <SpeedInsights />
      <Analytics />
      {Component.requiresAuthRole ? (
        <AuthGuard role={Component.requiresAuthRole}>
          <Component {...pageProps} />
        </AuthGuard>
      ) : (
        <Component {...pageProps} />
      )}
    </SessionProvider>
  )
}
export default App
