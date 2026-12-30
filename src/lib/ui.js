export const CATEGORY_STYLES = {
  Cultural: "bg-coral text-white",
  Romantic: "bg-coral-tint text-coral-deep",
  Tropical: "bg-lagoon text-white",
  Adventure: "bg-sun text-night",
  Nature: "bg-lagoon-tint text-lagoon-deep",
  Urban: "bg-surface text-ink",
  Historical: "bg-sun-tint text-sun-deep",
};

export const STATUS_STYLES = {
  Upcoming: "bg-sun text-night",
  Completed: "bg-lagoon text-white",
  Planning: "bg-surface text-ink ring-1 ring-line",
};

export const unsplash = (id, width = 1600) =>
  `https://images.unsplash.com/${id}?w=${width}&auto=format&fit=crop`;

export const FALLBACK_IMAGE = unsplash("photo-1493976040374-85c8e12f0c0e", 1200);

export const getInitials = (name) =>
  name ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "U";

// Carries a chosen place into the planner, surviving the login or sign-up step.
const PLANNER_KEY = "voyageai:planner-destination";
export const rememberDestination = (place) => sessionStorage.setItem(PLANNER_KEY, place);
export const takeDestination = () => {
  const place = sessionStorage.getItem(PLANNER_KEY) || "";
  sessionStorage.removeItem(PLANNER_KEY);
  return place;
};
export const pathAfterAuth = () => (sessionStorage.getItem(PLANNER_KEY) ? "/ai-planner" : "/dashboard");

export const formatDate = (value, options = { month: "short", day: "numeric", year: "numeric" }) =>
  value ? new Date(value).toLocaleDateString("en-US", options) : "—";

export const formatMoney = (value) => `$${Number(value || 0).toLocaleString("en-US")}`;
