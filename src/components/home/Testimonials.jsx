'use client'

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import Image from 'next/image'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Mother",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      message: "CareEase helped me find a reliable babysitter. Highly recommended!",
    },
    {
      id: 2,
      name: "Michael Smith",
      role: "Father",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      message: "The elderly care service was excellent and very professional.",
    },
    {
      id: 3,
      name: "Emma Williams",
      role: "Parent",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      message: "Flexible scheduling and caring staff made my life so much easier!",
    },
    {
      id: 4,
      name: "David Brown",
      role: "Guardian",
      image: "https://randomuser.me/api/portraits/men/76.jpg",
      message: "I loved the personal attention and professional care for my family.",
    },
  ]

  return (
    <section className="py-16 bg-[#f3f4f6]">
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">What Our Clients Say</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
                <div className="w-20 h-20 relative mb-4">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    className="rounded-full object-cover"
                  />
                </div>
                <p className="text-gray-600 italic mb-4">"{t.message}"</p>
                <h3 className="text-lg font-semibold text-gray-800">{t.name}</h3>
                <span className="text-gray-500 text-sm">{t.role}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default Testimonials
