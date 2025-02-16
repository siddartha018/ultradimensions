import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import Vision from './components/vision'


const page = () => {
  return (
    <div>
      <Navbar/>
      <Vision/>
      <Footer/>
    </div>
  )
}

export default page