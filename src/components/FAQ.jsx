import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Do you need access to my water or electricity for mobile appointments?',
    answer:
      'No. Our mobile detailing vans carry a 100-gallon spot-free deionized water tank and a quiet onboard generator. We can detail your car in your driveway or office parking lot completely self-contained.',
  },
  {
    question: 'How long does a ceramic coating appointment take?',
    answer:
      'Our 5-Year 9H Ceramic Coating requires full decontamination, machine paint correction, and curing time. Plan for 1 to 2 full days at our studio so the coating bonds properly away from dust and moisture.',
  },
  {
    question: 'What happens if it rains on the day of my mobile detail?',
    answer:
      'If heavy rain is forecasted and you do not have covered garage space, we will reschedule your appointment to the next available slot at zero extra charge—or move your appointment into our indoor studio.',
  },
  {
    question: 'How do I wash my car after getting a ceramic coating?',
    answer:
      'Avoid automatic brush car washes, which scratch the coating. Use a pH-neutral car shampoo and microfiber wash mitt every 2–3 weeks, and bring your vehicle back for your complimentary 14-day inspection wash.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 border-b border-zinc-800/80 bg-zinc-900/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 space-y-3">
          <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest">
            Common Questions
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-white hover:text-amber-400 transition-colors"
                >
                  <span className="text-sm sm:text-base pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-zinc-800/60 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}