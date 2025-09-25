import React from 'react'
import Image from 'next/image'
import Step1 from "@/../app/assests/icons/scan-qr.svg"
import Stake from "@/../app/assests/icons/stake.svg"
import Completed from "@/../app/assests/icons/completed.svg"


export default function Simple() {
  return (
    <div className='flex flex-col bg-gradient-to-br from-[#007AFF] to-[#004ED1] py-8 w-full h-full font-sf'>
      <div className="flex flex-col gap-6 mx-auto px-5 w-full max-w-[1280px]">
        <div className="flex flex-col justify-center md:justify-start items-center md:items-start gap-[11px] w-full h-full">
          <div className="flex flex-col justify-center items-center mt-4">
            <div className="flex flex-col justify-center items-center bg-[#ffffff]/10 mx-auto rounded-full min-w-[185px] h-[25.5px] font-medium text-white text-xs uppercase">
              Stupidly simple journey
            </div>
          </div>
          <div className="font-semibold text-white text-3xl md:text-4xl text-center md:text-start">
            Simple 3-Step Process at the Facility
          </div>
          <span className="flex flex-col w-full text-white/50 text-xs md:text-sm text-center md:text-start">
            Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
          </span>
        </div>
        <div className="flex flex-col justify-center items-center bg-white mx-auto md:mx-0 rounded-full w-[144px] h-[36px] font-semibold text-black text-base cursor-pointer">
          Try Now
        </div>
        <div className="flex md:flex-row flex-col justify-center items-center gap-[16px] mt-2 w-full h-full">
          <div className="justify-start items-center bg-[#ffffff]/10 p-4 rounded-[12px] w-full">
            <Image src={Step1} alt="Step1" className="w-[98px] h-[69px]" />
            <div className="w-full font-semibold text-white text-lg text-start">Scan QR</div>
            <span className="w-full text-[13px] text-white/50 text-center md:text-start">
              Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
            </span>
          </div>

          <div className="justify-start items-center bg-[#ffffff]/10 p-4 rounded-[12px] w-full">
            <Image src={Stake} alt="Stake" className="w-[98px] h-[69px]" />
            <div className="w-full font-semibold text-white text-lg text-start">Stake DRODE</div>
            <span className="w-full text-[13px] text-white/50 text-start">
              Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
            </span>
          </div>

          <div className="justify-start items-center bg-[#ffffff]/10 p-4 rounded-[12px] w-full">
            <Image src={Completed} alt="Completed" className="w-[98px] h-[69px]" />
            <div className="w-full font-semibold text-white text-lg text-start">Service Completed</div>
            <span className="w-full text-[13px] text-white/50 text-start">
              Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
