import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import Certificates from './components/certificates'
import LowerPart from '../aboutus/components/lowerpart'
import LatestPics from '../gallery/components/imgcarousel'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Certificates/>
      <LatestPics/>
      <LowerPart/>
      <Footer/>
    </div>
  )
}

export default page