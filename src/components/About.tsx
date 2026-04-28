const GALLERY = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80",
  "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80",
  "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80",
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#1a0a00] py-24 px-6 md:px-14"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Story + info */}
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-center">
          {/* Left — story */}
          <div>
            <p className="text-[#f97316] text-xs tracking-[0.4em] uppercase font-bold mb-4">
              Our Story
            </p>
            <h2
              className="text-white text-4xl md:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Lagos' most
              <br />
              <span className="text-[#f97316] italic">trusted</span> kitchen.
            </h2>

            <div className="space-y-4 text-white/60 text-sm leading-relaxed">
              <p>
                Chow Express was born out of one simple belief: that great
                Nigerian food — made with real ingredients, real love, and real
                care — should be accessible to everyone in Lagos.
              </p>
              <p>
                We started in Sangotedo and quickly became the go-to plug for
                freshly made meals in generous bowl sizes. Whether you're
                feeding a family, catering a birthday, or planning a full
                wedding spread — we've got you covered.
              </p>
              <p>
                From our signature Fisherman Soup to the fully loaded Seafood
                Okro, every pot is made fresh, seasoned right, and delivered
                with the pride of a home-cooked meal.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-full bg-[#f97316] flex items-center justify-center text-white font-bold text-lg"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                CE
              </div>
              <div>
                <p className="text-white font-semibold text-sm">
                  Chow Express Team
                </p>
                <p className="text-white/40 text-xs">Sangotedo, Lagos</p>
              </div>
            </div>
          </div>

          {/* Right — info cards */}
          <div className="flex flex-col gap-4">
            {/* Address */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-colors duration-200">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f97316]/20 flex items-center justify-center shrink-0">
                  <svg
                    className="w-5 h-5 text-[#f97316]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Our Location</p>
                  <p className="text-white/50 text-sm leading-relaxed">
                    No 9 Church Street, Treasure Estate
                    <br />
                    Sangotedo, Lagos 100001
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f97316]/20 flex items-center justify-center shrink-0">
                  <svg
                    className="w-5 h-5 text-[#f97316]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold mb-2">
                    Business Hours
                  </p>
                  <div className="space-y-1.5">
                    {[
                      { day: "Mon – Fri", time: "8:00 AM – 7:00 PM" },
                      { day: "Saturday", time: "8:00 AM – 7:00 PM" },
                      { day: "Sunday", time: "By Booking Only" },
                    ].map(({ day, time }) => (
                      <div key={day} className="flex justify-between text-sm">
                        <span className="text-white/50">{day}</span>
                        <span className="text-white/80 font-medium">
                          {time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Occasions */}
            <div className="bg-[#f97316]/10 border border-[#f97316]/30 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f97316]/30 flex items-center justify-center shrink-0">
                  <svg
                    className="w-5 h-5 text-[#f97316]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[#f97316] font-semibold mb-1">
                    We Cater Events
                  </p>
                  <p className="text-white/60 text-sm leading-relaxed">
                    Birthdays · Weddings · Corporate · House Parties.
                    <br />
                    <span className="text-[#f97316]">DM or call to book</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div>
          <p className="text-[#f97316] text-xs tracking-[0.4em] uppercase font-bold mb-6">
            Photo Gallery
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {GALLERY.map((src, i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-xl ${i === 0 ? "row-span-2 md:row-span-1" : ""}`}
                style={{ aspectRatio: i === 0 ? "1/1.2" : "1/1" }}
              >
                <img
                  src={src}
                  alt={`Food ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
