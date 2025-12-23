"use client"
import React, { useEffect, useState } from 'react'
import ServiceCard from '../global/ServiceCard'

const OurServices = () => {
  const [services, setServices] = useState([])

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/services')
        const data = await res.json()
        setServices(data.slice(0, 6)) // first 6 services
      } catch (error) {
        console.error('Error fetching services:', error)
      }
    }

    fetchServices()
  }, [])

  return (
    <section className="py-16 ">
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">Our Services</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service._id || service.name} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default OurServices
