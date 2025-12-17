import { useEffect, useState } from 'react'

import { Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react'
import { NextApiRequest, NextApiResponse } from 'next'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { getServerSession } from 'next-auth'

import { authOptions } from './api/auth/[...nextauth]'
import Salon from '../../public/images/Salon.jpg'
import HeroImage from '../../public/images/SampleImage1.jpg'
import GuestLayout from '../components/Layouts/GuestLayout'

import { serviceListIndex } from '@/api/serviceListService'
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid'
import { useErrorToast } from '@/hooks/useErrorToast'
import { ServiceList, ServiceListItem } from '@/types/serviceList'
import { ErrorResponse } from '@/types/types'

type LandingPageProps = {
  serviceListData: ServiceList[]
  serviceListErrors: ErrorResponse
}

export default function LandingPage(props: LandingPageProps) {
  const { serviceListData, serviceListErrors } = props
  useErrorToast({ errors: serviceListErrors })

  const [selectedCategory, setSelectedCategory] = useState<string>('Hair Styling')
  const [filteredItems, setFilteredItems] = useState<ServiceListItem[]>([])

  useEffect(() => {
    if (selectedCategory) {
      const categoryItems = serviceListData.filter(item => item.category === selectedCategory)
      setFilteredItems(categoryItems.flatMap(item => item.services))
    } else {
      setFilteredItems([])
    }
  }, [selectedCategory, serviceListData])

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category)
  }

  return (
    <GuestLayout>
      <Head>
        <title>Marita Salon</title>
      </Head>
      {/* Hero Section */}
      <div className="relative h-[calc(100vh-80px)] w-full">
        <div className="absolute left-0 top-0 z-10 size-full">
          <div className="flex size-full flex-col items-center justify-center px-12 text-white drop-shadow-md">
            <h1 className="text-center font-Serif text-5xl">Your partner in beauty and style</h1>
            <p className="mt-6 text-center text-base leading-tight">
              Experience personalized glamour at Marita Salon, where skill meets
              <br />
              sophistication in a journey of timeless beauty.
            </p>
          </div>
        </div>
        <Image
          className="size-full object-cover"
          src={HeroImage}
          alt="Hero Image"
          placeholder="blur"
        />
        <div className="absolute left-0 top-0 size-full bg-gradient-to-b from-transparent to-nightblue opacity-50" />
      </div>

      {/* About Us */}
      <div className="flex w-full flex-col items-center gap-10 px-12 py-16 md:px-28 md:py-20">
        <div className="flex flex-col items-center gap-2">
          <p className="font-Serif text-4xl">About Us</p>
          <div className="h-1 w-3/4 bg-nightblue" />
        </div>
        <div className="flex w-full flex-col items-center gap-10 md:flex-row">
          <div className="h-64 w-full md:w-[480px]">
            <Image className="size-full rounded-lg object-cover" src={Salon} alt="Marita Salon" />
          </div>
          <p className="w-full px-8 md:w-3/4 md:px-0">
            Established in 2003, Marita Salon has been a beacon of beauty and elegance, continuously
            evolving to meet the ever-changing needs of our discerning clientele. Our experienced
            team is dedicated to providing personalized services that reflect the latest trends and
            timeless classics, inviting you to experience the Marita difference – a blend of skill,
            creativity, and warm hospitality.
            <br />
            <br />
            Our journey began with a commitment to excellence and a passion for bringing out the
            best in every individual. As a trusted destination for precision haircuts, innovative
            hairstyles, impeccable makeup, and indulgent manicures, we celebrate years of expertise.
            At Marita Salon, we remain dedicated to creating a sanctuary where beauty and relaxation
            converge, reflecting the values that have defined us since 2003.
          </p>
        </div>
      </div>

      {/* Our Services */}
      <div className="flex w-full flex-col items-center gap-10 bg-nightblue px-12 py-16 text-white md:px-28 md:py-20">
        <div className="flex flex-col items-center gap-2">
          <p className="font-Serif text-4xl">Services</p>
          <div className="h-1 w-3/4 bg-white" />
        </div>
        {serviceListData && (
          <>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {serviceListData.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  className={`rounded-lg bg-white px-8 py-2 font-semibold text-nightblue hover:text-teal-700 ${
                    item.category === selectedCategory ? 'text-teal-700' : ''
                  }`}
                  onClick={() => handleCategoryClick(item.category)}>
                  {item.category}
                </button>
              ))}
            </div>
            <BentoGrid className="mx-auto">
              {filteredItems.map((item, i) => (
                <BentoGridItem
                  key={i}
                  title={item.title}
                  description={item.description}
                  header={
                    <div className="relative h-56 max-h-56">
                      <Image
                        className="size-full rounded-t-lg object-cover"
                        width={0}
                        height={0}
                        sizes="100vw"
                        src={item.image || ''}
                        alt={item.title}
                      />
                    </div>
                  }
                />
              ))}
            </BentoGrid>
          </>
        )}
      </div>

      {/* Contact Us */}
      <div className="flex w-full flex-col items-center gap-10 px-12 py-16 md:px-28 md:py-20">
        <div className="flex flex-col items-center gap-2">
          <p className="font-Serif text-4xl">Contact Us</p>
          <div className="h-1 w-3/4 bg-nightblue" />
        </div>

        <div className="flex w-full max-w-6xl flex-col items-center justify-center gap-8 lg:flex-row lg:gap-16">
          <div className="flex h-52 w-full flex-col items-center justify-center gap-3 rounded-lg bg-neutral-50 p-10">
            <Phone color="#010048" size={24} />
            <p className="text-lg font-bold text-nightblue">Get in touch</p>
            <p className="text-center text-sm font-medium text-[#929292]">(+63) 917 834 9960</p>
          </div>
          <Link
            target="_blank"
            href="https://maps.app.goo.gl/d664X3z5R4dfzHJw7"
            className="flex h-52 w-full items-center justify-center rounded-lg bg-neutral-50 hover:cursor-pointer">
            <div className="flex flex-col items-center justify-center gap-3 p-10">
              <MapPin color="#010048" size={24} />
              <p className="text-lg font-bold text-nightblue">Find us here</p>
              <p className="text-center text-sm font-medium text-[#929292]">
                Antonia Mansion, 700 Banawe St, Quezon City, 1105 Metro Manila
              </p>
            </div>
          </Link>
        </div>

        <div className="flex h-52 w-full max-w-6xl flex-col items-center justify-center gap-3 rounded-lg bg-neutral-50 p-10">
          <p className="text-lg font-bold text-nightblue">Follow us</p>
          <div className="flex items-center gap-5">
            <Link
              target="_blank"
              href="https://www.facebook.com/MaritaSalon"
              className="flex size-12 items-center justify-center rounded-full bg-nightblue hover:cursor-pointer hover:opacity-80">
              <Facebook color="#fff" size={24} />
            </Link>
            <Link
              target="_blank"
              href="https://twitter.com/MaritaSalonPH"
              className="flex size-12 items-center justify-center rounded-full bg-nightblue hover:cursor-pointer hover:opacity-80">
              <Twitter color="#fff" size={24} />
            </Link>
            <Link
              target="_blank"
              href="https://www.instagram.com/maritasalonph/"
              className="flex size-12 items-center justify-center rounded-full bg-nightblue hover:cursor-pointer hover:opacity-80">
              <Instagram color="#fff" size={24} />
            </Link>
            <Link
              target="_blank"
              href="https://www.tiktok.com/@maritasalonph"
              className="flex size-12 items-center justify-center rounded-full bg-nightblue hover:cursor-pointer hover:opacity-80">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 20 20"
                fill="none">
                <path
                  d="M13.8333 4.85C13.2637 4.19969 12.9498 3.36453 12.95 2.5H10.375V12.8333C10.3551 13.3925 10.1191 13.9222 9.71647 14.3108C9.31388 14.6994 8.77621 14.9166 8.21667 14.9167C7.03333 14.9167 6.05 13.95 6.05 12.75C6.05 11.3167 7.43333 10.2417 8.85833 10.6833V8.05C5.98333 7.66667 3.46667 9.9 3.46667 12.75C3.46667 15.525 5.76667 17.5 8.20833 17.5C10.825 17.5 12.95 15.375 12.95 12.75V7.50833C13.9942 8.25821 15.2478 8.66054 16.5333 8.65833V6.08333C16.5333 6.08333 14.9667 6.15833 13.8333 4.85Z"
                  fill="white"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </GuestLayout>
  )
}

export async function getServerSideProps({
  req,
  res,
}: {
  req: NextApiRequest
  res: NextApiResponse
}) {
  const session = await getServerSession(req, res, authOptions)
  const { data: serviceListData, errors: serviceListErrors } = await serviceListIndex(session)

  return { props: { serviceListData, serviceListErrors } }
}
