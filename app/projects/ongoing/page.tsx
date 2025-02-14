import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import OProjects from '../components/oprojs'

const page = () => {
  return (
    <div>
        <Navbar/>
        <OProjects/>
        <Footer/>
    </div>
  )
}

export default page