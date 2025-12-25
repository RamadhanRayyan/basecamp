import React, { useState, useEffect } from "react";
import { SERVICES, LOCATIONS, WHATSAPP_LINKS } from "./constants";

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="text-3xl">🐱</span>
            <h1 className="font-fredoka text-2xl font-bold tracking-tight text-amber-600">
              BASECAMP <span className="text-violet-600">PETSHOP</span>
            </h1>
          </a>
          <div className="hidden md:flex gap-8 items-center font-medium">
            <a
              href="#services"
              className="hover:text-amber-500 transition-colors"
            >
              Layanan
            </a>
            <a
              href="#pricing"
              className="hover:text-amber-500 transition-colors"
            >
              Harga
            </a>
            <a
              href="#locations"
              className="hover:text-amber-500 transition-colors"
            >
              Lokasi
            </a>
            <a
              href={`https://wa.me/62${WHATSAPP_LINKS[0].number.slice(1)}`}
              target="_blank"
              className="bg-amber-500 text-white px-6 py-2 rounded-full hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/30"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden blob-bg">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-violet-100 rounded-full blur-3xl opacity-50"></div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="text-center md:text-left">
            <span className="inline-block bg-amber-100 text-amber-700 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              🏠 Basecamp Kucing No. 1 di Semarang
            </span>
            <h2 className="text-5xl md:text-7xl font-fredoka font-bold leading-tight mb-6">
              Surga Kecil Untuk <span className="text-amber-500">Anabul</span>{" "}
              Kesayangan Anda
            </h2>
            <p className="text-lg text-slate-600 mb-10 max-w-lg mx-auto md:mx-0">
              Kami menyediakan layanan Grooming, Pet Hotel, dan perlengkapan
              kucing terlengkap dengan kasih sayang sepenuh hati.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#services"
                className="bg-amber-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-amber-500/20 text-center"
              >
                Lihat Layanan
              </a>
              <a
                href="#locations"
                className="bg-white border-2 border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-colors text-center"
              >
                Cari Cabang
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10 animate-bounce-slow">
              <img
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800"
                alt="Happy Cat"
                className="rounded-[3rem] shadow-2xl border-8 border-white transform rotate-3"
              />
            </div>
            <div className="absolute -top-6 -right-6 bg-white p-6 rounded-3xl shadow-xl z-20 animate-pulse">
              <span className="text-4xl">🛁</span>
              <p className="font-bold mt-2">Grooming Start 60K</p>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20">
              <span className="text-4xl">🐱</span>
              <p className="font-bold mt-2">Pet Hotel 35K</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-fredoka font-bold mb-4">
              Layanan Kami
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Dari perawatan rutin hingga tempat berlibur bagi si kucing, kami
              siap melayani semua kebutuhan anabul Anda.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div
                key={s.id}
                className="p-8 rounded-3xl border border-slate-100 bg-slate-50 card-hover"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm mb-6">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                <p className="text-slate-600 mb-6">{s.description}</p>
                {s.price && (
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-lg font-bold text-sm">
                      {s.price}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Highlight Section */}
      <section
        id="pricing"
        className="py-24 bg-amber-500 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <pattern
              id="paws"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <text y="15" x="0" fontSize="10">
                🐾
              </text>
            </pattern>
            <rect width="100" height="100" fill="url(#paws)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-white text-center">
          <h2 className="text-4xl font-fredoka font-bold mb-12">
            Penawaran Spesial
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/20 hover:bg-white/20 transition-all cursor-default">
              <span className="text-6xl mb-6 block">✂️</span>
              <h3 className="text-2xl font-bold mb-2">GROOMING</h3>
              <p className="text-5xl font-fredoka font-bold mt-4">
                60K <span className="text-lg opacity-80">Start From</span>
              </p>
              <p className="mt-6 opacity-90">
                Termasuk mandi sehat, gunting kuku, pembersihan telinga, dan
                parfum segar.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/20 hover:bg-white/20 transition-all cursor-default">
              <span className="text-6xl mb-6 block">🏨</span>
              <h3 className="text-2xl font-bold mb-2">PET HOTEL</h3>
              <p className="text-5xl font-fredoka font-bold mt-4">
                35K <span className="text-lg opacity-80">Start From</span>
              </p>
              <p className="mt-6 opacity-90">
                Fasilitas menginap yang bersih, makan teratur, dan waktu bermain
                setiap hari.
              </p>
            </div>
          </div>
          <div className="mt-16 bg-white text-amber-600 inline-block px-10 py-6 rounded-3xl shadow-2xl">
            <h4 className="font-bold text-2xl mb-2">GRATIS ANTAR JEMPUT! 🚚</h4>
            <p className="font-medium">
              Khusus wilayah Banyumanik dan Tembalang
            </p>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section id="locations" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-fredoka font-bold mb-4">
              Kunjungi Toko Kami
            </h2>
            <p className="text-slate-500">
              Pilih cabang terdekat untuk pelayanan yang lebih cepat.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            {LOCATIONS.map((loc, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 items-center"
              >
                <div className="w-full md:w-1/3 h-48 bg-slate-100 rounded-2xl overflow-hidden">
                  <img
                    src={`https://picsum.photos/seed/petshop${idx}/400/300`}
                    alt={loc.name}
                    className="w-full h-full object-cover opacity-80"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold mb-3">{loc.name}</h3>
                  <p className="text-slate-600 mb-6">{loc.address}</p>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    className="inline-flex items-center gap-2 text-amber-600 font-bold hover:underline"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Lihat di Google Maps
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-4xl">🐱</span>
              <h1 className="font-fredoka text-3xl font-bold tracking-tight text-amber-500">
                BASECAMP <span className="text-white">PETSHOP</span>
              </h1>
            </div>
            <p className="text-slate-400 max-w-md mb-8">
              Tempat terbaik untuk segala kebutuhan kucing Anda di Semarang.
              Kami mengutamakan kebersihan, keamanan, dan kebahagiaan setiap
              anabul.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors"
              >
                IG
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors"
              >
                FB
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors"
              >
                TT
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Hubungi Kami</h4>
            <div className="space-y-4">
              {WHATSAPP_LINKS.map((wa, idx) => (
                <a
                  key={idx}
                  href={`https://wa.me/62${wa.number.slice(1)}`}
                  target="_blank"
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
                >
                  <span className="text-green-500">📞</span>
                  {wa.number} ({wa.label})
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Jam Operasional</h4>
            <p className="text-slate-400">Senin - Minggu</p>
            <p className="text-white font-bold">08:00 - 20:00 WIB</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-slate-800 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Basecamp Petshop Semarang. All
          rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
