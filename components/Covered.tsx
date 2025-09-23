import React from 'react'
import Image from 'next/image'
import InfoIcon from "@/../app/assests/icons/info.svg"
import CheckWhiteIcon from "@/../app/assests/icons/check_white.svg"
import VestingIcon from "@/../app/assests/images/vesting-icon.png"
import VectorIcon from "@/../app/assests/icons/vector.svg"
import Vector1Icon from "@/../app/assests/icons/vector1.svg"
import Vector2Icon from "@/../app/assests/icons/vector2.svg"

export default function Covered() {
  return (
    <div className='flex flex-col justify-center items-center gap-[30px] md:gap-[65px] mx-auto px-5 pt-[42px] pb-[50px] md:pb-[100px] border-b-[#00000007] border-b-[1px] w-full max-w-[1280px]'>
      <div className="flex flex-col justify-center md:justify-start items-center md:items-start mb-1 w-full">
        <div className="flex flex-col justify-center items-center bg-[#E28B00]/10 rounded-full min-w-[185px] h-[25.5px] font-medium text-[#E28B00] text-sm uppercase tracking-tighter">
          Disruptive by brand
        </div>
      </div>

      <div className="flex flex-col justify-center md:justify-start items-center md:items-start gap-2 w-full">
        <p className="font-medium text-[#161616] text-[36px] text-center md:text-start leading-[0.98] tracking-tighter">We&apos;ve Got You Covered!</p>
        <span className="text-[#161616]/50 text-xs md:text-sm text-center md:text-start">
          Consistent use of medical services over 3 years unlocks a benefit—if your medical bills exceed $10,000 USD, we&apos;ll cover it for you.
        </span>
        <div className="flex flex-col justify-center items-center bg-gradient-to-br from-[#007AFF] to-[#0055D9] mt-[14px] rounded-full w-[144px] h-9 font-semibold text-white text-base cursor-pointer">Get Started</div>
      </div>

      <div className="relative flex flex-col w-full h-full">
        <div className={`flex flex-col px-4 py-[15px] border-[#EDEDED] border-[1px] w-full object-cover overflow-hidden duration-300 h-[127px] rounded-[24px]`}>
          <div className="flex flex-col justify-center items-center w-full">
            <div
              className="flex flex-row justify-between items-center w-full h-[19px]"
            >
              <div className="flex flex-row justify-start items-center gap-1">
                <p className="flex flex-col justify-center items-center font-medium text-[#000000] text-base">Vesting Plan</p>
                <Image
                  src={InfoIcon}
                  alt="info"
                  className="w-[16.5px] h-[16.5px] cursor-pointer"
                  width={16.5}
                  height={16.5}
                />
              </div>
              <div className="flex flex-row justify-center items-center gap-[13.71px] cursor-pointer">
                <p className="font-medium text-[#000000] text-base">3-Year Vesting Plan</p>
              </div>
            </div>


            <div
              className={`flex flex-col justify-center items-center mt-[24px] mb-[16px] w-full duration-300 relative px-[17px]`}>
              <div className="z-0 relative flex flex-row justify-center items-center px-[17px] rounded-full w-full">
                <div className="top-0 left-0 z-0 absolute flex flex-row justify-start items-center bg-[#F5F5F5] mt-0 rounded-full w-full h-2 duration-300">
                  <div className="flex flex-row justify-center items-center rounded-full w-full h-[8px] duration-300"
                    style={{
                      width: "100%",
                      background: "linear-gradient(to right, #F384E7, #FF5630, #FD5570, #FFB201)",
                    }}
                  >
                  </div>
                </div>
              </div>

              <div
                className="relative flex flex-row justify-between items-center rounded-full w-full h-[8px]"
              >
                <div className={`z-20 flex flex-col justify-start items-start rounded-full h-[24px] overflow-hidden duration-300 w-[24px]`}
                >
                  <div
                    className="z-20 flex flex-row justify-center items-center bg-[#F384E7] rounded-full w-[24px] h-[24px] duration-300"
                  >
                    <Image src={CheckWhiteIcon} alt="check" className="w-[15px] h-[15px]" width={15} height={15} />
                  </div>
                </div>

                <div className={`z-20 flex flex-col justify-start items-start rounded-full h-[24px] overflow-hidden duration-300 w-[24px] `}
                >
                  <div
                    className="z-20 flex flex-row justify-center items-center bg-[#FF5630] rounded-full w-[24px] h-[24px] duration-300">
                    <Image src={CheckWhiteIcon} alt="check" className="w-[15px] h-[15px]" width={15} height={15} />
                  </div>
                </div>

                <div className={`z-20 flex flex-col justify-start items-start rounded-full h-[24px] w-[24px]`}>
                  <div
                    className="z-20 flex flex-row justify-center items-center bg-[#FFB201] rounded-full w-[24px] h-[24px] duration-300">
                    <Image src={VestingIcon} alt="VestingIcon" className="w-[30px] h-[36px]" width={30} height={36} />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-row justify-between items-center w-full">
              <div className="relative flex flex-col justify-center items-center h-[29px]">
                <p className="h-[17px] font-medium text-[#000000]/40 text-sm">
                  Year 1
                </p>
                <p className="h-[14px] font-medium text-[#B3B3B3] text-xs">
                  Completed
                </p>
              </div>

              <div className="relative flex flex-col justify-center items-center h-[29px]">
                <p className="h-[17px] font-medium text-[#000000]/40 text-sm">
                  Year 2
                </p>
                <p className="h-[14px] font-medium text-[#B3B3B3] text-xs">
                  Completed
                </p>
              </div>

              <div className="relative flex flex-col justify-center items-center h-[29px]">
                <p className="h-[17px] font-medium text-[#000000]/40 text-sm">
                  Year 3
                </p>
                <p className="h-[14px] font-medium text-[#B3B3B3] text-xs">
                  Completed
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-row justify-between items-start md:items-center -mt-4 px-12 w-full h-24">
          <Image src={VectorIcon} alt="VectorIcon" className="w-[6px] h-[85px]" width={6} height={85} />
          <Image src={VectorIcon} alt="VectorIcon" className="hidden md:flex w-[6px] h-[85px]" width={6} height={85} />
          <Image src={Vector1Icon} alt="Vector1Icon" className="md:hidden flex w-[6px] h-[164px]" width={6} height={164} />
          <Image src={VectorIcon} alt="VectorIcon" className="hidden md:flex w-[6px] h-[85px]" width={6} height={85} />
          <Image src={Vector2Icon} alt="Vector2Icon" className="md:hidden flex w-[6px] h-[224px]" width={6} height={224} />
        </div>

        <div className="flex md:flex-row flex-col justify-between items-start w-full h-full">
          <div className="flex flex-col justify-center items-center gap-1 md:gap-2 w-[110px]">
            <span className="font-medium text-black text-xs md:text-sm">Year 1</span>
            <span className="font-medium text-[#161616]/50 text-[10px] md:text-xs text-center">Spend 10,000 USD worth of DRODE to qualify.</span>
          </div>
          <div className="flex flex-col justify-center items-center gap-1 md:gap-2 mx-auto md:mx-0 w-[110px]">
            <span className="font-medium text-black text-xs md:text-sm">Year 2</span>
            <span className="font-medium text-[#161616]/50 text-[10px] md:text-xs text-center">Spend 10,000 USD worth of DRODE to keep your status.</span>
          </div>
          <div className="flex flex-col justify-center items-center gap-1 md:gap-2 md:mx-0 ml-auto w-[110px]">
            <span className="font-medium text-black text-xs md:text-sm">Year 3</span>
            <span className="font-medium text-[#161616]/50 text-[10px] md:text-xs text-center">Spend 10,000 USD worth of DRODE to keep your vesting status & <strong className='text-green-500'>Unlock</strong></span>
          </div>
        </div>
      </div>
    </div>
  )
}
