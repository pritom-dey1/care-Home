# Care Home – Baby Sitting & Elderly Care Service Platform

**Care Home** is a web application that provides trusted and reliable care services for children, elderly, and other family members. Users can easily find and hire caretakers for babysitting, elderly care, or special care at home. The platform aims to make caregiving easy, secure, and accessible for everyone.

---

## Table of Contents
- Features
- Pages & Routes
- Authentication
- Booking System
- Error Handling
- Challenges Implemented
- Environment Variables
- How to Run
- Deployment

---

## Features
- Responsive Design: Fully compatible with mobile, tablet, and desktop devices.
- User Authentication: Email & password login, Google social login.
- Dynamic Booking: Users can select duration, location (Division, District, City, Area), and address.
- Total Cost Calculation: Automatically calculates cost based on `duration × service charge`.
- Booking Status: Track booking status (Pending / Confirmed / Completed).
- My Booking Page: Users can view all their bookings and statuses.
- Services Overview: Baby Care, Elderly Service, Sick People Service.
- Service Detail Pages: Each service has a dedicated page with full details and a “Book Service” button.

---

## Pages & Routes
1. Homepage (`/`)
   - Banner / Slider with caregiving motivation.
   - About section explaining platform mission.
   - Services overview: Baby Care, Elderly Service, Sick People Service.
   - Testimonials / Success metrics.

2. Service Detail Page (`/service/:service_id`)
   - Detailed information about selected service.
   - "Book Service" button navigates to booking page or login.

3. Booking Page (`/booking/:service_id`) – Private Route
   - Steps for booking:
     1. Select duration (days/hours).
     2. Select location: Division, District, City, Area, Address.
     3. Show total cost dynamically.
     4. Confirm booking → status = Pending.

4. My Booking Page (`/my-bookings`) – Private Route
   - Show all bookings with: Service Name, Duration, Location, Total Cost, Status (Pending / Confirmed / Completed / Cancelled).
   - Buttons: View Details / Cancel Booking.

5. Authentication
   - Login Page: Email, Password.
   - Registration Page: NID No, Name, Email, Contact, Password (6+ chars, 1 uppercase, 1 lowercase), Redirect to Booking Page after registration.
   - ⚠️ Logged-in users are not redirected to login page on private route reload.

6. Error Page (404)
   - Show "Not Found" message with button to return home.

---

