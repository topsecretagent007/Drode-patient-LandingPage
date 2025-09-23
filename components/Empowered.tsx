import React from 'react'
import Image from 'next/image'
import EmpoweredItem from "@/../app/assests/images/empoered-item.png"

export default function Empowered() {
  return (
    <div className='flex flex-col justify-center items-center pt-8 w-full h-full'>
      <div className="flex flex-col justify-center md:justify-start items-center md:items-start gap-[20px] md:gap-[50px] mx-auto px-5 w-full max-w-[1280px] h-full">
        <div className="flex flex-col justify-center items-center mt-1 md:mt-4">
          <div className="flex flex-col justify-center items-center bg-[#E28B00]/10 mx-auto rounded-full min-w-[185px] h-[25.5px] font-medium text-[#E28B00] text-sm uppercase tracking-tighter">
            Disruptive by brand
          </div>
        </div>

        <div className="flex flex-col justify-center items-center md:items-start gap-2.5 w-full">
          <div className="w-full font-medium text-[#161616] text-[30px] md:text-[36px] text-center md:text-start leading-[0.99] tracking-tighter">Feel empowered with DRODE at every step.</div>
          <span className="w-full text-[#161616]/50 text-xs md:text-sm text-center md:text-start">
            Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
          </span>
          <div className="flex flex-col justify-center items-center bg-gradient-to-br from-[#007AFF] to-[#0055D9] rounded-full w-[144px] h-9 font-semibold text-white text-base cursor-pointer">Get Started</div>
        </div>
      </div>

      <div
        className="relative flex flex-col justify-center items-center pt-32 w-full h-full md:empowered-image"
      >
        <div className="top-0 absolute inset-x-0 bg-gradient-to-b from-white via-white/80 to-transparent h-[220px] pointer-events-none" />
        <div className="top-0 absolute inset-x-0 bg-white/40 blur-2xl h-[260px] pointer-events-none" />
        <Image src={EmpoweredItem} alt="Empowered" className="z-10 w-full max-w-[454px] h-full max-h-[554px] object-cover" />
      </div>

    </div>
  )
}
