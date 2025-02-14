import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import Companies from './components/comps'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Companies/>
      <Footer/>
    </div>
  )
}

export default page