import { useState } from 'react';
import { Send, CheckCircle2, Phone, MapPin, Clock, Star } from 'lucide-react';

export default function Contact({ selectedBooking, setSelectedBooking }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12">
        {/* Left Column: Studio Info + Point-of-Friction Social Proof */}
        <div className="space-y-6">
          {/* Real Capacity Scarcity Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-semibold text-amber-400">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>Only 3 Studio & Mobile Slots Left This Week</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Book Your Detail or Request a Custom Quote
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Tell us what you drive and confirm your selected package. We respond within 2 hours during business hours to lock in your time slot.
          </p>

          <div className="space-y-4 pt-2 text-sm text-zinc-300">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-amber-500 shrink-0" />
              <span>(555) 234-8910</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
              <span>740 Industrial Pkwy, Suite B (Plus Mobile Service Within 30 Miles)</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-amber-500 shrink-0" />
              <span>Mon – Sat: 8:00 AM – 6:00 PM</span>
            </div>
          </div>

          {/* Micro-Testimonial Right Next to Form (Reduces Booking Hesitation) */}
          <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2 max-w-md">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
              ))}
            </div>
            <p className="text-xs text-zinc-300 italic leading-relaxed">
              "Worth every penny—my M3 looks better than the day I drove it off the dealership lot."
            </p>
            <p className="text-[11px] text-zinc-500 font-medium">
              — Devon Brooks, 2023 BMW M3 Competition
            </p>
          </div>
        </div>

        {/* Right Column: Booking Form */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-amber-500 mx-auto" />
              <h3 className="text-2xl font-bold text-white">Booking Request Received</h3>
              <p className="text-zinc-400 text-sm max-w-sm mx-auto">
                We reserved your inquiry for <strong className="text-white">{selectedBooking}</strong>. Marcus will text or email your confirmation shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 text-xs font-semibold text-amber-500 hover:text-amber-400 underline cursor-pointer"
              >
                Submit another vehicle
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Mercer"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">Phone or Email</label>
                  <input
                    type="text"
                    required
                    placeholder="(555) 019-2834"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">Vehicle Year, Make & Model</label>
                  <input
                    type="text"
                    required
                    placeholder="2023 BMW M3"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">Selected Package & Size</label>
                  <input
                    type="text"
                    value={selectedBooking}
                    onChange={(e) => setSelectedBooking(e.target.value)}
                    className="w-full bg-zinc-950 border border-amber-500/50 rounded-lg px-3.5 py-2.5 text-sm text-amber-400 font-medium focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">Notes (Mobile vs. Studio, Paint Condition)</label>
                <textarea
                  rows="3"
                  placeholder="Looking for mobile service at my office driveway..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold py-3.5 rounded-lg transition-colors cursor-pointer"
              >
                <span>Lock In My Slot</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}