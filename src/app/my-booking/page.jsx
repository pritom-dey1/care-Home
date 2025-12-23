'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

export default function MyBookingsPage() {
  const router = useRouter()
  const { data: session, status } = useSession()

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  /* 🔐 Protect route */
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login?callbackUrl=/my-bookings')
    }
  }, [status, router])

  /* 📦 Fetch bookings */
  useEffect(() => {
    if (status !== 'authenticated') return

    const fetchBookings = async () => {
      try {
        const res = await fetch('/api/bookings/me')
        const data = await res.json()
        setBookings(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [status])

  /* 🔄 Cancel booking */
  const handleCancel = async (id) => {
    const confirmCancel = false //window.confirm('Are you sure you want to cancel this booking?')
    if (confirmCancel) return

    const res = await fetch('/api/booking/cancel', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })

    const data = await res.json()

    if (data.success) {
      setBookings(prev =>
        prev.map(b =>
          b._id === id ? { ...b, status: 'Cancelled' } : b
        )
      )
    } else {
      alert('Failed to cancel booking')
    }
  }

  /* ---------- STATES ---------- */
  if (status === 'loading' || loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (bookings.length === 0) {
    return (
      <div className="text-center flex justify-center items-center flex-col min-h-screen">
        <h2 className="text-2xl font-semibold text-gray-700">
          No bookings found
        </h2>
        <p className="text-gray-500 mt-2">
          You haven’t booked any service yet.
        </p>
      </div>
    )
  }

  /* ---------- UI ---------- */
  return (
    <div className="max-w-6xl mt-5 mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        My Bookings
      </h1>

      <div className="grid gap-6">
        {bookings.map(booking => (
          <div
            key={booking._id}
            className="p-6 border rounded-xl bg-white shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            {/* LEFT */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                {booking.serviceName}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Duration: {booking.duration} hour(s)
              </p>

              <p className="text-sm text-gray-500">
                Location: {booking.location}
              </p>

              <p className="text-sm text-gray-500">
                Booked on:{' '}
                {new Date(booking.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col items-start md:items-end gap-2">
              <p className="text-lg font-bold text-green-600">
                ${booking.totalCost}
              </p>

              <span
                className={`px-4 py-1 rounded-full text-sm font-medium
                  ${
                    booking.status === 'Pending'
                      ? 'bg-yellow-100 text-yellow-700'
                      : booking.status === 'Confirmed'
                      ? 'bg-blue-100 text-blue-700'
                      : booking.status === 'Completed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }
                `}
              >
                {booking.status}
              </span>

              {/* ❌ Cancel Button */}
              {booking.status === 'Pending' && (
                <button
                  onClick={() => handleCancel(booking._id)}
                  className="mt-2 px-4 py-1 rounded-md text-sm font-medium text-red-600 border border-red-300 hover:bg-red-50 transition"
                >
                  Cancel Booking
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
