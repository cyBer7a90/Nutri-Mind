
"use client";

import { useState } from "react";

export default function Card() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    // Frontend demonstration only.
    // Connect a backend/database later to save details.
    setSubmitted(true);
  }

  return (
    <section
      id="profile"
      className="bg-white rounded-2xl shadow-sm
        border border-gray-200 p-6 md:p-8"
    >

      {/* Card Heading */}
      <div className="mb-7">
        <p className="text-green-600 font-semibold text-sm">
          PERSONAL INFORMATION
        </p>

        <h2 className="text-2xl font-bold text-gray-800 mt-2">
          Let's Get to Know You
        </h2>

        <p className="text-gray-500 mt-2 text-sm">
          Add your details to personalize your Nutri Mind experience.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-3
                outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* Age */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Age
            </label>

            <input
              type="number"
              min="1"
              placeholder="Enter your age"
              className="w-full border rounded-lg px-4 py-3
                outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Weight */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Weight (kg) - Optional
            </label>

            <input
              type="number"
              step="0.1"
              placeholder="Optional"
              className="w-full border rounded-lg px-4 py-3
                outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Gender
            </label>

            <select
              className="w-full border rounded-lg px-4 py-3
                outline-none focus:ring-2 focus:ring-green-500"
              defaultValue=""
            >
              <option value="" disabled>Select an option</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
              <option>Prefer not to say</option>
            </select>
          </div>

          {/* Height */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Height (cm) - Optional
            </label>

            <input
              type="number"
              placeholder="Optional"
              className="w-full border rounded-lg px-4 py-3
                outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Activity */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Activity Level
            </label>

            <select
              className="w-full border rounded-lg px-4 py-3
                outline-none focus:ring-2 focus:ring-green-500"
              defaultValue=""
            >
              <option value="" disabled>Select activity level</option>
              <option>Mostly sitting</option>
              <option>Lightly active</option>
              <option>Moderately active</option>
              <option>Very active</option>
            </select>
          </div>

        </div>

        {/* Goal */}
        <div className="mt-5">
          <label className="block text-sm font-medium mb-2">
            Primary Goal
          </label>

          <select
            className="w-full border rounded-lg px-4 py-3
              outline-none focus:ring-2 focus:ring-green-500"
            defaultValue=""
          >
            <option value="" disabled>Select your goal</option>
            <option>Improve overall wellness</option>
            <option>Build healthy eating habits</option>
            <option>Improve fitness</option>
            <option>Monitor daily nutrition</option>
          </select>
        </div>

        {/* Privacy Note */}
        <p className="text-xs text-gray-500 mt-5">
          Your personal information should be kept private.
          Only provide details you are comfortable sharing.
        </p>

        {/* Submit */}
        <button
          type="submit"
          className="mt-6 w-full md:w-auto px-8 py-3
            bg-green-600 hover:bg-green-700 text-white
            font-semibold rounded-lg transition"
        >
          Save My Details →
        </button>

        {submitted && (
          <p className="mt-4 text-green-700 text-sm">
            Form submitted successfully! Connect a database
            to permanently save your information.
          </p>
        )}

      </form>

    </section>
  );
}
