import './globals.css'
import { Inter } from 'next/font/google'
import Header from '@/components/header'
import ActiveSectionContextProvider from '@/context/active-section-context'
import Footer from '@/components/footer'
import ThemeSwitch from '@/components/theme-switch'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'INAR  |  PortFolio',
  description: 'INAR is a full-stack developer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className='!scroll-smooth'>
      <body className={`${inter.className} bg-[#ebe5db]
bg-[linear-gradient(to_right,rgba(0,0,0,0.01)_1px,transparent_1px),
linear-gradient(to_bottom,rgba(0,0,0,0.01)_1px,transparent_1px)]
bg-[size:6rem_4rem] text-gray-950 overflow-x-hidden dark:bg-[#0d0b09]`}>

<div className="absolute top-[-6rem] right-[11rem] -z-10 h-[25.25rem] w-[39.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] dark:bg-[rgba(148,98,99,0.25)]"></div>

<div className="fixed top-[-1rem] left-[-35rem] -z-10 h-[28.25rem] w-[50rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[rgba(103,99,148,0.22)]"></div>





        <ActiveSectionContextProvider>
        <Header />
        {children}
        <Footer />

        </ActiveSectionContextProvider>
        <ThemeSwitch />
        </body>
    </html>
  )
}
