
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Dashboard() {
  const nutritionData = [
    {
      title: "Calories",
      value: "0",
      unit: "kcal",
      description: "Daily intake overview",
      icon: "🔥",
    },
    {
      title: "Protein",
      value: "0",
      unit: "g",
      description: "Protein intake overview",
      icon: "🥚",
    },
    {
      title: "Carbs",
      value: "0",
      unit: "g",
      description: "Carbohydrate intake",
      icon: "🌾",
    },
    {
      title: "Fats",
      value: "0",
      unit: "g",
      description: "Fat intake overview",
      icon: "🥑",
    },
  ];

  const weeklyData = [
    { day: "Mon", value: 0 },
    { day: "Tue", value: 0 },
    { day: "Wed", value: 0 },
    { day: "Thu", value: 0 },
    { day: "Fri", value: 0 },
    { day: "Sat", value: 0 },
    { day: "Sun", value: 0 },
  ];

  return (
    <main className="flex min-h-screen bg-[#F5F7F4]">

      {/* LEFT NAVBAR */}
      <Navbar />

      {/* MAIN DASHBOARD CONTENT */}
      <div className="flex-1 min-w-0 p-4 md:p-8">

        {/* DASHBOARD HEADER */}
        <section className="mb-8 flex flex-wrap justify-between
          items-center gap-4">

          <div>
            <p className="text-sm text-green-700 font-semibold">
              YOUR HEALTH OVERVIEW
            </p>

            <h1 className="text-3xl font-bold text-gray-800 mt-2">
              Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Monitor your daily activities and nutrition.
            </p>
          </div>

          <div className="bg-white border border-gray-200
            rounded-xl px-5 py-3 shadow-sm">

            <p className="text-xs text-gray-500">
              TODAY
            </p>

            <p className="font-semibold text-gray-800">
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>

          </div>

        </section>


        {/* NUTRITION OVERVIEW */}
        <section className="mb-8">

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-gray-800">
              Nutrition Overview
            </h2>

            <span className="text-sm text-green-700">
              Daily Summary
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2
            xl:grid-cols-4 gap-5">

            {nutritionData.map((item) => (
              <div
                key={item.title}
                className="bg-white p-5 rounded-2xl
                  border border-gray-200 shadow-sm
                  hover:shadow-md transition"
              >

                <div className="flex justify-between items-center">

                  <h3 className="text-gray-600 font-medium">
                    {item.title}
                  </h3>

                  <span className="text-2xl">
                    {item.icon}
                  </span>

                </div>

                <div className="mt-5 flex items-baseline gap-2">

                  <span className="text-3xl font-bold text-gray-800">
                    {item.value}
                  </span>

                  <span className="text-sm text-gray-500">
                    {item.unit}
                  </span>

                </div>

                <p className="text-xs text-gray-500 mt-3">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </section>


        {/* WATER AND WORKOUT SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-2
          gap-6 mb-8">

          {/* WATER TRACKER */}
          <div className="bg-white p-6 rounded-2xl
            border border-gray-200 shadow-sm">

            <div className="flex justify-between items-center">

              <h2 className="text-xl font-bold text-gray-800">
                Water Intake
              </h2>

              <span className="text-2xl">💧</span>

            </div>

            <div className="mt-7 flex items-center gap-5">

              <div className="w-20 h-20 rounded-full
                border-[8px] border-blue-100
                flex items-center justify-center">

                <span className="text-2xl">💧</span>

              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-800">
                  0 L
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Water recorded today
                </p>

              </div>

            </div>

            <div className="mt-7 bg-gray-100 h-3 rounded-full overflow-hidden">

              <div className="bg-blue-500 h-full w-[60%]
                rounded-full">
              </div>

            </div>

            <p className="text-xs text-gray-500 mt-3">
              Example hydration progress display.
            </p>

          </div>


          {/* WORKOUT TRACKER */}
          <div className="bg-white p-6 rounded-2xl
            border border-gray-200 shadow-sm">

            <div className="flex justify-between items-center">

              <h2 className="text-xl font-bold text-gray-800">
                Workout Activity
              </h2>

              <span className="text-2xl">💪</span>

            </div>

            <div className="grid grid-cols-2 gap-4 mt-7">

              <div className="bg-green-50 p-5 rounded-xl">

                <p className="text-sm text-gray-600">
                  Exercises
                </p>

                <h3 className="text-3xl font-bold
                  text-green-800 mt-2">
                  0
                </h3>

              </div>

              <div className="bg-green-50 p-5 rounded-xl">

                <p className="text-sm text-gray-600">
                  Sets Completed
                </p>

                <h3 className="text-3xl font-bold
                  text-green-800 mt-2">
                  0
                </h3>

              </div>

            </div>

            <p className="text-sm text-gray-500 mt-5">
              Your workout activity summary.
            </p>

          </div>

        </section>


        {/* WEEKLY ACTIVITY CHART */}
        <section className="bg-white p-6 rounded-2xl
          border border-gray-200 shadow-sm mb-8">

          <div className="flex flex-wrap justify-between
            items-center gap-3 mb-8">

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Weekly Activity
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Sample activity overview for the week.
              </p>
            </div>

            <span className="text-sm bg-green-50
              text-green-700 px-4 py-2 rounded-lg">
              This Week
            </span>

          </div>

          {/* BAR CHART */}
          <div className="h-52 flex items-end
            justify-around gap-3 border-b border-gray-200">

            {weeklyData.map((item) => (

              <div
                key={item.day}
                className="flex flex-col items-center
                  justify-end h-full gap-3"
              >

                <div
                  className="w-6 sm:w-10 bg-green-500
                    hover:bg-green-700 rounded-t-lg
                    transition-all"
                  style={{ height: `${item.value}%` }}
                  title={`${item.value}% sample activity`}
                />

                <span className="text-xs text-gray-500 pb-2">
                  {item.day}
                </span>

              </div>

            ))}

          </div>

        </section>


        {/* MOTIVATIONAL MESSAGE */}
        <section className="bg-[#E8EEE8] p-6 rounded-2xl
          border border-green-100 mb-8">

          <h2 className="text-lg font-bold text-green-800">
            🌱 Keep Building Healthy Habits!
          </h2>

          <p className="text-sm text-gray-600 mt-2">
            Every small step towards a healthier lifestyle
            is worth celebrating. Stay consistent and
            keep tracking your progress.
          </p>

        </section>


        {/* FOOTER */}
        <Footer />

      </div>

    </main>
  );
}
