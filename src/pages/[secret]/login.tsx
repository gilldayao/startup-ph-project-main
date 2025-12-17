import { useEffect } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { GetServerSideProps } from 'next'
import Head from 'next/head'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { signIn, useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'

import LoginImage from '../../../public/images/SampleImage3.jpg'
import heartSvg from '../../../public/svg/heart.svg'
import AuthCard from '../../components/AuthCard'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { Toaster } from '@/components/ui/toaster'
import { toast } from '@/components/ui/use-toast'
import { checkSlugAgainstEnv } from '@/lib/checkSlugAgainstEnv'
import { AuthForm, AuthFormSchema } from '@/types/auth'

function Login() {
  const router = useRouter()
  const { status } = useSession()
  useEffect(() => {
    if (status === 'authenticated') {
      router.push(`/${process.env.NEXT_PUBLIC_STAFF_URL}/dashboard`)
    }
  }, [status])

  const form = useForm<AuthForm>({
    resolver: zodResolver(AuthFormSchema),
    defaultValues: {},
  })

  async function onSubmit(values: AuthForm) {
    await signIn('credentials', {
      email: values.email,
      password: values.password,
      callbackUrl: `/${process.env.NEXT_PUBLIC_STAFF_URL}/dashboard`,
    })
    await signIn('credentials', {
      email: values.email,
      password: values.password,
      callbackUrl: `/${process.env.NEXT_PUBLIC_STAFF_URL}/dashboard`,
    })
  }

  useEffect(() => {
    if (router.query.error === 'CredentialsSignin') {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'You have entered an incorrect email or password.',
      })
      router.replace(router.pathname)
    }
  }, [router.query.error])

  if (status === 'unauthenticated')
    return (
      <>
        <Head>
          <title>Marita Salon - Login</title>
        </Head>
        <div className="flex min-h-screen flex-col font-Inter md:flex-row">
          <div
            className="relative z-10 block h-80 max-h-screen w-full overflow-hidden bg-cover bg-[70%] bg-no-repeat p-9 before:absolute before:inset-0 before:z-[-5] before:block before:bg-gradient-to-t before:from-zinc-800 before:to-emerald-200 before:opacity-75 before:content-[''] md:h-screen md:w-2/5"
            style={{ backgroundImage: `url(${LoginImage.src})` }}>
            <div className="flex size-full flex-col justify-between">
              <div className="flex h-8 flex-row items-center">
                <div className="bg-fit mr-4">
                  <Image src={heartSvg} alt="heart" />
                </div>
                <h1 className="text-xl font-bold text-white">MARITA SALON</h1>
              </div>
              <div className="flex flex-wrap md:mb-16">
                <h1 className="text-4xl font-extrabold text-white md:text-5xl">
                  YOUR PARTNER IN <span className="text-teal-200">BEAUTY</span> AND
                  <span className="text-teal-200"> STYLE</span>
                </h1>
              </div>
            </div>
          </div>
          <AuthCard>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="mt-10 w-full">
                {/* Email Address */}
                <div>
                  <FormField
                    control={form.control}
                    name="email"
                    defaultValue=""
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Password */}
                <div className="mt-4">
                  <FormField
                    control={form.control}
                    name="password"
                    defaultValue=""
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <PasswordInput placeholder="Enter your password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="mt-10 flex items-center justify-center">
                  <Button
                    type="submit"
                    className="w-full"
                    isLoading={form.formState.isSubmitting || form.formState.isSubmitSuccessful}>
                    Login
                  </Button>
                </div>
              </form>
            </Form>
          </AuthCard>
          <Toaster />
        </div>
      </>
    )
}

export const getServerSideProps: GetServerSideProps = async context => {
  return checkSlugAgainstEnv(context.params?.secret as string)
}

export default Login
