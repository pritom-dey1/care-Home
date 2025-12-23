import React from 'react'
import hero from '../../../public/hero.png'
import Image from 'next/image'
import Link from 'next/link'

const Hero = () => {
  return (
    <section className="relative w-full h-screen">
      
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={hero}
          alt="Hero Image"
          className="w-full h-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full max-w-337.5 mx-auto px-6 md:px-12">
        <div className=" text-white space-y-2">
          <h1 className="text-4xl md:text-6xl font-bold ">
            Stay Comfortably <br /> Like Your Home
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Reliable care for your children, elderly, and family members, right at your home. Hassle-free booking and trusted caretakers..
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 rounded-md text-white font-semibold bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
