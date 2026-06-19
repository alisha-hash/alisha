import Home from '@/components/Home'
import Nav from '@/components/Nav'
import About from '@/components/About'
import React from 'react'
import Project from '@/components/Project'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'


const page = () => {
  return (
    <div className="overflow-hidden">
      <Nav />
      <About />
      <Project />
      <Contact />
      <Footer />

    </div>
  )
}

export default page;