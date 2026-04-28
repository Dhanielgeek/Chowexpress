import { useState } from "react";

type Category = "All" | "Soups" | "Stews" | "Bowls";

interface MenuItem {
  id: number;
  name: string;
  desc: string;
  price: string;
  size: string;
  category: Exclude<Category, "All">;
  image: string;
  tag?: string;
}

const MENU: MenuItem[] = [
  {
    id: 1,
    name: "Fisherman Soup",
    desc: "Fresh seafood medley in a rich, spiced pepper base. A coastal Lagos classic.",
    price: "₦52,000",
    size: "5L bowl",
    category: "Soups",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80",
    tag: "🔥 Bestseller",
  },
  {
    id: 2,
    name: "Seafood Okro",
    desc: "Silky okro loaded with prawns, fish, and periwinkle — fully loaded, 5L bowl.",
    price: "₦73,000",
    size: "5L bowl",
    category: "Soups",
    image:
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80",
    tag: "⭐ Premium",
  },
  {
    id: 3,
    name: "Oha Soup",
    desc: "Traditional Igbo oha leaves cooked to perfection with assorted meat.",
    price: "₦32,000",
    size: "2.5L bowl",
    category: "Soups",
    image:
      "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&q=80",
  },
  {
    id: 4,
    name: "Cow Assorted Stew",
    desc: "Well-fried, deeply seasoned assorted beef stew. Great for any occasion.",
    price: "₦45,000",
    size: "3.5L bowl",
    category: "Stews",
    image:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
    tag: "🥩 Rich Cut",
  },
  {
    id: 5,
    name: "Loaded Meal Bowl",
    desc: "Your custom bowl packed with protein, stew, and sides — customise to order.",
    price: "₦28,000",
    size: "2.4L bowl",
    category: "Bowls",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
  },
  {
    id: 6,
    name: "Premium Feast Bowl",
    desc: "Fully stacked celebration bowl — perfect for weddings, birthdays, and events.",
    price: "₦61,000",
    size: "5L bowl",
    category: "Bowls",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    tag: "🎉 Event Pick",
  },
];

const CATEGORIES: Category[] = ["All", "Soups", "Stews", "Bowls"];

export default function Menu() {
  const [active, setActive] = useState<Category>("All");

  const filtered =
    active === "All" ? MENU : MENU.filter((m) => m.category === active);

  return (
    <section
      id="menu"
      className="bg-[#fdf8f3] py-24 px-6 md:px-14"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-[#f97316] text-xs tracking-[0.4em] uppercase font-bold mb-2">
              What We Serve
            </p>
            <h2
              className="text-[#1a0a00] text-4xl md:text-5xl font-bold leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Menu
            </h2>
            <p className="text-[#6b4226] mt-3 text-sm max-w-md leading-relaxed">
              All meals are freshly made to order. Bowl sizes vary — dm or call
              to customise.
            </p>
          </div>

          {/* Category filter */}
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                  active === cat
                    ? "bg-[#c2410c] text-white border-[#c2410c] shadow-md"
                    : "bg-white text-[#6b4226] border-[#e8d5c0] hover:border-[#f97316]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#f0e4d4]"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                {item.tag && (
                  <span className="absolute top-3 left-3 bg-[#f97316] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    {item.tag}
                  </span>
                )}
                <span className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
                  {item.size}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2 gap-2">
                  <h3
                    className="text-[#1a0a00] font-bold text-lg leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.name}
                  </h3>
                  <span className="text-[#c2410c] font-bold text-lg shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="text-[#8a6040] text-sm leading-relaxed mb-5">
                  {item.desc}
                </p>

                <a
                  href="https://wa.me/2349119509083"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#1a0a00] text-white py-3 rounded-xl text-sm font-bold hover:bg-[#c2410c] transition-colors duration-200"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Order via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-[#8a6040] text-sm mt-10">
          Bowl sizes range from 2.4L to 5L. Custom orders welcome for events &
          occasions.{" "}
          <a
            href="tel:09119509083"
            className="text-[#f97316] font-semibold hover:underline"
          >
            Call 0911 950 9083
          </a>
        </p>
      </div>
    </section>
  );
}
