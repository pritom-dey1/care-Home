import About from '@/components/home/About'
import Hero from '@/components/home/Hero'
import OurServices from '@/components/home/OurServices'
import Testimonials from '@/components/home/Testimonials'
import React from 'react'

export const metadata= {
  title: "Care Home | Home",
  description: "Book services and manage your bookings easily with Festivio",
};


const page = () => {
  return (
    <div>
        <Hero></Hero>
        <About></About>
        <OurServices></OurServices>
        <Testimonials></Testimonials>
    </div>
  )
}

export default page