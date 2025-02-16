import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import ApplyForm from './components/applyform'
import LatestNews from '@/components/news'

const page = () => {
  return (
    <div>
      <Navbar/>
      <ApplyForm/>
      <LatestNews/>
      <Footer/>
    </div>
  )
}

export default page