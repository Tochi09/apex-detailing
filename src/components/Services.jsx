import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';

const vehicleMultipliers = [
  { id: 'sedan', label: 'Coupe / Sedan', offset: 0 },
  { id: 'suv', label: 'SUV / Truck', offset: 50 },
  { id: 'exotic', label: 'Exotic / Oversized', offset: 120 },
];

const packages = [
  {
    name: 'Interior & Exterior Refresh',
    basePrice: 180,
    duration: '2–3 Hours',
    description: 'Complete deep clean inside and out to restore factory freshness.',
    featured: false,
    features: [
      'Two-bucket pH-neutral hand wash & wheel decon',
      'Clay bar treatment for glass-smooth paint',
      'Deep interior vacuum, steam clean & UV dressing',
      'Leather conditioning & streak-free glass',
      '3-month hydrophobic spray sealant',
    ],
  },
  {
    name: 'Stage 1 Paint Enhancement',
    basePrice: 450,
    duration: '5–6 Hours',
    description: 'Removes up to 70% of swirl marks and restores deep mirror clarity.',
    featured: true,
    features: [
      'Everything in Interior & Exterior Refresh',
      'Iron fallout & tar chemical decontamination',
      'Single-stage machine polish to cut light swirls',
      '1-year SiO2 ceramic paint sealant applied',
      'Engine bay wipe-down & tire satin finish',
    ],
  },
  {
    name: '5-Year 9H Ceramic Coating',
    basePrice: 950,
    duration: '1–2 Days',
    description: 'Maximum permanent gloss, chemical resistance, and effortless washing.',
    featured: false,
    features: [
      'Full multi-stage paint correction (85%+ defect removal)',
      '2 layers of certified 9H ceramic coating on paint',
      'Ceramic coating on wheel faces & windshield',
      'Registered on Carfax & 5-year warranty certificate',
      'Complimentary first maintenance wash after 14 days',
    ],
  },
];

export default function Services({ onSelectPackage }) {
  const [selectedSize, setSelectedSize] = useState(vehicleMultipliers[0]);

  return (
    <section id="services" className="py-20 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest">
            Instant Estimate
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Detailing & Ceramic Packages
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Select your vehicle size below for transparent studio or mobile pricing.
          </p>
        </div>

        {/* Interactive Vehicle Size Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 rounded-xl bg-zinc-900 border border-zinc-800">
            {vehicleMultipliers.map((size) => {
              const active = selectedSize.id === size.id;
              return (
                <button
                  key={size.id}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-amber-500 text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {size.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => {
            const finalPrice = pkg.basePrice + selectedSize.offset;
            return (
              <div
                key={pkg.name}
                className={`relative rounded-2xl p-7 flex flex-col justify-between transition-transform hover:-translate-y-1 ${
                  pkg.featured
                    ? 'bg-zinc-900 border-2 border-amber-500 shadow-2xl shadow-amber-500/10'
                    : 'bg-zinc-900/60 border border-zinc-800'
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-zinc-950 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                    <span>Est. Time: {pkg.duration}</span>
                    <span className="text-amber-500/90">{selectedSize.label}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                  <p className="text-zinc-400 text-sm mb-6">{pkg.description}</p>

                  <div className="mb-6 pb-6 border-b border-zinc-800">
                    <span className="text-4xl font-bold text-white">${finalPrice}</span>
                    <span className="text-zinc-500 text-sm ml-2">total est.</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  onClick={() =>
                    onSelectPackage?.(
                      `${pkg.name} — ${selectedSize.label} ($${finalPrice})`
                    )
                  }
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg font-semibold text-sm transition-colors ${
                    pkg.featured
                      ? 'bg-amber-500 hover:bg-amber-400 text-zinc-950'
                      : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                  }`}
                >
                  <span>Book {selectedSize.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}