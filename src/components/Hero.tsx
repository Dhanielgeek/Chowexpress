import { useState, useEffect } from "react";

const FOOD_IMAGES = [
  "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&q=80", // okro soup
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80", // stew
  "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80", // bowl food
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80", // food spread
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80", // bowl
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", // feast
];

export default function Hero() {
  const [ordersToday] = useState(47);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setPulse((p) => !p), 1000);
    return () => clearInterval(t);
  }, []);

  const stats = [
    { value: "4.8★", label: "Google Rating" },
    { value: "12+", label: "Reviews" },
    { value: "5L", label: "Max Bowl Size" },
    { value: "2018", label: "Est. Lagos" },
  ];

  return (
    <section
      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      className="relative min-h-screen bg-[#1a0a00] overflow-hidden"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Diagonal orange slash */}
      <div
        className="absolute top-0 right-0 w-[55%] h-full bg-[#c2410c] opacity-90"
        style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)" }}
      />

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-6 md:px-14 py-6">
        <div>
          <p
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-[#f97316] text-xs tracking-[0.3em] uppercase font-bold"
          >
            Lagos
          </p>
          <h1 className="text-white text-2xl font-bold leading-none tracking-tight">
            Chow Express
          </h1>
        </div>
        <div className="hidden md:flex gap-8 text-white/70 text-sm tracking-widest uppercase">
          {["Menu", "About", "Reviews", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-[#f97316] transition-colors duration-200"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="tel:09119509083"
          className="bg-[#f97316] text-white text-sm px-5 py-2.5 rounded-full font-bold hover:bg-[#ea6c00] transition-all duration-200 shadow-lg"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Order Now
        </a>
      </nav>

      {/* Main content */}
      <div className="relative z-10 grid md:grid-cols-2 gap-10 px-6 md:px-14 pt-8 pb-20 items-center min-h-[85vh]">
        {/* Left */}
        <div className="flex flex-col gap-6">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 w-fit">
            <span
              className={`w-2.5 h-2.5 rounded-full bg-green-400 transition-opacity duration-500 ${pulse ? "opacity-100" : "opacity-30"}`}
            />
            <span
              className="text-white text-xs tracking-wider uppercase font-medium"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Open Now · {ordersToday} orders today
            </span>
          </div>

          {/* Headline */}
          <div>
            <p
              className="text-[#f97316] text-sm tracking-[0.4em] uppercase mb-3"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Best Food Vendor in Lagos
            </p>
            <h2
              className="text-white text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Freshly
              <br />
              <span className="text-[#f97316]">Made.</span>
              <br />
              Delivered
              <br />
              <span className="italic font-normal">with love.</span>
            </h2>
          </div>

          <p
            className="text-white/60 text-base max-w-sm leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            From rich Fisherman Soup to loaded Seafood Okro — real Nigerian
            meals in generous bowl sizes, ready for your occasion.
          </p>

          {/* CTAs */}
          <div className="flex gap-4 flex-wrap">
            <a
              href="#menu"
              className="bg-[#f97316] text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-[#ea6c00] transition-all duration-200 shadow-xl"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              View Menu
            </a>
            <a
              href="https://wa.me/2349119509083"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/30 text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-white/10 transition-all duration-200"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              WhatsApp Order
            </a>
          </div>

          {/* Star rating */}
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg
                  key={s}
                  className="w-5 h-5 text-[#f97316]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span
              className="text-white font-bold text-lg"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              4.8
            </span>
            <span
              className="text-white/50 text-sm"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              (12 Google reviews)
            </span>
          </div>
        </div>

        {/* Right — image collage */}
        <div className="relative h-105 md:h-135 hidden md:block">
          {/* Large center */}
          <div className="absolute top-4 left-8 right-0 bottom-16 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={FOOD_IMAGES[0]}
              alt="Signature dish"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
          </div>
          {/* Top-left small */}
          <div className="absolute top-0 left-0 w-28 h-28 rounded-xl overflow-hidden shadow-xl border-2 border-[#f97316]">
            <img
              src={FOOD_IMAGES[1]}
              alt="Stew"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Bottom-left small */}
          <div className="absolute bottom-0 left-0 w-36 h-36 rounded-xl overflow-hidden shadow-xl border-2 border-white/20">
            <img
              src={FOOD_IMAGES[2]}
              alt="Bowl"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Bottom-right tag */}
          <div className="absolute bottom-4 right-4 bg-[#f97316] text-white rounded-xl px-4 py-3 shadow-xl">
            <p
              className="text-xs uppercase tracking-widest opacity-80"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Starting from
            </p>
            <p
              className="text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              ₦28,000
            </p>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 border-t border-white/10">
        {stats.map((s, i) => (
          <div
            key={i}
            className="flex flex-col items-center py-6 border-r border-white/10 last:border-r-0 gap-1 hover:bg-white/5 transition-colors duration-200"
          >
            <span
              className="text-[#f97316] text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {s.value}
            </span>
            <span
              className="text-white/50 text-xs tracking-widest uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
