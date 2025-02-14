import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import CProjects from '../components/cprojs'

const page = () => {
  return (
    <div>
        <Navbar/>
        <CProjects/>
        <Footer/>
    </div>
  )
}

export default page