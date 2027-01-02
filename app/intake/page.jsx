
"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Intake() {

  // Sample food data
  const [foodItems] = useState([
    {
      id: 1,
      name: "Oatmeal",
      calories: 150,
      protein: 5,
      fats: 3,
    },
    {
      id: 2,
      name: "Banana",
      calories: 105,
      protein: 1,
      fats: 0.4,
    },
    {
      id: 3,
      name: "Boiled Eggs",
      calories: 155,
      protein: 13,
      fats: 11,
    },
    {
      id: 4,
      name: "Rice",
      calories: 200,
      protein: 4,
      fats: 0.5,
    },
  ]);

  // Search functionality
  const [search, setSearch] = useState("");

  // Water tracking
  const [water, setWater] = useState(1500);

  // Calculate nutrition totals from sample entries
  const totalCalories = foodItems.reduce(
    (total, item) => total + item.calories,
    0
  );

  const totalProtein = foodItems.reduce(
    (total, item) => total + item.protein,
    0
  );

  const totalFats = foodItems.reduce(
    (total, item) => total + item.fats,
    0
  );

  // Filter food items
  const filteredFoods = foodItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="flex min-h-screen bg-[#F5F7F4]">

      {/* LEFT NAVBAR - EXISTING COMPONENT */}
      <Navbar />

      {/* MAIN CONTENT */}
      <div className="flex-1 min-w-0 p-4 md:p-8">

        {/* TOP SEARCH BAR */}
        <section className="flex items-center gap-3 mb-7">

          <div className="flex-1">

            <input
              type="text"
              placeholder="Search Food Item / Water..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-gray-200
                rounded-lg px-5 py-3 text-center text-gray-700
                outline-none focus:ring-2 focus:ring-green-500
                shadow-sm"
            />

          </div>

          {/* Notification */}
          <button
            type="button"
            aria-label="Notifications"
            className="text-2xl hover:text-green-700"
          >
            🔔
          </button>

          {/* Profile */}
          <button
            type="button"
            aria-label="Profile"
            className="text-2xl hover:text-green-700"
          >
            👤
          </button>

        </section>


        {/* TOP NUTRITION OVERVIEW */}
        <section className="grid grid-cols-1 sm:grid-cols-3
          gap-5 mb-8 items-center">

          {/* CALORIES DATA */}
          <div className="flex justify-center">

            <div className="w-48 h-48 md:w-52 md:h-52
              rounded-full bg-[#E2E9E1] border border-green-100
              flex flex-col items-center justify-center
              shadow-sm hover:shadow-md transition">

              <span className="text-3xl mb-2">🔥</span>

              <h2 className="text-lg font-semibold text-gray-700">
                Calories Data
              </h2>

              <p className="text-3xl font-bold text-green-800 mt-2">
                {totalCalories}
              </p>

              <p className="text-xs text-gray-500">
                kcal recorded
              </p>

            </div>

          </div>


          {/* NUTRITION SUMMARY */}
          <div className="bg-white border border-gray-200
            rounded-2xl min-h-48 p-5 shadow-sm
            flex flex-col justify-center">

            <h2 className="text-xl font-bold text-center
              text-green-800 mb-5">
              Nutrition Summary
            </h2>

            <div className="space-y-4">

              <div className="flex justify-between
                text-sm border-b pb-2">

                <span className="text-gray-600">
                  Protein
                </span>

                <span className="font-semibold text-gray-800">
                  {totalProtein.toFixed(1)} g
                </span>

              </div>

              <div className="flex justify-between
                text-sm border-b pb-2">

                <span className="text-gray-600">
                  Fats
                </span>

                <span className="font-semibold text-gray-800">
                  {totalFats.toFixed(1)} g
                </span>

              </div>

              <div className="flex justify-between text-sm">

                <span className="text-gray-600">
                  Food Items
                </span>

                <span className="font-semibold text-gray-800">
                  {foodItems.length}
                </span>

              </div>

            </div>

          </div>


          {/* WATER INTAKE */}
          <div className="flex flex-col items-center">

            <div className="w-48 h-48 md:w-52 md:h-52
              rounded-full bg-[#E2E9E1] border border-green-100
              flex flex-col items-center justify-center
              shadow-sm">

              <span className="text-3xl mb-2">💧</span>

              <h2 className="text-lg font-semibold text-gray-700">
                Water Intake
              </h2>

              <p className="text-3xl font-bold text-blue-700 mt-2">
                {water}
              </p>

              <p className="text-xs text-gray-500">
                ml recorded
              </p>

            </div>

            <button
              type="button"
              onClick={() => setWater((prev) => prev + 250)}
              className="mt-4 px-7 py-3 bg-[#E2E9E1]
                hover:bg-green-200 text-gray-800
                font-semibold rounded-full shadow-sm
                transition"
            >
              + Add Water
            </button>

          </div>

        </section>


        {/* FOOD TRACKING TABLE */}
        <section className="bg-[#E8EEE8] rounded-2xl
          border border-gray-200 p-5 md:p-8 shadow-sm">

          {/* TABLE HEADING */}
          <div className="flex flex-wrap justify-between
            items-center gap-3 mb-6">

            <div>

              <h2 className="text-2xl font-bold text-gray-800">
                Food Intake Details
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                Your recorded food and nutrition information.
              </p>

            </div>

            <span className="bg-white text-green-700
              px-4 py-2 rounded-lg text-sm font-medium">
              Daily Records
            </span>

          </div>


          {/* RESPONSIVE TABLE */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[550px]
              border-collapse bg-white rounded-lg overflow-hidden">

              <thead>

                <tr className="bg-[#D5DFD5] text-gray-800">

                  <th className="border border-gray-300
                    px-4 py-4 text-left text-sm font-semibold">
                    Food Items
                  </th>

                  <th className="border border-gray-300
                    px-4 py-4 text-left text-sm font-semibold">
                    Calories
                  </th>

                  <th className="border border-gray-300
                    px-4 py-4 text-left text-sm font-semibold">
                    Protein (g)
                  </th>

                  <th className="border border-gray-300
                    px-4 py-4 text-left text-sm font-semibold">
                    Fats (g)
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredFoods.length > 0 ? (

                  filteredFoods.map((item) => (

                    <tr
                      key={item.id}
                      className="hover:bg-green-50 transition"
                    >

                      <td className="border border-gray-200
                        px-4 py-4 text-sm text-gray-700">
                        {item.name}
                      </td>

                      <td className="border border-gray-200
                        px-4 py-4 text-sm text-gray-700">
                        {item.calories}
                      </td>

                      <td className="border border-gray-200
                        px-4 py-4 text-sm text-gray-700">
                        {item.protein}
                      </td>

                      <td className="border border-gray-200
                        px-4 py-4 text-sm text-gray-700">
                        {item.fats}
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="4"
                      className="text-center py-8 text-gray-500"
                    >
                      No matching food items found.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>


          {/* TABLE FOOTER */}
          <div className="mt-5 flex flex-wrap
            justify-between gap-3 text-sm text-gray-600">

            <p>
              Showing {filteredFoods.length} food items
            </p>

            <p className="font-semibold text-green-800">
              Total Calories: {totalCalories} kcal
            </p>

          </div>

        </section>


        {/* FOOTER - EXISTING COMPONENT */}
        <div className="mt-8">
          <Footer />
        </div>

      </div>

    </main>
  );
}
