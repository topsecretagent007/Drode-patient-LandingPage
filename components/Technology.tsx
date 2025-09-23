import React from 'react'
import Image from 'next/image'
import SolanaIcon from "@/../app/assests/images/solana-icon.png"
import TransactionIcon from "@/../app/assests/icons/transaction.svg"
import StakingIcon from "@/../app/assests/icons/staking.svg"
import { GoVerified } from "react-icons/go";


export default function Technology() {
  return (
    <div className='flex flex-col justify-center items-center gap-[23px] mx-auto px-5 pt-10 pb-10 md:pb-[100px] w-full max-w-[1280px] h-full'>
      <div className="flex flex-col justify-center md:justify-start items-center md:items-start mb-1 w-full">
        <div className="inline-flex justify-center items-center bg-gradient-to-br from-[#37C7BA]/20 to-[#AC50EB]/20 px-3 rounded-full h-[25.5px] font-medium text-sm uppercase tracking-tighter">
          <span className="bg-clip-text bg-gradient-to-r from-[#37C7BA] via-[#AC50EB] to-[#F384E7] text-transparent text-clip">
            TECHNOLOGY HIGHLIGHT
          </span>
        </div>
      </div>

      {/* Desktop/Tablet: single line */}
      <div className="hidden md:flex flex-row justify-start items-end gap-2 w-full">
        <span className="font-medium text-[#161616] text-[36px] tracking-tighter">Built on</span>
        <Image src={SolanaIcon} alt="SolanaIcon" className="flex flex-col mb-10 w-[72px] h-[72px]" width={72} height={72} />
        <span className="font-medium text-[#161616] text-[36px] tracking-tighter">Solana Blockchain</span>
      </div>

      {/* Mobile: stacked and centered like the screenshot */}
      <div className="md:hidden w-full">
        <div className="flex flex-col justify-center items-center gap-1 w-full">
          <div className="flex justify-center items-center gap-2">
            <span className="font-medium text-[#161616] text-[34px] leading-tight tracking-tight">Built on</span>
            <Image src={SolanaIcon} alt="SolanaIcon" className="w-10 h-10" width={40} height={40} />
            <span className="font-medium text-[#161616] text-[34px] leading-tight tracking-tight">Solana</span>
          </div>
          <span className="font-medium text-[#161616] text-[34px] leading-tight tracking-tight">Blockchain</span>
        </div>
      </div>

      <div className="flex flex-row justify-center md:justify-start items-center md:items-start w-full">
        <span className="max-w-[505px] text-[#161616]/50 text-xs md:text-sm text-center md:text-start">
          Built on Solana for fast, secure blockchain payments. Experience reliable transactions with low fees and high scalability.
        </span>
      </div>

      <div className="flex md:flex-row flex-col justify-center items-center gap-[16px] mt-2 w-full h-full">
        <div className="justify-start items-center bg-[#FBFBFB] p-4 rounded-[12px] w-full">
          <Image src={TransactionIcon} alt="TransactionIcon" className="w-[98px] h-[69px]" />
          <div className="w-full font-semibold text-black text-lg text-start">Lightning-Fast Transactions</div>
          <span className="w-full text-[13px] text-black/50 text-start">
            Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
          </span>
        </div>

        <div className="justify-start items-center bg-[#FBFBFB] p-4 rounded-[12px] w-full">
          <GoVerified className="mb-2 text-[60px] text-black/20" />
          <div className="w-full font-semibold text-black text-lg text-start">Secure & Reliable Network</div>
          <span className="w-full text-[13px] text-black/50 text-start">
            Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
          </span>
        </div>

        <div className="justify-start items-center bg-[#FBFBFB] p-4 rounded-[12px] w-full">
          <Image src={StakingIcon} alt="StakingIcon" className="opacity-55 mb-2 w-[60px] h-[60px]" />
          <div className="w-full font-semibold text-black text-lg text-start">Low Fees & Scalable</div>
          <span className="w-full text-[13px] text-black/50 text-start">
            Pay, stake, and reclaim for every visit. DRODE gives you real-time control, clarity, and peace of mind.
          </span>
        </div>
      </div>

    </div>
  )
}
