
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden rounded-2xl min-h-[260px]
        flex flex-col justify-between p-6 md:p-10 text-white
        bg-cover bg-center"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(12, 35, 24, 0.85),
            rgba(12, 35, 24, 0.25)
          ),
          url('/motivational.jpg')
        `,
      }}
    >

      {/* Welcome Content */}
      <div className="relative z-10 max-w-xl">
        <p className="text-green-200 font-medium mb-3">
          YOUR HEALTH, YOUR JOURNEY
        </p>

        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          Small Steps.
          <br />
          Stronger You.
        </h1>

        <p className="mt-4 text-gray-100">
          Track your nutrition, stay active and
          build healthy habits with Nutri Mind.
        </p>

        <Link
          href="#profile"
          className="inline-block mt-6 px-6 py-3
            bg-green-500 hover:bg-green-600
            text-white font-semibold rounded-lg transition"
        >
          Complete Your Profile →
        </Link>
      </div>

      {/* Moving Motivation Message */}
      <div className="relative z-10 mt-8 overflow-hidden
        bg-white/20 backdrop-blur-md rounded-lg py-3">

        <div className="animate-marquee whitespace-nowrap">
          🌱 Consistency matters more than perfection.
          &nbsp;&nbsp; | &nbsp;&nbsp;
          💧 Stay hydrated and take care of yourself.
          &nbsp;&nbsp; | &nbsp;&nbsp;
          💪 Every small step counts.
          &nbsp;&nbsp; | &nbsp;&nbsp;
          🥗 Nourish your body and mind.
        </div>

      </div>

    </section>
  );
}
