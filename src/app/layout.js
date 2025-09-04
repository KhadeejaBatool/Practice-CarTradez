import "./globals.css";
import Navbar from "@/components/NavBar";

export const metadata = {
  title: "Car Tradez",
  description: "Buy and sell cars easily",
  

};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        {/* Main content */}
        <main className="flex-grow">{children}</main>

    {/* Footer */}
<footer className="bg-white text-black mt-12">
  <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 md:divide-x md:divide-gray-200">
    
    {/* Brand with Logo */}
   {/* Brand with Logo */}
<div className="flex justify-center md:justify-start items-center md:pr-4">
  <img 
    src="/logo.png"   // <-- replace with your logo path
    alt="Car Tradez Logo" 
    className="h-20 w-auto"   // medium size logo
  />


        {/* <h4 className="text-xl font-semibold">Car Tradez</h4> */}
      
      {/* <p className="text-sm leading-relaxed text-gray-600">
        Your trusted platform to buy and sell used cars safely and easily.
      </p> */}
    </div>

    {/* Quick Links */}
    <div className="md:px-6">
      <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
      <ul className="space-y-2">
        <li>
          <a href="/" className="transition-colors duration-300 hover:text-[#E8303A]">
            Home
          </a>
        </li>
        <li>
          <a href="/buy" className="transition-colors duration-300 hover:text-[#E8303A]">
            Buy
          </a>
        </li>
        <li>
          <a href="/form" className="transition-colors duration-300 hover:text-[#E8303A]">
            Sell
          </a>
        </li>
        <li>
          <a href="/contact" className="transition-colors duration-300 hover:text-[#E8303A]">
            Contact
          </a>
        </li>
      </ul>
    </div>

    {/* Contact */}
    <div className="md:px-6">
      <h4 className="text-lg font-semibold mb-4">Contact</h4>
      <p className="text-sm text-gray-600">123 Main Street, Karachi, Pakistan</p>
      <p className="text-sm text-gray-600 mt-2">Email: info@cartradez.com</p>
      <p className="text-sm text-gray-600 mt-2">Phone: +92 300 1234567</p>
    </div>

    {/* Social */}
    <div className="md:pl-6">
      <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
      <div className="flex gap-4 text-sm">
        <a href="#" className="transition-colors duration-300 hover:text-[#E8303A]">Facebook</a>
        <a href="#" className="transition-colors duration-300 hover:text-[#E8303A]">Twitter</a>
        <a href="#" className="transition-colors duration-300 hover:text-[#E8303A]">Instagram</a>
        <a href="#" className="transition-colors duration-300 hover:text-[#E8303A]">LinkedIn</a>
      </div>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="bg-gray-900 text-gray-400 text-center py-4 text-sm">
    © {new Date().getFullYear()} Car Tradez. All rights reserved.
  </div>
</footer>

      </body>
    </html>
  );
}
