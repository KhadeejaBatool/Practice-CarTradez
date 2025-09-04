import { useState } from "react";

export default function CarListing() {
  const [filters, setFilters] = useState({
    brand: "",
    year: "",
    color: "",
    price: "",
  });

  // Example car data
  const cars = [
    {
      id: 1,
      name: "Toyota Corolla 2020",
      year: "2020",
      color: "White",
      price: "3,000,000 PKR",
      img: "https://via.placeholder.com/300x180",
      desc: "Well-maintained, single owner, low mileage.",
    },
    {
      id: 2,
      name: "Honda Civic 2019",
      year: "2019",
      color: "Black",
      price: "3,500,000 PKR",
      img: "https://via.placeholder.com/300x180",
      desc: "Excellent condition with full service history.",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-100 via-white to-beige-100 px-8 py-6">
      <div className="grid grid-cols-12 gap-6">
        
        {/* Left Sidebar Filters */}
        <aside className="col-span-3 bg-white p-4 rounded-2xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Filters</h3>

          <div className="space-y-4">
            {/* Brand */}
            <div>
              <label className="block text-sm font-medium mb-1">Brand</label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2"
                value={filters.brand}
                onChange={(e) =>
                  setFilters({ ...filters, brand: e.target.value })
                }
              >
                <option value="">All</option>
                <option value="Toyota">Toyota</option>
                <option value="Honda">Honda</option>
              </select>
            </div>

            {/* Year */}
            <div>
              <label className="block text-sm font-medium mb-1">Year</label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2"
                value={filters.year}
                onChange={(e) =>
                  setFilters({ ...filters, year: e.target.value })
                }
              >
                <option value="">All</option>
                <option value="2020">2020</option>
                <option value="2019">2019</option>
              </select>
            </div>

            {/* Color */}
            <div>
              <label className="block text-sm font-medium mb-1">Color</label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2"
                value={filters.color}
                onChange={(e) =>
                  setFilters({ ...filters, color: e.target.value })
                }
              >
                <option value="">All</option>
                <option value="White">White</option>
                <option value="Black">Black</option>
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-medium mb-1">Price</label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2"
                value={filters.price}
                onChange={(e) =>
                  setFilters({ ...filters, price: e.target.value })
                }
              >
                <option value="">All</option>
                <option value="2000000-3000000">2M - 3M</option>
                <option value="3000000-4000000">3M - 4M</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Car Listings */}
        <section className="col-span-9 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition"
            >
              <img
                src={car.img}
                alt={car.name}
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
              <h4 className="text-lg font-semibold">{car.name}</h4>
              <p className="text-sm text-gray-600">{car.desc}</p>
              <div className="flex justify-between items-center mt-3">
                <span className="font-bold text-green-600">{car.price}</span>
                <button className="px-4 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
