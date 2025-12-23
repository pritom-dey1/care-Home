'use client';

import Image from 'next/image';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import logo from '../../../public/logo.png';
const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Section */}
        <div>
         <Image src={logo} alt="Care Home Logo" className="w-32 h-auto mb-4"/>
          <p className="mt-4 text-gray-600">
            Care.xyz provides trusted and reliable care services for children, elderly, and special needs family members. 
            Book professional caretakers easily and securely from the comfort of your home.
          </p>
          <div className="flex gap-4 mt-4 text-gray-600">
            <a href="#"><FaFacebookF size={20} /></a>
            <a href="#"><FaTwitter size={20} /></a>
            <a href="#"><FaInstagram size={20} /></a>
            <a href="#"><FaLinkedinIn size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="ml-30">
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="/" className="hover:text-green-600">Home</a></li>
            <li><a href="/about" className="hover:text-green-600">About</a></li>
            <li><a href="/portfolio" className="hover:text-green-600">Portfolio</a></li>
            <li><a href="/services" className="hover:text-green-600">Services</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Legal</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="/terms" className="hover:text-green-600">Terms of Service</a></li>
            <li><a href="/privacy" className="hover:text-green-600">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="mt-12 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Care Home. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
