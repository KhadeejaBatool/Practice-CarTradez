"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AuthModal from "@/components/authModal";

export default function Navbar() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authType, setAuthType] = useState("signin");
  const [user, setUser] = useState(null);

  return (
    <>
      <nav className="flex justify-between items-center px-6 py-3 md:px-8 md:py-4 bg-white shadow-md sticky top-0 z-50">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/Logo.png"
            alt="Car Tradez Logo"
            width={70}
            height={30}
            className="object-contain"
          />
        </Link>

        {/* Navigation */}
        <ul className="hidden md:flex gap-6 items-center font-medium text-gray-700">
          {/* Cars for Sale */}
          <li className="relative group">
            <button className="hover:text-[#E8303A] transition-colors">
              Cars for Sale
            </button>
            <ul className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 
                opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                transition-all duration-300 ease-in-out delay-150">
              <li><Link href="/browse-used" className="block px-4 py-2 hover:bg-gray-100">Browse Used</Link></li>
              <li><Link href="/sell-vehicle" className="block px-4 py-2 hover:bg-gray-100">Sell Vehicle</Link></li>
              <li><Link href="/price-calculator" className="block px-4 py-2 hover:bg-gray-100">Price Calculator</Link></li>
              <li><Link href="/verified" className="block px-4 py-2 hover:bg-gray-100">Verified Listings</Link></li>
              <li><Link href="/auctions" className="block px-4 py-2 hover:bg-gray-100">Auctions</Link></li>
              <li><Link href="/city-filters" className="block px-4 py-2 hover:bg-gray-100">City Filters</Link></li>
            </ul>
          </li>

          {/* Trucks for Sale */}
          <li className="relative group">
            <button className="hover:text-[#E8303A] transition-colors">
              Trucks for Sale
            </button>
            <ul className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 
                opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                transition-all duration-300 ease-in-out delay-150">
              <li><Link href="/browse-trucks" className="block px-4 py-2 hover:bg-gray-100">Browse Trucks</Link></li>
              <li><Link href="/sell-truck" className="block px-4 py-2 hover:bg-gray-100">Sell Truck</Link></li>
              <li><Link href="/truck-calculator" className="block px-4 py-2 hover:bg-gray-100">Price Calculator</Link></li>
              <li><Link href="/auctions" className="block px-4 py-2 hover:bg-gray-100">Auctions</Link></li>
            </ul>
          </li>

          {/* New Vehicles */}
          <li className="relative group">
            <button className="hover:text-[#E8303A] transition-colors">
              New Vehicles
            </button>
            <ul className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 
                opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                transition-all duration-300 ease-in-out delay-150">
              <li><Link href="/browse-new" className="block px-4 py-2 hover:bg-gray-100">Browse New</Link></li>
              <li><Link href="/comparisons" className="block px-4 py-2 hover:bg-gray-100">Model Comparisons</Link></li>
              <li><Link href="/reviews" className="block px-4 py-2 hover:bg-gray-100">Reviews</Link></li>
              <li><Link href="/dealers" className="block px-4 py-2 hover:bg-gray-100">Dealer Locations</Link></li>
            </ul>
          </li>

          {/* Resources */}
          <li className="relative group">
            <button className="hover:text-[#E8303A] transition-colors">
              Resources
            </button>
            <ul className="absolute left-0 mt-2 w-52 bg-white shadow-lg rounded-md py-2 
                opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                transition-all duration-300 ease-in-out delay-150">
              <li><Link href="/price-calculator" className="block px-4 py-2 hover:bg-gray-100">Price Calculator</Link></li>
              <li><Link href="/updates" className="block px-4 py-2 hover:bg-gray-100">Updates</Link></li>
              <li><Link href="/news" className="block px-4 py-2 hover:bg-gray-100">Latest News</Link></li>
              <li><Link href="/featured-reviews" className="block px-4 py-2 hover:bg-gray-100">Featured Reviews</Link></li>
              <li><Link href="/expert-opinions" className="block px-4 py-2 hover:bg-gray-100">Expert Opinions</Link></li>
            </ul>
          </li>

          {/* Tools */}
          <li className="relative group">
            <button className="hover:text-[#E8303A] transition-colors">
              Tools
            </button>
            <ul className="absolute left-0 mt-2 w-56 bg-white shadow-lg rounded-md py-2 
                opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                transition-all duration-300 ease-in-out delay-150">
              <li><Link href="/car-financing" className="block px-4 py-2 hover:bg-gray-100">Car Financing</Link></li>
              <li><Link href="/insurance-quotes" className="block px-4 py-2 hover:bg-gray-100">Insurance Quotes</Link></li>
              <li><Link href="/ownership-transfer" className="block px-4 py-2 hover:bg-gray-100">Ownership Transfer</Link></li>
              <li><Link href="/tracker" className="block px-4 py-2 hover:bg-gray-100">Tracker</Link></li>
              <li><Link href="/import-info" className="block px-4 py-2 hover:bg-gray-100">Import Info</Link></li>
              <li><Link href="/inspection" className="block px-4 py-2 hover:bg-gray-100">Inspection Services</Link></li>
            </ul>
          </li>

          {/* Events */}
          <li className="hover:text-[#E8303A] transition-colors">
            <Link href="/events">Events & Shows</Link>
          </li>

           <li className="hover:text-[#E8303A] transition-colors">
            <Link href="/events">About Us</Link>
          </li>

          {/* Post an Ad */}
          <li className="relative group">
            <Link href="/postAd" className="inline-block">
              <button className="px-4 py-2 bg-[#E8303A] text-white rounded-xl hover:bg-red-600 transition-colors shadow-md">
                Post an Ad
              </button>
            </Link>
            <ul className="absolute left-0 mt-2 w-52 bg-white text-gray-800 shadow-lg rounded-md 
                opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                transition-all duration-300 ease-in-out delay-150">
              <li><Link href="/form?type=car" className="block px-4 py-2 hover:bg-gray-100">🚗 Sell Car</Link></li>
              <li><Link href="/form?type=bike" className="block px-4 py-2 hover:bg-gray-100">🏍️ Sell Bike</Link></li>
              <li><Link href="/form?type=accessory" className="block px-4 py-2 hover:bg-gray-100">🎒 Sell Accessory</Link></li>
            </ul>
          </li>
        </ul>
      </nav>

      {/* Auth Modal */}
      {isAuthOpen && (
        <AuthModal
          type={authType}
          onClose={() => setIsAuthOpen(false)}
          onLogin={(userData) => {
            setUser(userData);
            setIsAuthOpen(false);
          }}
        />
      )}
    </>
  );
}
