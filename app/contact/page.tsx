import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import ContactPage from './components/contactform'
import LatestNews from '@/components/news'


const page = () => {
  return (
    <div>
      <Navbar/>
      <ContactPage/>
      <LatestNews/>
      <Footer/>
    </div>
  )
}

export default page