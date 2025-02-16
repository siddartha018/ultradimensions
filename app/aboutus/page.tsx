import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'

import TopPart from './components/toppart'
import CmdMessage from './components/cmdmessage'

import ArticleGrid from './components/cards'

const page = () => {
  return (
    <div>
      <Navbar/>
      <TopPart/>
      {/* <AboutUs/> */}
      <ArticleGrid/>
      
      {/* <LowerPart/> */}
      <CmdMessage/>
      <Footer/>
    </div>
  )
}

export default page