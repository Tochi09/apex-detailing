import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Devon Brooks',
    car: '2023 BMW M3',
    text: 'I thought my black paint needed a respray because of automatic car wash swirls. Marcus did a Stage 1 correction and 5-year ceramic coating—the reflection looks like liquid glass.',
  },
  {
    name: 'Elena Rostova',
    car: '2024 Porsche Macan GTS',
    text: 'Booked the mobile refresh while I was working from home. They showed up right on time with their own water and power, and the leather interior looks and smells brand new.',
  },
  {
    name: 'Tariq Al-Mansoor',
    car: '2022 Audi RS6 Avant',
    text: 'Zero upsell pressure, clear pricing upfront, and crazy attention to detail. Water literally sheets right off the hood now when it rains.',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest">
            Client Feedback
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Trusted by Enthusiasts &amp; Daily Drivers
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-zinc-700" />
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed">"{review.text}"</p>
              </div>

              <div className="pt-4 border-t border-zinc-800/80">
                <p className="text-white font-semibold text-sm">{review.name}</p>
                <p className="text-zinc-500 text-xs">{review.car}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}