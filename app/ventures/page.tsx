import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import VentureList from './components/ventureList'

const page = () => {
  return (
    <div>
      <Navbar/>
      <VentureList/>
      <Footer/>
    </div>
  )
}

export default page