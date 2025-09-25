'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import VestingText from "@/../app/assests/icons/vesting-text.svg"
import LogoIcon from "@/../app/assests/icons/logo-icon.svg"

export default function Vesting() {
  const [selectedYear, setSelectedYear] = useState<number>(1)

  return (
    <div className="relative flex flex-col w-full font-sf">
      <Image src={LogoIcon} alt="LogoIcon" className="top-3 left-0 absolute w-full max-w-[50%] md:max-w-[544px] xl:max-w-[40%]" />
      <div id="vesting" className='relative flex flex-col justify-center items-center gap-[30px] mx-auto px-5 pt-10 md:pt-20 pb-[50px] md:pb-[100px] border-b-[#00000007] border-b-[1px] w-full max-w-[1280px] h-full'>

        <div className="flex flex-col justify-center items-center gap-[10px] w-full h-full">
          <div className="flex flex-col justify-center items-center w-full">
            <div
              className="flex justify-center items-center mx-auto px-3 rounded-full h-[25.5px]"
              style={{
                background: 'linear-gradient(90deg, rgba(243,132,231,0.15) 0%, rgba(253,85,112,0.15) 33%, rgba(255,86,48,0.15) 66%, rgba(255,178,1,0.15) 100%)',
              }}
            >
              <span className="bg-clip-text bg-gradient-to-r from-[#F384E7] via-[#FD5570] to-[#FFB201] font-semibold text-[12px] text-transparent uppercase tracking-wide">
                VESTING ADVANTAGE
              </span>
            </div>
          </div>
          <h2 className="relative justify-center items-center font-semibold text-[32px] text-black">
            <span className="relative">The DRODE Vesting</span>
            <Image src={VestingText} alt="VestingText" className="right-0 bottom-0 z-10 absolute w-[222px] h-[13px]" />
          </h2>
          <p className="text-[#161616]/50 text-sm md:text-base text-center tracking-tighter">
            See how $10K annual contributions for 3 years creates <strong className='text-black'>lifetime healthcare freedom.</strong>
          </p>
          <div className="flex flex-row justify-between items-center gap-1 bg-[#F9F9F9] mt-4 md:mt-16 p-1.5 rounded-[16px] w-full max-w-[540px] h-[40px] md:h-[52px]">
            <div onClick={() => setSelectedYear(1)} className={`relative flex flex-col justify-center items-center rounded-[12px] w-full h-full duration-300 cursor-pointer ${selectedYear === 1 ? "bg-white text-black" : "bg-transparent text-black/50"}`}>
              <span className="absolute font-semibold md:text-[15px] text-sm">1 Year</span>
            </div>
            <div onClick={() => setSelectedYear(2)} className={`relative flex flex-col justify-center items-center rounded-[12px] w-full h-full duration-300 cursor-pointer ${selectedYear === 2 ? "bg-white text-black" : "bg-transparent text-black/50"}`}>
              <span className="absolute font-semibold md:text-[15px] text-sm">2 Year</span>
            </div>
            <div onClick={() => setSelectedYear(3)} className={`relative flex flex-col justify-center items-center rounded-[12px] w-full h-full duration-300 cursor-pointer ${selectedYear === 3 ? "bg-white text-black" : "bg-transparent text-black/50"}`}>
              <span className="absolute font-semibold md:text-[15px] text-sm">3 Year</span>
            </div>
          </div>

          <div className="flex flex-row justify-center items-center gap-4 w-full">
            <div className="relative flex flex-col justify-between items-center bg-[#FBFBFB] p-2 md:p-4 rounded-[12px] w-full max-w-[546px] h-[368px] md:h-[428px] object-cover overflow-hidden">
              <p className="w-full font-semibold text-[15px] text-black md:text-lg text-start">Drode Vesting Path/Plan</p>
              <div className="flex flex-row justify-center items-end pb-5 w-full h-full">
                <div className="flex flex-col justify-end items-center gap-2 w-full h-full">
                  <span className="text-black md:text-[15px] text-xs">$10K</span>
                  <div className="flex flex-col bg-gradient-to-b from-[#FFA807] via-[#FE5646]/80 to-[#F47FDB00] rounded-t-[12px] w-10 md:w-[79px] h-[88px]"></div>
                  <span className="opacity-50 px-1 text-[10px] text-black md:text-[15px] text-center">Total Invested</span>
                </div>

                <div className="flex flex-col justify-end items-center gap-2 w-full h-full">
                  <span className="text-black md:text-[15px] text-xs">Building</span>
                  <div className="flex flex-col bg-gradient-to-b from-[#FFA807] via-[#FE5646]/80 to-[#F47FDB00] rounded-t-[12px] w-10 md:w-[79px] h-[111px]"></div>
                  <span className="opacity-50 text-[10px] text-black md:text-[15px] text-center">Coverage Status</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 w-full">
                <div className="flex flex-row justify-between items-center">
                  <span className="opacity-35 text-[12px] text-black md:text-[15px]">Total Invested:</span>
                  <span className="font-semibold text-[12px] text-black md:text-[15px]">$10,000</span>
                </div>
                <div className="flex flex-row justify-between items-center">
                  <span className="opacity-35 text-[12px] text-black md:text-[15px]">Coverage:</span>
                  <span className="font-semibold text-[12px] text-black md:text-[15px]">Building</span>
                </div>
                <div className="flex flex-row justify-between items-center">
                  <span className="opacity-35 text-[12px] text-black md:text-[15px]">Total Invested:</span>
                  <span className="font-semibold text-[#02D208] text-[12px] md:text-[15px]">$0</span>
                </div>
              </div>
            </div>

            <div className="relative flex flex-col justify-between items-center bg-[#FBFBFB] p-2 md:p-4 rounded-[12px] w-full max-w-[546px] h-[368px] md:h-[428px] object-cover overflow-hidden">
              <p className="w-full font-semibold text-[15px] text-black md:text-lg text-start">Drode Vesting Path/Plan</p>
              <div className="flex flex-row justify-center items-end gap-5 pb-5 w-full h-full">
                <div className="flex flex-col justify-end items-center gap-2 w-full h-full">
                  <span className="text-[12px] text-black md:text-[15px]">$9K</span>
                  <div className="flex flex-col bg-gradient-to-b from-[#CACACA] to-[#73737300] rounded-t-[12px] w-10 md:w-[79px] h-[88px]"></div>
                  <span className="opacity-50 text-[10px] text-black md:text-[15px] text-center">Total Invested</span>
                </div>

                <div className="flex flex-col justify-end items-center gap-2 w-full h-full">
                  <span className="text-[12px] text-black md:text-[15px]">$2K</span>
                  <div className="flex flex-col bg-gradient-to-b from-[#CACACA] to-[#73737300] rounded-t-[12px] w-10 md:w-[79px] h-[45px]"></div>
                  <span className="opacity-50 text-[10px] text-black md:text-[15px] text-center">Coverage Status</span>
                </div>
              </div>

              <div className="flex flex-col gap-1 md:gap-2 w-full">
                <div className="flex flex-row justify-between items-center">
                  <span className="opacity-35 text-[12px] text-black md:text-[15px]">Total Invested:</span>
                  <span className="font-semibold text-[12px] text-black md:text-[15px]">$8,951</span>
                </div>
                <div className="flex flex-row justify-between items-center">
                  <span className="opacity-35 text-[12px] text-black md:text-[15px]">Coverage:</span>
                  <span className="font-semibold text-[12px] text-black md:text-[15px]">Annual Reset</span>
                </div>
                <div className="flex flex-row justify-between items-center">
                  <span className="opacity-35 text-[12px] text-black md:text-[15px]">Total Invested:</span>
                  <span className="font-semibold text-[#FF5154] text-[12px] md:text-[15px]">-$2,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div >

  )
}
