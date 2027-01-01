
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-[#F5F7F4]">

      {/* LEFT SIDEBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <div className="flex-1 min-w-0 p-4 md:p-8">

        {/* TOP HERO BANNER */}
        <Hero />

        {/* PERSONAL DETAILS CARD */}
        <div className="mt-8">
          <Card />
        </div>

        {/* FOOTER */}
        <Footer />

      </div>

    </main>
  );
}
