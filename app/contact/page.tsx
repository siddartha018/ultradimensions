import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import ContactPage from './components/contactform'

const page = () => {
  return (
    <div>
      <Navbar/>
      <ContactPage/>
      <Footer/>
    </div>
  )
}

export default page