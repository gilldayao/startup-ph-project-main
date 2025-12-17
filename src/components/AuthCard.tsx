import { PropsWithChildren } from 'react'

function AuthCard({ children }: PropsWithChildren) {
  return (
    <div className="flex size-full grow items-center justify-center bg-gray-100 font-Inter md:w-4/6">
      <div className="flex flex-col items-center justify-center pt-6 dark:bg-gray-900 sm:pt-0 md:min-h-screen">
        <div>
          <h1 className="text-5xl font-extrabold">Hello there!</h1>
        </div>

        <div className="w-80 md:w-96">{children}</div>
      </div>
    </div>
  )
}

export default AuthCard
