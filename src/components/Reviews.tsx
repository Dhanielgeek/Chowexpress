interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  occasion?: string;
}

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Adaeze O.",
    avatar: "AO",
    rating: 5,
    date: "2 weeks ago",
    occasion: "Birthday Catering",
    text: "Customer service is top notch. I highly recommend these guys for anything food — for birthdays, weddings, whatever occasion. You're sure to get value for your money 100%. The fisherman soup was absolutely divine!",
  },
  {
    id: 2,
    name: "Emeka T.",
    avatar: "ET",
    rating: 5,
    date: "1 month ago",
    occasion: "Regular Order",
    text: "I've been ordering from Chow Express for months and they never disappoint. The seafood okro is incredibly loaded and fresh. The bowls are generous and the food always arrives well-packaged. My whole family loves it!",
  },
  {
    id: 3,
    name: "Funmi A.",
    avatar: "FA",
    rating: 5,
    date: "3 weeks ago",
    occasion: "Wedding Catering",
    text: "They catered our wedding and it was a massive hit! Every single guest asked for the contacts. The oha soup and assorted stew were perfect. Chow Express truly is the best food vendor in Lagos — no cap!",
  },
];

const AVATAR_COLORS = ["#c2410c", "#92400e", "#1a0a00"];

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-4 h-4 ${s <= rating ? "text-[#f97316]" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="bg-[#fdf8f3] py-24 px-6 md:px-14"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#f97316] text-xs tracking-[0.4em] uppercase font-bold mb-3">
            What People Say
          </p>
          <h2
            className="text-[#1a0a00] text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Customer Reviews
          </h2>

          {/* Aggregate rating */}
          <div className="inline-flex flex-col items-center gap-2 bg-white border border-[#f0e4d4] rounded-2xl px-8 py-5 shadow-sm mt-2">
            <span
              className="text-[#1a0a00] text-5xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              4.8
            </span>
            <StarRow rating={5} />
            <p className="text-[#8a6040] text-sm">Based on 12 Google reviews</p>
            <div className="flex items-center gap-2 mt-1">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="text-xs text-[#8a6040]">Google Reviews</span>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-6 border border-[#f0e4d4] shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col gap-4"
            >
              {/* Top — avatar + name */}
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                  style={{ backgroundColor: AVATAR_COLORS[i] }}
                >
                  {review.avatar}
                </div>
                <div>
                  <p className="text-[#1a0a00] font-semibold text-sm">
                    {review.name}
                  </p>
                  <p className="text-[#8a6040] text-xs">{review.date}</p>
                </div>
                {/* Google icon */}
                <svg className="w-5 h-5 ml-auto" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </div>

              {/* Stars + occasion */}
              <div className="flex items-center gap-3">
                <StarRow rating={review.rating} />
                {review.occasion && (
                  <span className="text-[#f97316] text-xs font-semibold bg-[#f97316]/10 px-2.5 py-1 rounded-full">
                    {review.occasion}
                  </span>
                )}
              </div>

              {/* Text */}
              <p className="text-[#6b4226] text-sm leading-relaxed flex-1">
                "{review.text}"
              </p>

              {/* Verified badge */}
              <div className="flex items-center gap-1.5 pt-2 border-t border-[#f0e4d4]">
                <svg
                  className="w-3.5 h-3.5 text-green-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-xs text-[#8a6040]">
                  Verified Google review
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://g.page/r/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1a0a00] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-[#c2410c] transition-colors duration-200"
          >
            Leave Us a Review on Google
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
