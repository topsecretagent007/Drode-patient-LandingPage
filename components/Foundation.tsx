'use client'

import React from 'react'
import Image from 'next/image'
import FoundationImg from "@/../app/assests/images/text-bg.png"
import TraditionalImg from "@/../app/assests/icons/traditional.svg"
import CircleImg from "@/../app/assests/icons/circle.svg"
import TraditionalCard from "@/../app/assests/images/traditional-card.png"
import DrodeSaving from "@/../app/assests/icons/staking.svg"
import ConfirmImg from "@/../app/assests/icons/confirm.svg"
import DrodeSavingCard from "@/../app/assests/images/drode-saving-card.png"
import LogoIcon from "@/../app/assests/icons/logo-icon.svg"

const TraditionalList = [
  {
    id: 1,
    title: "$2,000 Deductible",
    text: "Pay before coverage",
  },
  {
    id: 2,
    title: "Annual Only",
    text: "Restart every year",
  },
  {
    id: 3,
    title: "No Growth",
    text: "Premiums disappear",
  },
  {
    id: 4,
    title: "No Control",
    text: "Insurer decides",
  },
  {
    id: 5,
    title: "Limited Network",
    text: "Provider restrictions",
  },
  {
    id: 6,
    title: "Not Transferable",
    text: "Tied to employer",
  },
]

const DrodeSavingList = [
  {
    id: 1,
    title: "$0 Deductible",
    text: "Immediate coverage",
  },
  {
    id: 2,
    title: "Lifetime Coverage",
    text: "Year 3+ protection",
  },
  {
    id: 3,
    title: "Value Growth",
    text: "Your deposits appreciate",
  },
  {
    id: 4,
    title: "Full Control",
    text: "You own your funds",
  },
  {
    id: 5,
    title: "Any Provider",
    text: "No network restrictions",
  },
  {
    id: 6,
    title: "Transferable",
    text: "Portable coverage",
  },
]

export default function Foundation() {
  return (
    <div className="relative flex flex-col w-full">
      <Image src={LogoIcon} alt="LogoIcon" className="top-3 left-0 absolute w-[544px] h-[664px]" />
      <div className='relative flex flex-col justify-center items-center gap-[20px] md:gap-[50px] mx-auto px-5 pb-[40px] md:pb-[100px] w-full max-w-[1280px] h-full object-cover overflow-hidden'>
        <div className="flex flex-col justify-center items-center mt-10 mb-5 w-full">
          <div className="flex flex-col justify-center items-center bg-[#E28B00]/10 mx-auto rounded-full min-w-[185px] h-[25.5px] font-medium text-[#E28B00] text-sm uppercase">
            Disruptive by brand
          </div>
        </div>

        <div className="flex flex-col justify-center items-center gap-5 w-full">
          <div className="flex md:flex-row flex-col justify-center items-center gap-1 w-full">
            <div className="w-[380px] font-medium text-[#161616] text-[32px] md:text-[36px] text-center md:text-end tracking-tighter">DRODE Foundation</div>
            <span className="px-2 text-[#161616]/50 md:text-base text-lg tracking-tighter">vs</span>
            <div className="relative justify-center items-center w-[380px] font-medium text-[#161616] text-[32px] md:text-[36px] text-center md:text-start tracking-tighter">
              <span className="z-10 relative text-black">Traditional Insurance</span>
              <Image src={FoundationImg} alt="Foundation" className="right-[15%] md:right-0 -bottom-3 absolute w-full max-w-[280px] md:max-w-[380px]" />
            </div>
          </div>
          <span className="mx-auto w-full max-w-[380px] text-[#161616]/50 text-sm text-center">
            Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
          </span>
          <div className="flex flex-col justify-center items-center bg-gradient-to-br from-[#007AFF] to-[#0055D9] mt-[14px] rounded-full w-[144px] h-9 font-semibold text-white text-base cursor-pointer">Get Started</div>
        </div>

        <div className="flex md:flex-row flex-col justify-center items-center gap-10 md:gap-4 mt-11 w-full h-full">
          <div className="relative flex flex-col justify-start items-start gap-4 bg-[#FBFBFB] p-4 rounded-[12px] w-full max-w-[540px] h-full">
            <div className="flex flex-col justify-start items-start gap-3">
              <Image src={TraditionalImg} alt="Traditional" className="w-[68px] h-[47px]" />
              <p className="font-semibold text-black text-lg">Traditional Insurance</p>
              <span className="w-full max-w-[326px] text-[#000000]/50 text-sm">
                Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
              </span>
            </div>
            <div className="flex flex-col justify-start items-start gap-3.5">
              {TraditionalList.map((item, index) => (
                <div className="flex flex-row justify-start items-center gap-2" key={index}>
                  <Image src={CircleImg} alt="Circle" className="w-[19px] h-[20px]" />
                  <span className="text-black text-sm">
                    <strong className="text-black">{item.title}</strong> - {item.text}
                  </span>
                </div>
              ))}
            </div>
            <Image src={TraditionalCard} alt="TraditionalCard" className="-top-16 -right-24 md:-right-28 absolute w-full max-w-[300px]" />
          </div>

          <div className="relative flex flex-col justify-start items-start gap-4 bg-[#FBFBFB] p-4 border-[#02D208] border-[2px] rounded-[12px] w-full max-w-[540px] h-full">
            <div className="flex flex-col justify-start items-start gap-3">
              <Image src={DrodeSaving} alt="DrodeSaving" className="opacity-55 mb-2 w-[60px] h-[40px]" />
              <p className="font-semibold text-black text-lg">Drode Savings</p>
              <span className="w-full max-w-[326px] text-[#000000]/50 text-sm">
                Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
              </span>
            </div>
            <div className="flex flex-col justify-start items-start gap-3.5">
              {DrodeSavingList.map((item, index) => (
                <div className="flex flex-row justify-start items-center gap-2" key={index}>
                  <Image src={ConfirmImg} alt="Confirm" className="w-[19px] h-[20px]" />
                  <span className="text-black text-sm">
                    <strong className="text-black">{item.title}</strong> - {item.text}
                  </span>
                </div>
              ))}
            </div>
            <Image src={DrodeSavingCard} alt="DrodeSavingCard" className="-top-16 md:-top-20 -right-5 md:-right-10 absolute w-full max-w-[200px] md:max-w-[280px]" />
          </div>
        </div>
      </div>
    </div>
  )
}
