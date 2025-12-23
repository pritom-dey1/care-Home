'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import toast, { Toaster } from 'react-hot-toast'
import Image from 'next/image'

export default function BookingPage() {
  const { id } = useParams()
  const router = useRouter()
  const { data: session, status } = useSession()

  const [service, setService] = useState(null)
  const [duration, setDuration] = useState(1)
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(false)

  // Protect route
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(`/login?callbackUrl=/booking/${id}`)
    }
  }, [status, id, router])

  // Fetch service
  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await fetch('/api/services')
        const data = await res.json()
        const found = data.find(s => s._id === id)
        setService(found)
      } catch (err) {
        toast.error('Failed to load service')
        console.error(err)
      }
    }
    if (id) fetchService()
  }, [id])

  if (!service || status === 'loading') {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  const totalCost = duration * service.rate

  const handleBooking = async () => {
    if (!location) return toast.error('Please enter location')

    setLoading(true)

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: service._id,
          serviceName: service.name,
          duration,
          location,
          totalCost,
        }),
      })

      const data = await res.json()

      if (data.success) {
        toast.success('Booking Confirmed! Invoice sent to your email.')
        router.push('/my-booking')
      } else {
        toast.error('Booking failed! Please try again.')
      }
    } catch (err) {
      toast.error('Something went wrong!')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 mt-5">
      {/* Toast Container */}
      <Toaster position="top-right" reverseOrder={false} />

      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
        Book Your Service: {service.name}
      </h1>

      <div className="grid md:grid-cols-2 gap-12">

        {/* LEFT: Service Image + Inputs */}
        <div className="space-y-8">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={service.image}
              alt={service.name}
              width={800}
              height={500}
              className="object-cover w-full h-64 md:h-80"
              priority
            />
          </div>

          <div className="space-y-6 p-6 rounded-xl shadow-lg border bg-white">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duration (hours)
              </label>
              <input
                type="number"
                min="1"
                value={duration}
                onChange={e => setDuration(Number(e.target.value))}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location / Address
              </label>
              <textarea
                rows="3"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="Division, District, City, Area, Address"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
        </div>

        {/* RIGHT: Booking Summary */}
        <div className="p-6 rounded-xl shadow-lg border bg-white flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">
              Booking Summary
            </h2>

            <p className="mb-2">
              <span className="font-medium text-gray-800">Service:</span> {service.name}
            </p>
            <p className="mb-2">
              <span className="font-medium text-gray-800">Description:</span> {service.description}
            </p>
            <p className="mb-2">
              <span className="font-medium text-gray-800">Rate:</span> ${service.rate} / hour
            </p>
            <p className="mb-4">
              <span className="font-medium text-gray-800">Duration:</span> {duration} hour(s)
            </p>

            <hr className="my-4" />

            <p className="text-2xl font-bold text-green-600">
              Total Cost: ${totalCost}
            </p>
          </div>

          <button
            onClick={handleBooking}
            disabled={loading}
            className="w-full mt-6 py-3 rounded-lg bg-gradient-to-r from-green-500 to-green-700 text-white font-semibold hover:from-green-600 hover:to-green-800 transition disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Confirm Booking'}
          </button>
        </div>
      </div>
    </div>
  )
}
