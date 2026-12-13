import React from 'react'
import Hero from '../Components/ui/Hero'
import Blog from '../Components/ui/Blog'
import Gallery from '../Components/ui/Gallery'
import Cta from '../Components/ui/Cta'
import Form from '../Components/ui/Form'
import Parallax from '../Components/ui/Parallax'

function Home() {
  return (
    // overflow-x-hidden stops the moving sections from causing a sideways scrollbar
    <div style={{ overflowX: 'hidden' }}>
      <Parallax speed={0.2}>
        <Hero />
      </Parallax>

      <Parallax speed={0.08}>
        <Blog />
      </Parallax>

      <Parallax speed={0.12}>
        <Gallery />
      </Parallax>

      <Parallax speed={0.08}>
        <Cta />
      </Parallax>

      {/* The form stays still so it is easy to read and fill in */}
      <Form />
    </div>
  )
}

export default Home
