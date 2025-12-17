import axios from 'axios'
import NextAuth, { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

const baseURL = process.env.NEXT_PUBLIC_BACKEND_URL

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Email and Password',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'Your Email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const res = await fetch(`${baseURL}/sanctum/csrf-cookie`, {
          method: 'GET',
        })

        const setCookieHeader = res.headers.get('set-cookie')
        // console.log('setCookieHeader', setCookieHeader)
        // you'll find your_site_session key in this console log

        const cookies = setCookieHeader?.split(', ')
        // console.log(cookies)
        let sessionKey: string | null = null
        let xsrfToken: string | null = null

        cookies?.forEach(cookie => {
          if (cookie.startsWith('laravel_session=')) {
            ;[, sessionKey] = cookie.split('=')
          } else if (cookie.startsWith('XSRF-TOKEN=')) {
            ;[, xsrfToken] = cookie.split('=')
          }
        })

        const data = {
          email: credentials?.email,
          password: credentials?.password,
        }
        const headerss = new Headers({
          Cookie: `laravel_session=${sessionKey}`,
          'Content-Type': 'application/json',
        })

        if (xsrfToken) {
          headerss.append('X-XSRF-TOKEN', xsrfToken)
        }

        try {
          const resp = await axios.post(`${baseURL}/api/login`, JSON.stringify(data), {
            headers: {
              Cookie: `laravel_session=${sessionKey}`,
              'Content-Type': 'application/json',
              'X-XSRF-TOKEN': xsrfToken || '',
            },
          })
          const response = resp.data
          return response
        } catch (error) {
          console.error('error', error)
        }
        return null
      },
    }),
  ],
  callbacks: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    async jwt({ token, account, user, trigger, session }) {
      if (user) {
        // console.log('user', user)
        // eslint-disable-next-line no-param-reassign
        token.user = user
        // eslint-disable-next-line no-param-reassign
        token.accessToken = user.access_token
      }

      if (trigger === 'update') {
        // eslint-disable-next-line no-param-reassign
        ;(token.user as any).user = session
      }

      // console.log('token', token)
      return token
    },
    async session({ session, token }) {
      // eslint-disable-next-line no-param-reassign
      session.accessToken = token.access_token as string
      // eslint-disable-next-line no-param-reassign
      session.user = token.user
      return session
    },
  },
  pages: {
    signIn: `/${process.env.NEXT_PUBLIC_STAFF_URL}/login`,
  },
}

export default NextAuth(authOptions)
