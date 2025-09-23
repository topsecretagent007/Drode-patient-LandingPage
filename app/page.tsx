import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Homepage from '@/components/Home'
import WhyDrode from '@/components/WhyDrode'
import Foundation from '@/components/Foundation'
import Vesting from '@/components/Vesting'
import Comparison from '@/components/Comparison'
import Empowered from '@/components/Empowered'
import Simple from '@/components/Simple'
import Covered from '@/components/Covered'
import Technology from '@/components/Technology'
import FAQs from '@/components/FAQs'

export default function Home() {
  return (
    <main className="flex flex-col justify-center items-center w-full h-full min-h-screen">
      <Header />
      <Homepage />
      <WhyDrode />
      <Foundation />
      <Vesting />
      <Comparison />
      <Empowered />
      <Simple />
      <Covered />
      <Technology />
      <FAQs />
      <Footer />
    </main>
  )
}
