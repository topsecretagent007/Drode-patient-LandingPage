'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import VestingText from "@/../app/assests/icons/vesting-text.svg"

export default function Vesting() {
  const [selectedYear, setSelectedYear] = useState<number>(1)

  return (
    <div id="vesting" className='flex flex-col justify-center items-center gap-[30px] mx-auto px-5 pb-[50px] md:pb-[100px] w-full max-w-[1280px] h-full'>
      <div className="flex flex-col justify-center items-center mt-10 mb-5 w-full">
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

      <div className="flex flex-col justify-center items-center gap-[10px] w-full h-full">
        <h2 className="relative justify-center items-center font-semibold text-[32px] text-black">
          <span className="relative">The DRODE Vesting</span>
          <Image src={VestingText} alt="VestingText" className="top-1/2 right-0 z-10 absolute w-[222px] h-[13px]" />
        </h2>
        <p className="text-[#161616]/50 text-sm md:text-base text-center">
          See how $10K annual contributions for 3 years creates <strong className='text-black'>lifetime healthcare freedom.</strong>
        </p>
        <div className="flex flex-row justify-between items-center gap-1 bg-[#F9F9F9] mt-4 md:mt-16 p-1.5 rounded-[16px] w-full max-w-[540px] h-[40px] md:h-[52px]">
          <div onClick={() => setSelectedYear(1)} className={`relative flex flex-col justify-center items-center rounded-[12px] w-full h-full duration-300 cursor-pointer ${selectedYear === 1 ? "bg-white" : "bg-transparent"}`}>
            <span className="md:-top-5 absolute font-semibold text-black md:text-[15px] text-sm">1 Year</span>
          </div>
          <div onClick={() => setSelectedYear(2)} className={`relative flex flex-col justify-center items-center rounded-[12px] w-full h-full duration-300 cursor-pointer ${selectedYear === 2 ? "bg-white" : "bg-transparent"}`}>
            <span className="md:-top-5 absolute font-semibold text-black md:text-[15px] text-sm">2 Year</span>
          </div>
          <div onClick={() => setSelectedYear(3)} className={`relative flex flex-col justify-center items-center rounded-[12px] w-full h-full duration-300 cursor-pointer ${selectedYear === 3 ? "bg-white" : "bg-transparent"}`}>
            <span className="md:-top-5 absolute font-semibold text-black md:text-[15px] text-sm">3 Year</span>
          </div>
        </div>

        <div className="flex flex-row justify-center items-center gap-4 w-full">
          <div className="relative flex flex-col justify-between items-center bg-[#FBFBFB] p-2 md:p-4 rounded-[12px] w-full h-[368px] md:h-[428px] object-cover overflow-hidden">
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

          <div className="relative flex flex-col justify-between items-center bg-[#FBFBFB] p-2 md:p-4 rounded-[12px] w-full h-[368px] md:h-[428px] object-cover overflow-hidden">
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
  )
}
