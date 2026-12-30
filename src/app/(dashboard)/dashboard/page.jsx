"use client";

import Link from "next/link";
import { HiArrowRight, HiOutlinePlus, HiOutlineSparkles } from "react-icons/hi";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import NoTripsCard from "@/components/sections/NoTripsCard";
import TripCard from "@/components/cards/TripCard";
import PlaceImage from "@/components/common/PlaceImage";
import { formatDate, formatMoney } from "@/lib/ui";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

const COLORS = ['#d83a12', 'var(--text-color-lagoon)', '#ffc53d', '#4f83d1', '#7cc4bd', '#f39a7e'];

const TOOLTIP = {
  contentStyle: { background: 'var(--color-surface)', borderColor: 'var(--color-line)', borderRadius: 12, color: 'var(--text-color-ink)' },
  itemStyle: { color: 'var(--text-color-ink)' },
};

const daysUntil = (date) => Math.ceil((new Date(date) - new Date()) / 86400000);

function aggregateBudgetBreakdown(trips) {
  const merged = {};
  for (const trip of trips) {
    if (!trip.budgetBreakdown) continue;
    for (const item of trip.budgetBreakdown) {
      merged[item.name] = (merged[item.name] || 0) + item.value;
    }
  }
  return Object.entries(merged)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

function getLatestExpenses(trips) {
  const sorted = [...trips]
    .filter(t => t.expenses && t.expenses.length > 0)
    .sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
  return sorted[0]?.expenses || [];
}

function formatCurrency(val) {
  if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
  return `$${val}`;
}

export default function DashboardPage() {
  const { user } = useAuth();

  const { data: statsData, isLoading: isStatsLoading } = useQuery({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      const res = await api.get("/dashboard/stats");
      return res.data.data;
    }
  });

  const { data: tripsData = [], isLoading: isTripsLoading } = useQuery({
    queryKey: ["trips"],
    queryFn: async () => {
      const res = await api.get("/trips");
      return res.data.data;
    }
  });

  const stats = [
    { name: "Trips", value: statsData?.totalTrips || 0, tone: "bg-coral-tint text-coral-deep dark:bg-coral dark:text-white" },
    { name: "Countries on your list", value: statsData?.countriesVisited || 0, tone: "bg-lagoon-tint text-lagoon-deep dark:bg-lagoon dark:text-white" },
    { name: "Total budgeted", value: formatMoney(statsData?.totalSpent), tone: "bg-sun-tint text-sun-deep dark:bg-sun dark:text-night" },
    { name: "Days until next trip", value: statsData?.upcomingDays ?? "None", tone: "bg-sky-tint text-sky-deep dark:bg-[#3567c6] dark:text-white" },
  ];

  const budgetData = aggregateBudgetBreakdown(tripsData);
  const totalBudget = budgetData.reduce((sum, item) => sum + item.value, 0);
  const expenseData = getLatestExpenses(tripsData);

  // Filter for only upcoming trips
  const upcomingTrips = tripsData
    .filter(t => new Date(t.startDate) > new Date())
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
    .slice(0, 3);
  const [nextTrip, ...laterTrips] = upcomingTrips;
  const daysToGo = nextTrip ? daysUntil(nextTrip.startDate) : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="page-title">{user?.name ? `Hi, ${user.name.split(" ")[0]}` : "Your travels"}</h1>
        <div className="flex flex-wrap gap-3">
          <Link href="/add-destination" className="btn btn-secondary"><HiOutlinePlus className="size-5" /> Add a trip</Link>
          <Link href="/ai-planner" className="btn btn-primary"><HiOutlineSparkles className="size-5" /> Plan with AI</Link>
        </div>
      </div>

      {isTripsLoading ? (
        <div className="h-80 animate-pulse rounded-3xl bg-lagoon-tint" />
      ) : nextTrip ? (
        <Link href={`/dashboard/trips/${nextTrip._id}`} className="group relative isolate flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-9">
          <span className="absolute inset-0 -z-10">
            <PlaceImage src={nextTrip.coverImage} alt="" sizes="(max-width: 768px) 100vw, 75vw" loading="eager" className="transition-transform duration-500 group-hover:scale-102" />
            <span className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/30 to-ink/10" />
          </span>
          <span className="sunset w-fit rounded-2xl px-5 py-3 text-night">
            <span className="font-display text-3xl font-extrabold tracking-tight">{daysToGo}</span>
            <span className="ml-2 font-semibold">{daysToGo === 1 ? "day to go" : "days to go"}</span>
          </span>
          <span>
            <h2 className="text-3xl font-bold sm:text-5xl">{nextTrip.title}</h2>
            <span className="mt-2 flex flex-wrap items-center gap-x-3 text-lg">
              {nextTrip.destination}, {formatDate(nextTrip.startDate)}
              <span className="inline-flex items-center gap-1 font-bold text-sun">Open trip <HiArrowRight /></span>
            </span>
          </span>
        </Link>
      ) : (
        <NoTripsCard />
      )}

      <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className={`flex flex-col-reverse justify-end rounded-2xl p-5 sm:p-6 ${stat.tone}`}>
            <dt className="font-semibold">{stat.name}</dt>
            <dd className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {isStatsLoading ? <span className="block h-9 w-16 animate-pulse rounded-lg bg-current/15" /> : stat.value}
            </dd>
          </div>
        ))}
      </dl>

      {laterTrips.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Coming up after that</h2>
            <Link href="/my-trips" className="link">See all trips</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {laterTrips.map((trip) => <TripCard key={trip._id} trip={trip} />)}
          </div>
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <section className="card min-w-0 p-6">
          <h2 className="mb-6 text-2xl font-bold">Latest trip spending</h2>
          {expenseData.length === 0 ? (
            <p className="flex h-64 items-center justify-center rounded-xl bg-mist px-6 text-center text-soft">Expenses you log on a trip will show up here.</p>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={expenseData}>
                  <CartesianGrid stroke="var(--color-line)" vertical={false} />
                  <XAxis dataKey="day" stroke="var(--color-muted)" fontSize={13} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--color-muted)" fontSize={13} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <RechartsTooltip {...TOOLTIP} cursor={{ fill: 'var(--color-mist)' }} formatter={(value) => [formatMoney(value), "Spent"]} />
                  <Bar isAnimationActive={false} dataKey="amount" fill="var(--text-color-lagoon)" radius={[6, 6, 0, 0]} maxBarSize={56} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        <section className="card min-w-0 p-6">
          <h2 className="mb-6 text-2xl font-bold">Where the budget goes</h2>
          {budgetData.length === 0 ? (
            <p className="flex h-64 items-center justify-center rounded-xl bg-mist px-6 text-center text-soft">Trips with a budget breakdown will be totalled here.</p>
          ) : (
            <>
              <div className="relative h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie isAnimationActive={false} data={budgetData} cx="50%" cy="50%" innerRadius={66} outerRadius={94} paddingAngle={2} dataKey="value" stroke="none">
                      {budgetData.map((entry, index) => <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />)}
                    </Pie>
                    <RechartsTooltip {...TOOLTIP} formatter={(value) => formatMoney(value)} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-2xl font-bold">{formatCurrency(totalBudget)}</span>
                  <span className="text-sm text-muted">Total</span>
                </div>
              </div>
              <ul className="mt-5 space-y-2">
                {budgetData.map((item, idx) => (
                  <li key={item.name} className="flex items-center gap-3">
                    <span className="size-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="text-soft">{item.name}</span>
                    <span className="ml-auto font-bold">{formatMoney(item.value)}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
