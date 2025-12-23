'use client'

import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <h1 className="text-6xl font-bold text-red-600 mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mb-6">
        Oops! Page Not Found
      </h2>
      <p className="text-gray-600 mb-8 text-center">
        The page you are looking for does not exist or might have been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition"
      >
        Go Back Home
      </Link>
    </div>
  )
}
