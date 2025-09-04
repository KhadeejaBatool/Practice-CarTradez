"use client";
import { useState } from "react";
import { FaGoogle, FaFacebookF, FaEnvelope } from "react-icons/fa";

export default function AuthModal({ type, onClose, onLogin }) {
  const [phone, setPhone] = useState("");

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      onClick={onClose}
    >
      {/* Transparent background */}
      <div className="absolute inset-0 bg-gray-800/30 backdrop-blur-sm"></div>

      {/* Modal */}
      <div
        className="relative bg-white rounded-xl p-8 w-[400px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
          onClick={onClose}
        >
          ✖
        </button>

        {/* Illustration */}
        <div className="flex justify-center mb-4">
          <img src="/auth-illustration.png" alt="auth" className="h-24" />
        </div>

        {/* Title + Description */}
        <h2 className="text-xl font-bold text-center mb-2">
          {type === "signin" ? "Safely Connect with Buyers" : "Join CarTradez"}
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          You can connect with thousands of buyers and quick search
        </p>

        {/* Input */}
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter mobile number"
          className="w-full border rounded-md px-3 py-2 mb-2 text-sm focus:ring-2 focus:ring-blue-500"
        />
        {phone.length < 10 && phone.length > 0 && (
          <p className="text-xs text-red-500 mb-2">Please enter a valid mobile number</p>
        )}

        <button className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 mb-4">
          Continue with Mobile Number
        </button>

        {/* Divider */}
        <div className="flex items-center mb-4">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-sm text-gray-500">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Social logins */}
        <div className="space-y-2">
          <button className="w-full flex items-center justify-center border rounded-md py-2 hover:bg-gray-50">
            <FaGoogle className="mr-2 text-red-500" /> Continue with Google
          </button>
          <button className="w-full flex items-center justify-center border rounded-md py-2 hover:bg-gray-50">
            <FaFacebookF className="mr-2 text-blue-600" /> Continue with Facebook
          </button>
          <button className="w-full flex items-center justify-center border rounded-md py-2 hover:bg-gray-50">
            <FaEnvelope className="mr-2 text-gray-600" /> Continue with Email
          </button>
        </div>

        {/* Terms */}
        <p className="text-xs text-center text-gray-500 mt-4">
          By continuing you agree to our{" "}
          <a href="/terms" className="underline">
            Terms of Service
          </a>{" "}
          &{" "}
          <a href="/privacy" className="underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
}
