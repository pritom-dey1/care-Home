import React from 'react'
import about from '../../../public/about.png'
import Image from 'next/image'
import Checkbox from '../../../public/checkbox.png'

const About = () => {
  return (
    <section className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-12 items-center">
      
      {/* Image */}
      <div className="relative w-full flex justify-center h-full">
        <Image src={about} alt="About Us" className="w-[75%] h-auto"/>
      </div>

      {/* Text Content */}
      <div className="space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">About Us</h2>
        <p className="text-gray-600 text-lg">
          At CareEase, we provide trusted and professional caregivers for your family. 
          From child care to elderly support, our team ensures comfort, safety, and peace of mind.
        </p>

        {/* Features List */}
        <div className="space-y-3">
          <div className="flex items-start">
            <Image src={Checkbox} alt="Checkbox" className="w-6 h-6 mr-3 mt-1"/>
            <span className="text-gray-700">Certified and trained caregivers for all age groups.</span>
          </div>
          <div className="flex items-start">
            <Image src={Checkbox} alt="Checkbox" className="w-6 h-6 mr-3 mt-1"/>
            <span className="text-gray-700">Flexible scheduling to suit your family’s needs.</span>
          </div>
          <div className="flex items-start">
            <Image src={Checkbox} alt="Checkbox" className="w-6 h-6 mr-3 mt-1"/>
            <span className="text-gray-700">Trusted background checks and verified professionals.</span>
          </div>
          <div className="flex items-start">
            <Image src={Checkbox} alt="Checkbox" className="w-6 h-6 mr-3 mt-1"/>
            <span className="text-gray-700">Personalized care plans for each family member.</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
