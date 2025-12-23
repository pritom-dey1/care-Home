import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const ServiceCard = ({ service }) => {
  return (
    <div className="bg-gray-50 shadow-md rounded-lg overflow-hidden hover:shadow-xl transition p-4 flex flex-col">
      
      <div className="w-full h-48 relative">
        <Image
          src={service.image}
          alt={service.name}
          layout="fill"
          objectFit="cover"
          className="rounded-md"
        />
      </div>

      <h3 className="text-xl font-semibold mt-4 text-gray-800">{service.name}</h3>
      <p className="text-gray-600 mt-2 flex-1">{service.description}</p>

      {/* Rate + Button Row */}
      <div className="flex items-center justify-between mt-4">
        <p className="text-green-600 font-bold">${service.rate}/hr</p>
        <Link
          href={`Services/${service._id || service.name}`}
          className="px-4 py-2 rounded-md bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold hover:from-green-500 hover:to-green-700 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}

export default ServiceCard
