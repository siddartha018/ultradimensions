import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
// import Gallery from './components/carosel'
import LatestPics from './components/imgcarousel'
import FullScreenImage from './components/carosel'
import LatestNews from '@/components/news'

const page = () => {
  return (
    <div>
      <Navbar/>
      {/* <Gallery/> */}
      <LatestPics/>
      <FullScreenImage/>
      <LatestNews/>
      <Footer/>
    </div>
  )
}

export default page