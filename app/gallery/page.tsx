import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import Gallery from './components/carosel'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Gallery/>
      <Footer/>
    </div>
  )
}

export default page