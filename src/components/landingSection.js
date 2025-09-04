// src/components/HeroSection.js

import Image from "next/image";

export default function HeroSection() {
  const priorityCars = [
    "/cars/car1.jpg",
    "/cars/car7.jpg",
    "/cars/car3.jpg",
    "/cars/car9.jpg",
    "/cars/car8.png",
    "/cars/car7.jpg",
  ];

  const quickCars = [
    "/cars/car4.jpg",
    "/cars/car2.jpg",
    "/cars/car2.jpg",
    "/cars/car2.jpg",
    "/cars/car2.jpg",
  ];

  return (
    <section className="w-full px-6 py-12 bg-gray-50">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* LEFT SIDE - Car Listings */}
        <div className="col-span-3 flex flex-col gap-10">
          {/* Priority Cars - Scroll Section */}
          <div>
            <h2 className="text-xl text-[#414279] font-bold mb-4">
              Premium Sellers
            </h2>
            <div className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2">
              {priorityCars.map((car, index) => (
                <div
                  key={index}
                  className="min-w-[220px] bg-white p-3 rounded-xl shadow hover:shadow-lg transition"
                >
                  <Image
                    src={car}
                    alt={`Car ${index + 1}`}
                    width={300}
                    height={140}
                    className="rounded-lg object-cover w-full h-[140px]"
                  />
                  <h3 className="font-semibold mt-2 text-sm">
                    Car Model {index + 1}
                  </h3>
                  <p className="text-gray-500 text-xs">Latest Listing</p>
                  <button className="mt-2 w-full py-2 bg-[#414279] hover:bg-[#19193c] transition text-white rounded-md text-xs">
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Sellers Section */}
          <div>
            <h3 className="text-xl font-bold text-[#414279] mb-5">
              Quick Sellers
            </h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-3">
              {/* Card 1 */}
              <div className="min-w-[200px] bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer snap-start">
                <img
                  src="/Su.png"
                  alt="Car"
                  className="w-full h-28 object-cover"
                />
                <div className="p-3">
                  <h4 className="text-xs font-semibold">Toyota Corolla 2018</h4>
                  <p className="text-gray-500 text-[11px]">Mileage: 50,000 km</p>
                  <p className="text-green-600 font-bold text-sm mt-1">
                    PKR 1,500,000
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="min-w-[200px] bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer snap-start">
                <img
                  src="/5.jpg"
                  alt="Car"
                  className="w-full h-28 object-cover"
                />
                <div className="p-3">
                  <h4 className="text-xs font-semibold">Honda Civic 2019</h4>
                  <p className="text-gray-500 text-[11px]">Mileage: 40,000 km</p>
                  <p className="text-green-600 font-bold text-sm mt-1">
                    PKR 2,200,000
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="min-w-[200px] bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer snap-start">
                <img
                  src="/7.jpg"
                  alt="Car"
                  className="w-full h-28 object-cover"
                />
                <div className="p-3">
                  <h4 className="text-xs font-semibold">Kia Sportage 2020</h4>
                  <p className="text-gray-500 text-[11px]">Mileage: 30,000 km</p>
                  <p className="text-green-600 font-bold text-sm mt-1">
                    PKR 4,000,000
                  </p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="min-w-[200px] bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer snap-start">
                <img
                  src="/cars/car3.jpg"
                  alt="Car"
                  className="w-full h-28 object-cover"
                />
                <div className="p-3">
                  <h4 className="text-xs font-semibold">Kia Sportage 2020</h4>
                  <p className="text-gray-500 text-[11px]">Mileage: 30,000 km</p>
                  <p className="text-green-600 font-bold text-sm mt-1">
                    PKR 4,000,000
                  </p>
                </div>
              </div>
              <div className="min-w-[200px] bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer snap-start">
                <img
                  src="/cars/car1.jpg"
                  alt="Car"
                  className="w-full h-28 object-cover"
                />
                <div className="p-3">
                  <h4 className="text-xs font-semibold">Kia Sportage 2020</h4>
                  <p className="text-gray-500 text-[11px]">Mileage: 30,000 km</p>
                  <p className="text-green-600 font-bold text-sm mt-1">
                    PKR 4,000,000
                  </p>
                </div>
              </div>
               <div className="min-w-[200px] bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer snap-start">
                <img
                  src="cars/car3.jpg"
                  alt="Car"
                  className="w-full h-28 object-cover"
                />
                <div className="p-3">
                  <h4 className="text-xs font-semibold">Kia Sportage 2020</h4>
                  <p className="text-gray-500 text-[11px]">Mileage: 30,000 km</p>
                  <p className="text-green-600 font-bold text-sm mt-1">
                    PKR 4,000,000
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* RIGHT SIDE - Sidebar */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-xl shadow p-5 flex flex-col gap-4">
            <h3 className="font-bold text-[#414279] text-lg">Manage by Car Tradez</h3>

            <div className="flex flex-col gap-4 mt-2">
              {/* First Card */}
              <div className="bg-white border rounded-xl p-3 flex flex-col gap-3 shadow-sm">
                <h4 className="font-semibold text-md">More for You</h4>

                {/* Toyota */}
                <div className="flex items-center justify-between border rounded-lg p-2">
                  <div className="flex items-center gap-3">
                    <img
                      src="/cars/car9.jpg"
                      alt="Toyota Corolla"
                      className="w-12 h-auto rounded"
                    />
                    <div>
                      <p className="font-medium">Toyota Corolla</p>
                      <p className="text-xs text-gray-500">
                        Reg. 2019 - Rs. 2,150,000
                      </p>
                    </div>
                  </div>
                  <button className="bg-gray-100 rounded-full px-2 py-1 text-sm hover:bg-gray-200">
                    +
                  </button>
                </div>

                {/* Honda */}
                <div className="flex items-center justify-between border rounded-lg p-2">
                  <div className="flex items-center gap-3">
                    <img
                      src="/cars/car2.jpg"
                      alt="Honda Civic"
                      className="w-12 h-auto rounded"
                    />
                    <div>
                      <p className="font-medium">Honda Civic</p>
                      <p className="text-xs text-gray-500">
                        Reg. 2021 - Rs. 3,100,000
                      </p>
                    </div>
                  </div>
                  <button className="bg-gray-100 rounded-full px-2 py-1 text-sm hover:bg-gray-200">
                    +
                  </button>
                </div>
              </div>

              {/* Second Card */}
              {/* <div className="bg-white border rounded-xl p-3 flex flex-col gap-3 shadow-sm">
                <h4 className="font-semibold text-md">Treating Your Zombie</h4>

                <div className="flex items-center justify-between border rounded-lg p-2">
                  <div className="flex items-center gap-3">
                    <img
                      src="/cars/car1.jpg"
                      alt="Suzuki Swift"
                      className="w-12 h-auto rounded"
                    />
                    <div>
                      <p className="font-medium">Suzuki Swift</p>
                      <p className="text-xs text-gray-500">
                        Reg. 2020 - Rs. 2,250,000
                      </p>
                    </div>
                  </div>
                  <button className="bg-gray-100 rounded-full px-2 py-1 text-sm hover:bg-gray-200">
                    +
                  </button>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div> {/* ✅ closes grid */}
    </section>
  );
}
