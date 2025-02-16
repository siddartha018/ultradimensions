import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
// import Gallery from './components/carosel'
import LatestPics from './components/imgcarousel'

const page = () => {
  return (
    <div>
      <Navbar/>
      {/* <Gallery/> */}
      <LatestPics/>
      <Footer/>
    </div>
  )
}

export default page