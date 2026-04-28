export default function Footer() {
  return (
    <footer
      style={{ fontFamily: "'DM Sans', sans-serif" }}
      className="relative bg-[#120600] text-white overflow-hidden"
    >
      {/* subtle texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23f97316' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 px-6 md:px-14 py-16 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <h2
            className="text-2xl font-bold tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Chow <span className="text-[#f97316]">Express</span>
          </h2>

          <p className="text-white/60 text-sm leading-relaxed">
            Authentic Nigerian meals made fresh and delivered hot across Lagos.
            Big portions, bold taste, no compromise.
          </p>

          <p className="text-[#f97316] text-xs uppercase tracking-widest">
            Est. 2018 · Lagos
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white font-semibold uppercase tracking-wider text-sm">
            Explore
          </h4>

          {["Menu", "About", "Reviews", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-white/60 hover:text-[#f97316] transition-colors text-sm"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white font-semibold uppercase tracking-wider text-sm">
            Contact
          </h4>

          <a
            href="tel:09119509083"
            className="text-white/60 hover:text-[#f97316] text-sm"
          >
            0911 950 9083
          </a>

          <a
            href="https://wa.me/2349119509083"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-[#f97316] text-sm"
          >
            WhatsApp Order
          </a>

          <p className="text-white/60 text-sm">Lagos, Nigeria</p>
        </div>

        {/* CTA */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-semibold uppercase tracking-wider text-sm">
            Order Now
          </h4>

          <p className="text-white/60 text-sm">
            Ready to enjoy premium meals? Place your order instantly.
          </p>

          <a
            href="#menu"
            className="bg-[#f97316] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-[#ea6c00] transition-all w-fit shadow-lg"
          >
            View Menu
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/10 px-6 md:px-14 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-white/40 text-xs">
          © {new Date().getFullYear()} Chow Express. All rights reserved.
        </p>

        <div className="flex gap-6 text-white/40 text-xs">
          <span className="hover:text-[#f97316] cursor-pointer">
            Privacy Policy
          </span>
          <span className="hover:text-[#f97316] cursor-pointer">Terms</span>
        </div>
      </div>
    </footer>
  );
}
