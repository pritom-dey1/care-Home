"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { Menu, X } from "lucide-react";
import logo from "../../../public/logo.png";

const Navbar = () => {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="shrink-0">
            <Link href="/">
              <Image src={logo} alt="Logo" className="h-10 w-auto" />
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="nav-link">Home</Link>
            <Link href="/Services" className="nav-link">Services</Link>
            <Link href="/booking" className="nav-link">Bookings</Link>
            <Link href="/my-booking" className="nav-link">My Bookings</Link>
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:block relative">
            {status === "loading" ? null : session ? (
              <>
                <button
                  onClick={() => setOpen(!open)}
                  className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold"
                >
                  {session.user.name?.charAt(0).toUpperCase()}
                </button>

                {open && (
                  <div className="absolute right-0 mt-2 w-44 bg-white border rounded-md shadow-lg">
                    <div className="px-4 py-2 text-sm text-gray-700 border-b">
                      {session.user.name}
                    </div>
                    <button
                      onClick={() => signOut({ callbackUrl: "/login" })}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex space-x-2">
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-green-400 to-green-600"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-md border border-green-600 text-green-600"
                >
                  Signup
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Icons */}
          <div className="md:hidden flex items-center gap-3">
            {session && (
              <div className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                {session.user.name?.charAt(0).toUpperCase()}
              </div>
            )}

            <button onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-3">
            <Link href="/" onClick={() => setMobileOpen(false)} className="block nav-link">Home</Link>
            <Link href="/services" onClick={() => setMobileOpen(false)} className="block nav-link">Services</Link>
            <Link href="/booking" onClick={() => setMobileOpen(false)} className="block nav-link">Bookings</Link>
            <Link href="/my-booking" onClick={() => setMobileOpen(false)} className="block nav-link">My Bookings</Link>

            <hr />

            {session ? (
              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="w-full text-left text-red-600 font-semibold"
              >
                Logout
              </button>
            ) : (
              <div className="flex gap-3">
                <Link
                  href="/login"
                  className="flex-1 text-center px-4 py-2 rounded-md text-white bg-green-600"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="flex-1 text-center px-4 py-2 rounded-md border border-green-600 text-green-600"
                >
                  Signup
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        .nav-link {
          color: #374151;
          transition: color 0.2s;
        }
        .nav-link:hover {
          color: #16a34a;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
