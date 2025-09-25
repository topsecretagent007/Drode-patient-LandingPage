'use client'

import React from 'react'

export default function Home() {
  return (
    <div className='relative flex flex-col justify-center items-center bg-[#087BFF]/60 w-full h-full min-h-screen font-sf home-image'>
      {/* centered white glow */}
      <div className="top-1/2 left-1/2 absolute bg-white/95 blur-[120px] rounded-full w-full max-w-[700px] h-full max-h-[500px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative flex flex-col justify-center items-center gap-[28px] w-full">
        <div className="z-10 flex flex-col font-display font-semibold text-[48px] text-black xl:text-[96px] text-center leading-[0.9] tracking-tighter">
          Healthcare That<br />
          Puts You First
        </div>
        <span className="z-10 font-display font-medium text-[#000000]/50 text-sm md:text-lg text-center leading-tight tracking-tighter">
          Pay, stake, and reclaim for every visit. DRODE gives you real-<br />
          time control, clarity, and peace of mind.
        </span>
        <div className="z-10 flex flex-row justify-center items-center gap-2 md:gap-4 w-full">
          <div className="flex flex-col justify-center items-center bg-gradient-to-br from-[#007AFF] to-[#0055D9] rounded-full min-w-[144px] max-w-[144px] h-9 font-semibold text-white text-base cursor-pointer">Get Started</div>
          <div className="flex flex-col justify-center items-center bg-white rounded-full min-w-[144px] max-w-[144px] h-9 font-semibold text-black text-base cursor-pointer">Start Vesting</div>
        </div>
      </div>

      {/* bottom white fade */}
      <div className="bottom-0 absolute inset-x-0 bg-gradient-to-t from-white via-white/80 to-transparent h-[180px] pointer-events-none" />
      <div className="bottom-0 absolute inset-x-0 bg-white/40 blur-2xl h-[220px] pointer-events-none" />
    </div>
  )
}
