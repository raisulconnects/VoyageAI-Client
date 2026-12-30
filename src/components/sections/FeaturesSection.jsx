import { HiOutlineChartPie, HiOutlineChatAlt2, HiOutlineCollection } from "react-icons/hi";

const features = [
  { icon: HiOutlineChatAlt2, title: "A travel chat that keeps up", text: "Ask about food, customs, packing or getting around, and keep asking follow-ups.", tone: "bg-coral text-white" },
  { icon: HiOutlineChartPie, title: "A budget you can see", text: "Set a budget per trip and see where the money goes on your dashboard.", tone: "bg-sun text-night" },
  { icon: HiOutlineCollection, title: "Every trip in one place", text: "Planning, upcoming and completed trips, with your favourites saved for later.", tone: "bg-lagoon-deep text-white" },
];

export default function FeaturesSection() {
  return (
    <section className="wrap py-20 lg:py-28">
      <h2 className="mb-10 max-w-2xl text-4xl font-bold sm:text-5xl">Keep the whole trip together</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className={`flex min-h-72 flex-col justify-between rounded-2xl p-7 ${f.tone}`}>
            <f.icon className="size-10" />
            <div>
              <h3 className="text-2xl font-bold">{f.title}</h3>
              <p className="mt-2 text-lg">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
