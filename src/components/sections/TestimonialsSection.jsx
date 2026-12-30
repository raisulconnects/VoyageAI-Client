const testimonials = [
  {
    name: "Sarah L.",
    role: "Solo Traveler",
    avatar: "SL",
    content:
      "VoyageAI planned my entire 10-day Japan trip in under 5 minutes. The AI even knew about a cherry blossom festival in the area and added it to my itinerary. Absolutely incredible!",
  },
  {
    name: "Marcus T.",
    role: "Digital Nomad",
    avatar: "MT",
    content:
      "I've used dozens of travel apps. VoyageAI is the first one that actually feels like talking to a knowledgeable local friend. The AI chat is genuinely useful, not just a gimmick.",
  },
  {
    name: "Priya K.",
    role: "Family Traveler",
    avatar: "PK",
    content:
      "Planning a family trip with two toddlers used to be a nightmare. VoyageAI tailored everything — kid-friendly spots, nap-friendly schedules, even restaurant recommendations. A lifesaver!",
  },
];

const tones = ["bg-coral-tint", "bg-sun-tint", "bg-lagoon-tint"];

export default function TestimonialsSection() {
  return (
    <section className="wrap pb-20 lg:pb-28">
      <h2 className="mb-10 text-4xl font-bold sm:text-5xl">What travelers say</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <figure key={t.name} className={`flex flex-col justify-between gap-8 rounded-2xl p-7 ${tones[i % tones.length]}`}>
            <blockquote className="text-lg leading-relaxed">“{t.content}”</blockquote>
            <figcaption className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-strong text-sm font-bold text-white">{t.avatar}</span>
              <span><span className="block font-bold">{t.name}</span><span className="text-soft">{t.role}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
