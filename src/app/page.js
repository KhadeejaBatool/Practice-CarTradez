// src/app/page.js (or Home.js depending on your structure)

import Link from "next/link";
import { Montserrat } from "next/font/google";
import LandingSections from "@/components/landingSection";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center mt-6 px-4 text-center">
        <h2
          className={`text-3xl md:text-4xl font-bold text-[#414279]  ${montserrat.className}`}
        >
          Find Your Dream Car
        </h2>
       

        {/* Search Bar */}
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-3 flex flex-col md:flex-row gap-2">
          <select className="flex-1 px-3 py-2 border rounded-md text-gray-700 text-sm focus:ring-2 focus:ring-green-400">
            <option>Brand</option>
            <option>Toyota</option>
            <option>Honda</option>
            <option>Kia</option>
          </select>

          <select className="flex-1 px-3 py-2 border rounded-md text-gray-700 text-sm focus:ring-2 focus:ring-green-400">
            <option>Model</option>
            <option>Corolla</option>
            <option>Civic</option>
            <option>Sportage</option>
          </select>

          <select className="flex-1 px-3 py-2 border rounded-md text-gray-700 text-sm focus:ring-2 focus:ring-green-400">
            <option>Price Range</option>
            <option>$10,000 - $20,000</option>
            <option>$20,000 - $30,000</option>
            <option>$30,000+</option>
          </select>

          <button className="px-6 py-2 bg-[#414279] text-sm text-white font-semibold rounded-md hover:bg-[#28284c] transition">
            Search
          </button>
        </div>

        {/* Call to Action (Optional) */}
        {/*
        <div className="mt-12 flex flex-col md:flex-row gap-4">
          <Link
            href="/form"
            className="px-8 py-4 bg-[#E8303A] text-white font-semibold rounded-full hover:bg-[#bd161e] transition-colors text-lg"
          >
            Sell Your Car
          </Link>
          <Link
            href="/buy"
            className="px-8 py-4 bg-gray-200 text-gray-800 font-semibold rounded-full hover:bg-gray-300 transition-colors text-lg"
          >
            Browse Cars
          </Link>
        </div>
        */}
      </section>

      {/* Categories Section (Optional) */}
     

      {/* Landing Sections */}
      <section className="-mt-2 px-6">
        <LandingSections />
      </section>

       
 <section className="mt-20 px-8">
  <h3 className="text-2xl font-bold text-gray-800 mb-6">Browse by Cars</h3>

  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
    {/* Toyota */}
    <div className="flex flex-col items-center p-3 bg-white rounded-xl shadow hover:shadow-md transition">
      <img src="/logos/toyo.png" alt="Toyota" className="h-10 mb-1" />
      <p className="text-gray-700 text-sm font-medium">Toyota</p>
    </div>

    {/* Honda */}
    <div className="flex flex-col items-center p-3 bg-white rounded-xl shadow hover:shadow-md transition">
      <img src="/logos/honda.jpg" alt="Honda" className="h-10 mb-1" />
      <p className="text-gray-700 text-sm font-medium">Honda</p>
    </div>

    {/* BMW */}
    <div className="flex flex-col items-center p-3 bg-white rounded-xl shadow hover:shadow-md transition">
      <img src="/logos/BMW.png" alt="BMW" className="h-10 mb-1" />
      <p className="text-gray-700 text-sm font-medium">BMW</p>
    </div>

    {/* Audi */}
    <div className="flex flex-col items-center p-3 bg-white rounded-xl shadow hover:shadow-md transition">
      <img src="/logos/audi.jpg" alt="Audi" className="h-10 mb-1" />
      <p className="text-gray-700 text-sm font-medium">Audi</p>
    </div>

    {/* Mercedes */}
    <div className="flex flex-col items-center p-3 bg-white rounded-xl shadow hover:shadow-md transition">
      <img src="/logos/mer.png" alt="Mercedes" className="h-10 mb-1" />
      <p className="text-gray-700 text-sm font-medium">Mercedes</p>
    </div>

    {/* Kia */}
    <div className="flex flex-col items-center p-3 bg-white rounded-xl shadow hover:shadow-md transition">
      <img src="/logos/kia.png" alt="Kia" className="h-10 mb-1" />
      <p className="text-gray-700 text-sm font-medium">Kia</p>
    </div>

    {/* Hyundai */}
    <div className="flex flex-col items-center p-3 bg-white rounded-xl shadow hover:shadow-md transition">
      <img src="/Logos/hyundai.png" alt="Hyundai" className="h-10 mb-1" />
      <p className="text-gray-700 text-sm font-medium">Hyundai</p>
    </div>

    {/* Nissan */}
    <div className="flex flex-col items-center p-3 bg-white rounded-xl shadow hover:shadow-md transition">
      <img src="/Logos/nissan.jpg" alt="Nissan" className="h-10 mb-1" />
      <p className="text-gray-700 text-sm font-medium">Nissan</p>
    </div>

    {/* Suzuki */}
    <div className="flex flex-col items-center p-3 bg-white rounded-xl shadow hover:shadow-md transition">
      <img src="/Logos/lexus.png" alt="Suzuki" className="h-10 mb-1" />
      <p className="text-gray-700 text-sm font-medium">Suzuki</p>
    </div>

    {/* Ford */}
    <div className="flex flex-col items-center p-3 bg-white rounded-xl shadow hover:shadow-md transition">
      <img src="/Logos/ford.png" alt="Ford" className="h-10 mb-1" />
      <p className="text-gray-700 text-sm font-medium">Ford</p>
    </div>
  </div>
</section>

     
    </main>
  );
}
