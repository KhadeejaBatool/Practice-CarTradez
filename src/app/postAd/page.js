export default function PostAd() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue- via-white to-purple-100 flex flex-col items-center justify-start px-6 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-1">
          Sell Your Car Online in Zambia Instantly!
        </h1>
        <p className="text-gray-600 mt-2">Choose how you want to sell, then pick your ad package.</p>
      </div>

      {/* Selling Method Cards */}
      <section className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
        {/* Sell It Myself */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-2xl transition cursor-pointer">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-semibold">Sell It Myself</h2>
            <span className="px-2 py-1 text-xs rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Fast</span>
          </div>
          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✅ Post an ad in ~2 minutes</li>
            <li>✅ Reach serious buyers</li>
            <li>✅ Chat & negotiate directly</li>
          </ul>
          <button className="w-full py-2 bg-[#414279] text-white rounded-xl hover:bg-[#303058]">
            Post your Ad
          </button>
        </div>

        {/* Sell It For Me */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-2xl transition cursor-pointer">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-semibold">Sell It For Me</h2>
            <span className="px-2 py-1 text-xs rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">Managed</span>
          </div>
          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✅ Hassle‑free selling with our agent</li>
            <li>✅ Free inspection & pro photos</li>
            <li>✅ Featured ad placement included</li>
            <li className="text-sm text-gray-500">* Available in select cities</li>
          </ul>
          <button className="w-full py-2 bg-[#414279] text-white rounded-xl hover:bg-[#303058]">
            Help me sell my car
          </button>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full max-w-5xl my-10 flex items-center">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="px-4 text-xs uppercase tracking-widest text-gray-400">Then pick a package</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* Packages */}
      <section className="w-full max-w-5xl">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Paid / Featured */}
          <div className="relative bg-white rounded-2xl shadow-lg border border-amber-200 hover:shadow-xl transition p-6">
            <div className="absolute -top-3 left-6 px-3 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 border border-amber-300">Most Visible</div>
            <h3 className="text-xl font-bold mb-1">Paid — Featured</h3>
            <p className="text-sm text-gray-600 mb-4">Maximum reach with homepage & top‑of‑list exposure.</p>
            <ul className="text-gray-700 space-y-2 text-sm mb-5">
              <li>⭐ Top placement + Featured badge</li>
              <li>⭐ 25 photos + 1 video</li>
              <li>⭐ Auto‑bump every 72 hours</li>
              <li>⭐ Priority verification & support</li>
              <li>⭐ 60‑day duration</li>
            </ul>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-2xl font-bold">ZMW —</span>
              <span className="text-xs text-gray-500">(Set in Pricing)</span>
            </div>
            <button className="w-full py-2.5 rounded-xl bg-gray-900 text-white hover:bg-black">Continue with Paid</button>
          </div>

          {/* Non‑Paid — Quick Sell */}
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-200 hover:shadow-xl transition p-6">
            <h3 className="text-xl font-bold mb-1">Non‑Paid — Quick Sell</h3>
            <p className="text-sm text-gray-600 mb-4">Free post with smart pricing boost for faster sale.</p>
            <ul className="text-gray-700 space-y-2 text-sm mb-5">
              <li>⚡ Quick Sell badge (with smart price)</li>
              <li>⚡ Periodic micro‑boosts in free list</li>
              <li>⚡ Price‑drop alerts to watchers</li>
              <li>📸 Up to 12 photos</li>
              <li>📅 30‑day duration</li>
            </ul>
            <div className="flex items-center gap-2 text-emerald-700 font-semibold mb-4">
              <span>Free</span>
              <span className="text-xs bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">Best for speed</span>
            </div>
            <button className="w-full py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">Choose Quick Sell</button>
          </div>

          {/* Non‑Paid — Average */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition p-6">
            <h3 className="text-xl font-bold mb-1">Non‑Paid — Average</h3>
            <p className="text-sm text-gray-600 mb-4">Standard free listing with chronological sorting.</p>
            <ul className="text-gray-700 space-y-2 text-sm mb-5">
              <li>📄 Basic listing, normal visibility</li>
              <li>📸 Up to 8 photos</li>
              <li>🧾 Basic verification</li>
              <li>📅 30‑day duration</li>
            </ul>
            <div className="text-gray-700 font-semibold mb-4">Free</div>
            <button className="w-full py-2.5 rounded-xl bg-gray-800 text-white hover:bg-gray-900">Choose Average</button>
          </div>
        </div>

        {/* Comparison helper */}
        <div className="mt-8 text-xs text-gray-600 text-center">
          <p>
            Quick tip: <span className="font-semibold">Quick Sell</span> activates when your asking price is within our recommended range.
            You can always upgrade to <span className="font-semibold">Paid — Featured</span> later for more views.
          </p>
        </div>
      </section>

      {/* Legal */}
      <p className="text-xs text-gray-500 mt-10 text-center max-w-lg">
        * By continuing, you agree to our <a className="underline" href="#">Terms of Service</a> and <a className="underline" href="#">Privacy Policy</a>.
      </p>
    </main>
  );
}
