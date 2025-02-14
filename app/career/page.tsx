import Footer from '@/components/footer'
import Navbar from '@/components/navbar'
import React from 'react'
import ApplyForm from './components/applyform'

const page = () => {
  return (
    <div>
      <Navbar/>
      <ApplyForm/>
      <Footer/>
    </div>
  )
}

export default page