import React from 'react'
import Image from 'next/image'
import PlusIcon from "@/../app/assests/icons/plus.svg"
import FAQsIcon from "@/../app/assests/icons/faqs.svg"

export default function FAQs() {
  return (
    <div id="faqs" className='flex flex-col justify-center items-center gap-[23px] mx-auto px-5 pt-10 md:pt-20 pb-[100px] w-full max-w-[1280px] h-full font-sf'>
      <div className="flex md:flex-row flex-col justify-start items-start gap-8 md:gap-2 w-full h-full">
        <div className="flex flex-col md:justify-start items-center md:items-start gap-2 w-full max-w-[355px]">
          <div className="font-semibold text-[#161616] text-[36px] tracking-tighter">
            FAQs
          </div>
          <span className="text-[#161616]/50 text-xs md:text-sm text-center md:text-start">
            Address most common questions asked to boost clarity and confidence.
          </span>
        </div>
        <div className="flex flex-col justify-start items-start gap-3 md:gap-6 w-full">
          <div className="flex flex-col justify-start items-start gap-9 pb-3 md:pb-6 border-b-[#000000]/5 border-b-[1px] w-full">
            <div className="flex flex-row justify-start items-center gap-2">
              <Image src={PlusIcon} alt="PlusIcon" className="w-[27px] h-[27px]" />
              <div className="font-medium text-[#000000] md:text-[18px] text-sm tracking-tighter">
                Question 1
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-start items-start gap-9 pb-3 md:pb-6 border-b-[#000000]/5 border-b-[1px] w-full">
            <div className="flex flex-row justify-start items-center gap-2">
              <Image src={PlusIcon} alt="PlusIcon" className="w-[27px] h-[27px]" />
              <div className="font-medium text-[#000000] md:text-[18px] text-sm tracking-tighter">
                Question 2
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-start items-start gap-9 pb-3 md:pb-6 border-b-[#000000]/5 border-b-[1px] w-full">
            <div className="flex flex-row justify-start items-center gap-2">
              <Image src={PlusIcon} alt="PlusIcon" className="w-[27px] h-[27px]" />
              <div className="font-medium text-[#000000] md:text-[18px] text-sm tracking-tighter">
                Question 3
              </div>
            </div>
          </div>
          <a href="/" className="flex flex-row justify-start items-center gap-2 bg-clip-text bg-gradient-to-r from-[#007AFF] to-[#0055D9] px-4 py-2 rounded-full font-medium text-[18px] text-transparent">
            See More FAQs
            <Image src={FAQsIcon} alt="FAQsIcon" className="w-[18px] h-[15px]" />
          </a>
        </div>
      </div>
    </div>
  )
}
