import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import AboutUs from './components/midpart'
import TopPart from './components/toppart'
import CmdMessage from './components/cmdmessage'
import LowerPart from './components/lowerpart'

const page = () => {
  return (
    <div>
      <Navbar/>
      <TopPart/>
      <AboutUs/>
      <CmdMessage/>
      <LowerPart/>
      <Footer/>
    </div>
  )
}

export default page