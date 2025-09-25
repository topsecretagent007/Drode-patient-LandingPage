'use client'

import Image from 'next/image'
import FooterRight from '@/../app/assests/images/footer-right.png'
import FooterLeft from '@/../app/assests/images/footer-left.png'
import MobileFooterBg from '@/../app/assests/images/mobile-footer-bg.png'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative flex flex-col justify-center items-center py-[98px] md:py-[72px] w-full h-full font-sf footer-image">
      {/* Scroll to Top Button */}
      {/* <button
        onClick={scrollToTop}
        className="-top-6 left-1/2 absolute bg-primary-600 hover:bg-primary-700 shadow-lg p-3 rounded-full text-white hover:scale-110 transition-all -translate-x-1/2 duration-300 transform"
      >
        <ArrowUp className="w-6 h-6" />
      </button> */}

      <Image src={FooterRight} alt="FooterRight" className="hidden right-0 bottom-0 absolute md:flex w-full max-w-[300px] object-cover" />
      <Image src={MobileFooterBg} alt="MobileFooterBg" className="md:hidden right-0 bottom-0 absolute flex object-cover" />
      <Image src={FooterLeft} alt="FooterLeft" className="-top-24 md:top-0 md:bottom-0 left-0 absolute w-full max-w-[200px] md:max-w-[300px] object-cover" />

      <div className="flex flex-col justify-center items-center gap-5 w-full max-w-[300px] md:max-w-[360px] text-center">
        <div className="flex flex-col font-medium text-[#161616] text-[32px] md:text-[42px] tracking-tighter">
          Try DRODE Today!
        </div>
        <span className="text-[#161616]/50 text-xs md:text-sm text-center">
          Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
        </span>
        <div className="flex flex-col justify-center items-center bg-gradient-to-br from-[#007AFF] to-[#0055D9] rounded-full w-[144px] h-[36px] font-semibold text-white text-base cursor-pointer">
          Get Started
        </div>
      </div>

    </footer>
  )
}
