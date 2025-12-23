'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import aboutHero from '../../../public/abouthero.png'
import ServiceCard from '@/components/global/ServiceCard'

export default function Page() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true)
        const res = await fetch('/api/services')
        const data = await res.json()
        setServices(data)
      } catch (err) {
        console.error('Failed to load services', err)
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      {/* Hero Section */}
      <div className="relative">
        <Image
          src={aboutHero}
          alt="About Hero"
          className="w-full h-96 object-cover"
          priority
        />
        <h1 className="text-5xl font-bold text-white text-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          Our Services
        </h1>
      </div>

      {/* Search */}
      <div className="max-w-7xl mx-auto px-4 mt-10">
        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          /* Spinner */
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredServices.length === 0 ? (
          <p className="text-center text-gray-500">
            No services found
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredServices.map(service => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
