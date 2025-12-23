'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Image from 'next/image'

export default function ServiceDetails() {
  const { id } = useParams()
  const router = useRouter()
  const { data: session, status } = useSession()

  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)
  const [hasBooked, setHasBooked] = useState(false)
  const [bookingsLoading, setBookingsLoading] = useState(true)

  // Fetch service data
  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await fetch('/api/services')
        const data = await res.json()
        const singleService = data.find(item => item._id === id)
        setService(singleService)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchService()
  }, [id])

  // Check if user already booked this service
  useEffect(() => {
    if (status !== 'authenticated') {
      setBookingsLoading(false)
      return
    }

    const fetchBookings = async () => {
      try {
        const res = await fetch('/api/bookings/me')
        const data = await res.json()
        const booked = data.some(b => b.serviceId === id)
        setHasBooked(booked)
      } catch (err) {
        console.error(err)
      } finally {
        setBookingsLoading(false)
      }
    }

    fetchBookings()
  }, [status, id])

  const handleBooking = () => {
    if (!service) return
    if (status === 'loading') return

    if (session) {
      router.push(`/booking/${service._id}`)
    } else {
      router.push(`/login?callbackUrl=/booking/${service._id}`)
    }
  }

  /* ---------- LOADING ---------- */
  if (loading || bookingsLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!service) {
    return (
      <p className="text-center mt-20 text-gray-500">
        Service not found
      </p>
    )
  }

  /* ---------- UI ---------- */
  return (
    <div className="max-w-6xl mt-10 mx-auto px-4 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* IMAGE */}
        <Image
          src={service.image}
          alt={service.name}
          width={800}
          height={600}
          className="rounded-2xl object-cover shadow-lg"
          priority
        />

        {/* CONTENT */}
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            {service.name}
          </h1>

          <p className="text-gray-600 mt-4">
            {service.description}
          </p>

          <div className="mt-6 p-6 rounded-xl border bg-gray-50">
            <p className="text-lg text-gray-500">Starting from</p>
            <p className="text-3xl font-bold text-green-600">
              ${service.rate} / hour
            </p>
          </div>

          {/* BOOK BUTTON */}
          <button
            onClick={handleBooking}
            disabled={hasBooked}
            className={`mt-8 px-10 py-3 rounded-lg text-white font-semibold text-lg transition
              ${hasBooked
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800'}
            `}
          >
            {hasBooked ? 'Already Booked' : 'Book This Service'}
          </button>
        </div>
      </div>
    </div>
  )
}
