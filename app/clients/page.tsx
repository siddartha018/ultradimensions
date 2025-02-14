import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import ClientCarousel from './components/clientcarousel'

const page = () => {
  return (
    <div>
      <Navbar/>
      <ClientCarousel/>
      <Footer/>
    </div>
  )
}

export default page