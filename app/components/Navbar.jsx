
import Link from "next/link";

const navItems = [
  { name: "Home", icon: "⌂", href: "/" },
  { name: "Chat", icon: "☏", href: "#" },
  { name: "Intake", icon: "+", href: "/intake" },
  { name: "Dashboard", icon: "▦", href: "/dashboard" },
  { name: "Settings", icon: "⚙", href: "/settings" },
  { name: "Profile", icon: "👤", href: "#profile" },
];

export default function Navbar() {
  return (
    <aside className="w-20 md:w-64 min-h-screen bg-[#E8EEE8] 
      border-r border-gray-200 flex flex-col p-3 md:p-5">

      {/* Logo */}
      <div className="flex items-center justify-center md:justify-start gap-2 mb-12">
        
        <h1 className="hidden md:block text-xl font-bold text-green-800">
          NutriMind
        </h1>
        <span className="text-2xl">🌱</span>
      </div>

      <nav className="flex flex-col gap-4">
        {navItems.map((item, index) => (
          <Link
            key={item.name}
            href={item.href}
            aria-label={item.name}
            className={`group relative flex items-center justify-center rounded-full
            px-3 py-3 transition-all md:justify-start gap-3
            ${
              index === 0
              ? "bg-green-700 text-white shadow-md"
              : "text-gray-700 hover:bg-green-100"
            }`}
      >

            <span className="text-xl">{item.icon}</span>

            <span className="hidden font-medium md:block">
              {item.name}
            </span>

            {/* Small-screen label, shown below the icon on hover or keyboard focus */}
            <span
              aria-hidden="true"
              className="invisible absolute left-1/2 top-full z-10 mt-1
              -translate-x-1/2 whitespace-nowrap rounded bg-gray-900
              px-2 py-1 text-xs text-white opacity-0 transition-opacity
              group-hover:visible group-hover:opacity-100
              group-focus-visible:visible group-focus-visible:opacity-100
              md:hidden"
            >
            {item.name}
            </span>
          </Link>
        ))}
      </nav>

      {/* top centre message */}
      <div className="hidden md:block mt-auto p-4 bg-white rounded-xl">
        <p className="text-sm font-semibold text-green-800">
          Stay Consistent!
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Small steps make a big difference.
        </p>
      </div>

    </aside>
  );
}