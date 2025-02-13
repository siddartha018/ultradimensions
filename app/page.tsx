import Footer from '@/components/footer'
import React from 'react'
import Navbar from '@/components/navbar'
import VideoShorts from '@/components/reels'
import HeroSection from '@/components/hero'
import LatestNews from '@/components/news'

const page = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <LatestNews/>
      <VideoShorts/>
      <Footer/>
    </div>
  )
}

export default page