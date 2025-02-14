import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import Certificates from './components/certificates'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Certificates/>
      <Footer/>
    </div>
  )
}

export default page