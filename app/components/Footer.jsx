
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#E8EEE8] rounded-2xl p-6 mt-8">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Application Info */}
        <div>
          <h2 className="text-xl font-bold text-green-800">
            🌱 NutriMind
          </h2>

          <p className="text-sm text-gray-600 mt-3">
            Your companion for tracking nutrition,
            hydration, fitness and healthy habits.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">
            Quick Links
          </h3>

          <div className="flex flex-col gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-green-700">
              Home
            </Link>

            <Link href="/dashboard" className="hover:text-green-700">
              Dashboard
            </Link>

            <Link href="/chat" className="hover:text-green-700">
              AI Chat
            </Link>

            <Link href="/profile" className="hover:text-green-700">
              Profile
            </Link>
          </div>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">
            Connect With Us
          </h3>

          <div className="flex gap-4 text-xl">
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="LinkedIn">💼</a>
            <a href="#" aria-label="Email">✉️</a>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            Stay connected with Nutri Mind.
          </p>
        </div>

      </div>

      <div className="border-t border-gray-300 mt-8 pt-5 text-center">
        <p className="text-sm text-gray-600">
          © 2026 Nutri Mind. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}
