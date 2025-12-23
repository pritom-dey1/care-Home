'use client'

import React from 'react'
import { useRouter } from 'next/navigation'

const page = () => {
  const router = useRouter()

  return (
    <div className="flex flex-col justify-center items-center h-screen text-center px-4">
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Please select a service from Service page
      </h2>
      <button
        onClick={() => router.push('/Services')}
        className="mt-2 px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition"
      >
        Go to Services
      </button>
    </div>
  )
}

export default page
