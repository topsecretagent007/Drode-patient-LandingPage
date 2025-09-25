'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import LogoImg from '@/../app/assests/icons/logo.svg'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const MenuBarList = [
    { name: 'Why DRODE?', href: '#why-drode' },
    { name: "Vesting", href: '#vesting' },
    { name: "FAQs", href: '#faqs' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-5 font-sf ${isScrolled
        ? 'bg-transparent'
        : 'bg-transparent'
        }`}
    >
      <div className="flex flex-row justify-between items-center bg-white mx-auto mt-[23px] px-6 py-3.5 rounded-full w-full max-w-[1280px] h-[63px]">
        <Link href="/" className="flex flex-row justify-between items-center">
          <Image src={LogoImg} alt="Drode" width={82} height={20} className='flex flex-col w-[82px] h-[20px] cursor-pointer' />
        </Link>
        <div className="hidden md:flex flex-row justify-center items-center gap-[29px]">
          {MenuBarList.map((item, index) => (
            <a href={item.href} key={index} className="font-medium text-gray-700 hover:text-primary-600 text-sm duration-300 cursor-pointer">
              {item.name}
            </a>
          ))}
        </div>
        <div className="flex flex-col justify-center items-center bg-gradient-to-br from-[#007AFF] to-[#0055D9] rounded-full w-[122px] h-9 font-semibold text-white text-base cursor-pointer">
          Launch App
        </div>
      </div>
    </header>
  )
}
