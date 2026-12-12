import React from 'react'
import Hero from '../Components/ui/Hero'
import Blog from '../Components/ui/Blog'
import Gallery from '../Components/ui/Gallery'
import Cta from '../Components/ui/Cta'
import Form from '../Components/ui/Form'

function Home() {
  return (
    <div>
        <Hero/>
     <Blog/>
     <Gallery/>
    <Cta/>
    <Form/>
    </div>
  )
}

export default Home
