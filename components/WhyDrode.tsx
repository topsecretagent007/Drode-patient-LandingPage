'use client'

import React from 'react'
import Image from 'next/image'
import Card1 from "@/../app/assests/images/image-card1.png"
import Card2 from "@/../app/assests/images/image-card2.png"
import Card3 from "@/../app/assests/images/image-card3.png"
import DecentralizedBg from "@/../app/assests/icons/decentralized-bg.svg"
import StakingBg from "@/../app/assests/icons/staking-bg.svg"
import VestingBg from "@/../app/assests/icons/vesting-bg.svg"
import DecentralizedCard from "@/../app/assests/images/decentralized-card.png"
import StakingCard from "@/../app/assests/images/staking-drode-card.png"
import VestingCard from "@/../app/assests/images/mobile-footer-bg.png"
import WhyDrodeText from "@/../app/assests/icons/why-drode-text.svg"


export default function WhyDrode() {
  return (
    <div id="why-drode" className='flex flex-col justify-center items-center gap-[30px] md:gap-[50px] mx-auto px-5 pt-10 md:pt-20 pb-[100px] border-b-[#00000007] border-b-[1px] w-full max-w-[1280px] h-full font-sf'>
      <div className="flex flex-col justify-center items-center gap-[10px] w-full h-full">
        <div className="flex flex-col justify-center items-center w-full">
          <div className="flex flex-col justify-center items-center bg-[#E28B00]/10 mx-auto rounded-full min-w-[185px] h-[25.5px] font-medium text-[#E28B00] text-sm uppercase tracking-tighter">
            Disruptive by brand
          </div>
        </div>

        <h2 className="relative justify-center items-center font-semibold text-[32px] text-black">
          <span className="relative mb-2.5 font-semibold text-[32px] text-black">Why DRODE?</span>
          <Image src={WhyDrodeText} alt="WhyDrodeText" className="right-0 bottom-0 z-10 absolute w-[113px] h-[8.6px]" />
        </h2>
        <p className="text-[#161616]/50 text-xs md:text-sm text-center md:text-start">Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.</p>
        <div className="flex flex-col justify-center items-center bg-gradient-to-br from-[#007AFF] to-[#0055D9] mt-[14px] rounded-full w-[144px] h-9 font-semibold text-white text-base cursor-pointer">Get Started</div>
      </div>

      <div className="hidden md:flex md:flex-row flex-col justify-center items-start gap-5 w-full">
        <Image src={Card1} alt="Card1" className="flex flex-col w-full lg:max-w-[358px] h-full max-h-[440px] object-cover" />
        <Image src={Card2} alt="Card2" className="flex flex-col w-full lg:max-w-[358px] h-full max-h-[440px] object-cover" />
        <Image src={Card3} alt="Card3" className="flex flex-col w-full lg:max-w-[358px] h-full max-h-[440px] object-cover" />
      </div>

      <div className="md:hidden flex flex-col justify-center items-center gap-5 w-full h-full">
        <div className="relative flex flex-col justify-end items-end bg-[#FBFBFB] rounded-[12px] w-[358px] h-[209px]">
          <div className="flex flex-col justify-end items-end gap-3 p-3 w-full h-full">
            <p className="w-full font-semibold text-[#161616] text-lg text-start tracking-tighter">Decentralized payment system</p>
            <span className="w-full text-[#161616]/50 text-sm text-start tracking-tighter">
              Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
            </span>
          </div>
          <Image src={DecentralizedCard} alt="DecentralizedCard" className="-top-10 right-0 absolute" />
          <Image src={DecentralizedBg} alt="DecentralizedBg" className="absolute opacity-60 w-full h-full object-cover" />
        </div>

        <div className="relative flex flex-col justify-end items-end bg-[#FBFBFB] rounded-[12px] w-[358px] h-[209px]">
          <div className="flex flex-col justify-end items-end gap-3 p-3 w-full h-full">
            <p className="w-full font-semibold text-[#161616] text-lg text-start tracking-tighter">Staking DRODE for rewards</p>
            <span className="w-full text-[#161616]/50 text-sm text-start tracking-tighter">
              Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
            </span>
          </div>
          <Image src={StakingCard} alt="StakingCard" className="-top-6 right-0 absolute" />
          <Image src={StakingBg} alt="StakingBg" className="absolute opacity-60 w-full h-full object-cover" />
        </div>

        <div className="relative flex flex-col justify-end items-end bg-[#FBFBFB] rounded-[12px] w-[358px] h-[209px]">
          <div className="flex flex-col justify-end items-end gap-3 p-3 w-full h-full">
            <p className="w-full font-semibold text-[#161616] text-lg text-start tracking-tighter">Vesting & Free Coverage</p>
            <span className="w-full text-[#161616]/50 text-sm text-start tracking-tighter">
              Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
            </span>
          </div>
          <Image src={VestingCard} alt="VestingCard" className="top-0 right-0 absolute" />
          <Image src={VestingBg} alt="VestingBg" className="absolute opacity-60 w-full h-full object-cover" />
        </div>
      </div>

    </div>
  )
}
