import Footer from '@/components/footer'
import React from 'react'
// import VideoShorts from '@/components/reels'
import HeroSection from '@/components/hero'
import LatestNews from '@/components/news'
import Navbar from '@/components/navbar'
import HeroSec from '@/components/herocarousel'
import Promise from '@/components/promise'

import { WorldMapDemo } from '@/components/worldconnection'



const page = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <HeroSec/>
      <Promise/>
      <LatestNews/>
      <WorldMapDemo/>
      {/* <LogoCarouselBasic/> */}
      {/* <VideoShorts/> */}
      <Footer/>
    </div>
  )
}

export default page