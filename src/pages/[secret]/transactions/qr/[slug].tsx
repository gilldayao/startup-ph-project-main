import * as React from 'react'

import Head from 'next/head'
import Link from 'next/link'
// eslint-disable-next-line import/no-extraneous-dependencies
import { useRouter } from 'next/router'
import QRCode from 'react-qr-code'

import AppLayout from '@/components/Layouts/AppLayout'
import { Button } from '@/components/ui/button'

type QrPageProps = {
  slug: string
}

export default function QrPage({ slug }: QrPageProps) {
  const router = useRouter()
  return (
    <AppLayout>
      <Head>
        <title> Marita Salon - QR Code </title>
      </Head>
      <div className="flex-column m-auto flex-nowrap gap-6 p-6 text-center">
        <h1 className="text-center text-3xl font-bold text-teal-600">
          {' '}
          Transaction successfully added!{' '}
        </h1>
        <p className="max-w-md text-center text-base font-medium text-gray-600">
          {' '}
          You can now show the QR code below to your client, allowing them to download a copy of
          their receipt.{' '}
        </p>
        <div className="mx-auto h-auto w-full max-w-xs py-4">
          <QRCode
            size={256}
            className="h-auto w-full max-w-full p-2"
            value={`${process.env.NEXT_PUBLIC_BASE_URL}/receipt/${slug}`}
            viewBox="0 0 512 512"
          />
        </div>
        <Link href={`/${router.query.secret}/transactions`}>
          <Button className="m-0 pt-1"> Go back to transactions </Button>
        </Link>
      </div>
    </AppLayout>
  )
}

export async function getServerSideProps({ query: { slug } }: { query: { slug: string } }) {
  return {
    props: {
      slug,
    },
  }
}

QrPage.requiresAuthRole = 'staff'
