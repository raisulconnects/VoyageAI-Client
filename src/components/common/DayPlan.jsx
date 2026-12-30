const TONES = ["bg-coral text-white", "bg-sun text-night", "bg-lagoon text-white"];

export default function DayPlan({ days = [] }) {
  return (
    <ol className="space-y-8">
      {days.map((day, i) => (
        <li key={day.day ?? i} className="flex gap-4 sm:gap-6">
          <span className={`flex size-14 flex-shrink-0 flex-col items-center justify-center rounded-2xl leading-none ${TONES[i % TONES.length]}`}>
            <span className="text-xs font-semibold">Day</span>
            <span className="font-display text-2xl font-extrabold">{day.day}</span>
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-xl font-bold">{day.title}</h3>
            <ul className="mt-2 divide-y divide-line">
              {day.activities?.map((activity, j) => <li key={j} className="py-2.5 leading-relaxed text-soft">{activity}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
