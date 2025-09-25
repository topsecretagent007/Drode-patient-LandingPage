import React from 'react'
import Image from 'next/image'
import LogoIcon from "@/../app/assests/icons/logo-icon.svg"

const CompleteFeatureList = [
  {
    id: 1,
    title: "Annual Cost",
  },
  {
    id: 2,
    title: "Savings Growth",
  },
  {
    id: 3,
    title: "Savings Growth",
  },
  {
    id: 4,
    title: "Coverage Duration",
  },
  {
    id: 5,
    title: "Fund Control",
  },
  {
    id: 6,
    title: "Provider Network",
  },
  {
    id: 7,
    title: "Pre-Authorization",
  },
  {
    id: 8,
    title: "Non-Medical Expenses",
  },
]

const DrodeFoundationList = [
  {
    id: 1,
    title: "$10,000",
  },
  {
    id: 2,
    title: "$10",
  },
  {
    id: 3,
    title: "Yes",
  },
  {
    id: 4,
    title: "Lifetime (Year 3+)",
  },
  {
    id: 5,
    title: "Full Ownership",
  },
  {
    id: 6,
    title: "Any Provider",
  },
  {
    id: 7,
    title: "Not Required",
  },
  {
    id: 8,
    title: "Yes",
  },
]

const TraditionalHealthCoverageList = [
  {
    id: 1,
    title: "$8,951-$9,100",
  },
  {
    id: 2,
    title: "$2,000",
  },
  {
    id: 3,
    title: "None",
  },
  {
    id: 4,
    title: "Annual Renewal",
  },
  {
    id: 5,
    title: "No Control",
  },
  {
    id: 6,
    title: "Limited Network",
  },
  {
    id: 7,
    title: "Often Required",
  },
  {
    id: 8,
    title: "No",
  },
]

export default function Comparison() {
  return (
    <div className='flex flex-col justify-center items-center gap-[20px] md:gap-[40px] mx-auto px-5 py-10 md:py-[100px] border-b-[#00000007] border-b-[1px] w-full max-w-[1280px] h-full font-sf'>

      <div className="flex flex-col justify-center items-center gap-[20px] w-full h-full">
        <div className="flex flex-col justify-center items-center w-full">
          <div className="flex flex-col justify-center items-center bg-[#E28B00]/10 mx-auto rounded-full min-w-[185px] h-[25.5px] font-medium text-[#E28B00] text-sm uppercase tracking-tighter">
            Feature comparison
          </div>
        </div>
        <h2 className="font-semibold text-[32px] text-black text-center leading-[0.98] tracking-tighter">Complete Feature Comparison</h2>
        <p className="mx-auto w-full max-w-[450px] text-[#161616]/50 text-sm text-center tracking-tighter">You&apos;re starting your journey to healthcare independence with zero deductible coverage.</p>
      </div>

      <div className="flex flex-col justify-center items-start gap-5 w-full h-full">
        <div className="relative flex flex-row justify-center items-start bg-[#FBFBFB] px-4 rounded-xl w-full h-full object-cover overflow-hidden">
          <Image src={LogoIcon} alt="LogoIcon" className="top-0 -left-3 absolute h-full object-cover" />
          <div className="z-10 flex flex-col justify-center items-start gap-[35px] py-3 md:py-6 w-[36%] h-full">
            <div className="flex flex-col justify-center items-center md:bg-[#ADADAD]/10 px-3 py-4 rounded-full h-[60px] md:h-[35px] font-semibold text-[#8A8A8A] text-[12px] md:text-[15px] text-center">
              Complete Feature List
            </div>
            <div className="flex flex-col justify-start items-start gap-[22px] pl-2 w-full h-full">
              {CompleteFeatureList.map((item, index) => (
                <span className={`flex flex-col w-full font-semibold px-2 pb-[22px] text-[#8a8a8a] text-[12px] md:text-[15px] text-start ${index === CompleteFeatureList.length - 1 ? '' : 'border-b-[1px] border-b-[#00000007] h-[39px]'}`} key={index}>
                  {item.title}
                </span>
              ))}
            </div>
          </div>

          <div className="group z-10 flex flex-col justify-center items-center gap-[35px] hover:bg-gradient-to-br hover:from-[#007AFF] hover:to-[#004ED1] py-3 md:py-6 w-[32%] h-full hover:text-white transition-all duration-300">
            <div className="flex flex-col justify-center items-center md:bg-[#ADADAD]/10 px-3 py-4 rounded-full h-[60px] md:h-[35px] font-semibold text-[#000000] text-[12px] md:text-[15px] group-hover:text-white text-center">
              DRODE Foundation
            </div>
            <div className="flex flex-col justify-center items-center gap-[22px] w-full h-full">
              {DrodeFoundationList.map((item, index) => (
                <span className={`flex flex-row justify-center items-center w-full font-semibold px-2 pb-[22px] text-[#000000] group-hover:text-white text-[12px] md:text-[15px] text-center ${index === CompleteFeatureList.length - 1 ? '' : 'border-b-[1px] border-b-[#00000007] h-[39px]'}`} key={index}>
                  {item.title}
                  {item.id === 4 && <span className="text-[12px] text-red-500 md:text-[15px] text-center">*</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="group z-10 flex flex-col justify-center items-center gap-[35px] hover:bg-gradient-to-br hover:from-[#007AFF] hover:to-[#004ED1] py-3 md:py-6 w-[32%] h-full hover:text-white transition-all duration-300">
            <div className="flex flex-col justify-center items-center md:bg-[#ADADAD]/10 px-3 py-4 rounded-full h-[60px] md:h-[35px] font-semibold text-[#000000] text-[12px] md:text-[15px] group-hover:text-white text-center">
              Traditional Health Coverage
            </div>
            <div className="flex flex-col justify-center items-center gap-[22px] w-full h-full">
              {TraditionalHealthCoverageList.map((item, index) => (
                <span className={`flex flex-col w-full font-semibold px-2 pb-[22px] text-[#000000] group-hover:text-white text-[12px] md:text-[15px] text-center ${index === CompleteFeatureList.length - 1 ? '' : 'border-b-[1px] border-b-[#00000007] h-[39px]'}`} key={index}>
                  {item.title}
                </span>
              ))}
            </div>
          </div>
        </div>

        <span className="justify-center items-center w-full font-medium text-[#B3B3B3] text-[10px] md:text-sm text-center">
          Lifetime (3+ year)<strong className="text-red-500">*</strong>: Consistent use of medical services over 3 years unlocks a benefit—if your medical bills exceed $10,000 USD, we&apos;ll cover it for you.
        </span>
      </div>

    </div>
  )
}
