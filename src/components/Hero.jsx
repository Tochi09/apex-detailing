import { Star, ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80 py-16 sm:py-24 bg-grid-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Copy & CTAs */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-amber-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Mobile & Studio Ceramic Specialists</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Showroom-Grade Ceramic Coating & Paint Correction.
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl">
            Mobile and studio detailing engineered to eliminate swirl marks, lock in deep mirror gloss, and protect your vehicle for years—not weeks.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-6 py-3.5 rounded-lg transition-colors"
            >
              <span>Book Your Detail</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 font-medium px-6 py-3.5 rounded-lg transition-colors"
            >
              View Packages
            </a>
          </div>

          {/* Social Proof Line */}
          <div className="pt-4 flex items-center gap-3 text-sm text-zinc-400">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500" />
              ))}
            </div>
            <span>
              <strong className="text-white">4.9/5</strong> rated by 140+ car owners
            </span>
          </div>
        </div>

        {/* Right Column: Hero Car Image */}
        <div className="relative">
          {/* Soft Amber Ambient Glow */}
          <div className="absolute -inset-4 bg-amber-500/20 blur-3xl rounded-full -z-10" />

          <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=85"
              alt="Gloss dark sports car under studio lighting"
              className="w-full h-full object-cover object-center"
            />
            {/* Dark Vignette Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />

            {/* Floating Spec Badge (Inside bottom-left corner) */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-zinc-950/85 backdrop-blur-md border border-zinc-800 px-4 py-3 rounded-xl">
              <p className="text-[11px] text-amber-500 font-semibold uppercase tracking-wider">
                Protection Guarantee
              </p>
              <p className="text-sm font-bold text-white">
                5-Year Certified 9H Ceramic Shield
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}