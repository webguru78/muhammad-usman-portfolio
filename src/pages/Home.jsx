import React from 'react'
import { Navbar } from '../components/Navbar'
import Hero from '../components/Hero'
import TextSlider from '../Home/TextSlider'
import { About } from '../Home/About'

export const Home = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <TextSlider/>
        <About/>
       
    </div>
  )
}
