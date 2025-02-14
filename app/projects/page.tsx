import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import Projects from './components/projs'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Projects/>
      <Footer/>
    </div>
  )
}

export default page