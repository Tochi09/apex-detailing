import BeforeAfterSlider from './BeforeAfterSlider';

const showcaseItems = [
  {
    title: 'Swirl & Scratch Elimination',
    vehicle: '2023 BMW M3 Competition',
    tag: 'Stage 1 Paint Correction',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80',
    metric: '85% Clearcoat Defect Removal',
  },
  {
    title: 'Deep Hydrophobic Gloss',
    vehicle: '2024 Porsche 911 Carrera',
    tag: '5-Year 9H Ceramic Coating',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
    metric: '115° Water Contact Angle',
  },
  {
    title: 'Full Cabin Steam & Paint Decontamination',
    vehicle: '2024 Porsche 911 GT3 RS',
    tag: 'Interior & Exterior Refresh',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=900&q=80',
    metric: 'Factory Gloss & Odor-Free Cabin',
  },
];

export default function Results() {
  return (
    <section id="results" className="py-20 border-b border-zinc-800/80 bg-zinc-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest">
              Recent Studio Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Proven Showroom Results
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md">
            Every vehicle is inspected under high-CRI detailing lights before delivery to ensure zero holograms or missed spots.
          </p>
        </div>

        <BeforeAfterSlider />

        <div className="grid md:grid-cols-3 gap-6">
          {showcaseItems.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.vehicle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-zinc-950/85 backdrop-blur text-amber-400 text-xs font-medium px-3 py-1 rounded-full border border-zinc-800">
                  {item.tag}
                </span>
              </div>
              <div className="p-5 space-y-2">
                <p className="text-xs text-zinc-400">{item.vehicle}</p>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs font-semibold text-amber-500 pt-1">{item.metric}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}