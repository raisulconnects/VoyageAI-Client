"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  HiOutlineSparkles,
  HiOutlineLocationMarker,
  HiOutlineCalendar,
  HiOutlineCurrencyDollar,
  HiOutlinePaperAirplane,
  HiOutlineSave,
} from "react-icons/hi";
import Input from "@/components/common/Input";
import Modal from "@/components/common/Modal";
import DayPlan from "@/components/common/DayPlan";
import { ChatBubble, TypingDots } from "@/components/common/Chat";
import { takeDestination, unsplash } from "@/lib/ui";
import api from "@/lib/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const TRAVEL_STYLES = [
  ["balanced", "A bit of everything"],
  ["cultural", "Culture and history"],
  ["relaxing", "Slow and relaxing"],
  ["adventure", "Adventure"],
  ["foodie", "Food"],
];

export default function AIPlannerPage() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [itinerary, setItinerary] = useState(null);
  const [formMeta, setFormMeta] = useState({ destination: "", duration: 0, budget: 0 });

  // Chat state
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [isRefining, setIsRefining] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const chatEndRef = useRef(null);
  const destinationRef = useRef(null);

  useEffect(() => {
    const place = takeDestination();
    if (place && destinationRef.current) destinationRef.current.value = place;
  }, []);

  useEffect(() => {
    if (chatMessages.length > 1) chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [chatMessages, isRefining]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      destination: formData.get("destination"),
      duration: Number(formData.get("duration")),
      budget: Number(formData.get("budget")),
      travelStyle: formData.get("travelStyle"),
      specialRequests: formData.get("specialRequests"),
    };

    setIsGenerating(true);
    setItinerary(null);
    setChatMessages([]);

    try {
      const res = await api.post("/ai/plan", data);
      setItinerary(res.data.data);
      setFormMeta({ destination: data.destination, duration: data.duration, budget: data.budget });
      setChatMessages([
        { id: 1, role: "ai", content: "Here's your itinerary! Want to tweak anything? Tell me what to change and I'll update it." },
      ]);
      setShowModal(true);
    } catch (err) {
      toast.error(err.message || "Failed to generate itinerary. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefine = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || isRefining || !itinerary) return;

    const userMsg = { id: Date.now(), role: "user", content: chatInput };
    setChatMessages((prev) => [...prev, userMsg]);
    const instructions = chatInput;
    setChatInput("");
    setIsRefining(true);

    try {
      const res = await api.post("/ai/refine", { itinerary, instructions });
      setItinerary(res.data.data);
      setChatMessages((prev) => [
        ...prev,
        { id: Date.now(), role: "ai", content: "Done! I've updated the itinerary above." },
      ]);
    } catch (err) {
      toast.error(err.message || "Failed to refine itinerary.");
      setChatMessages((prev) => [
        ...prev,
        { id: Date.now(), role: "ai", content: "Sorry, I couldn't process that change. Please try again." },
      ]);
    } finally {
      setIsRefining(false);
    }
  };

  const handleSave = async () => {
    if (!itinerary) return;
    setIsSaving(true);

    const today = new Date();
    const endDate = new Date(today);
    endDate.setDate(endDate.getDate() + formMeta.duration);

    try {
      await api.post("/trips", {
        title: itinerary.title,
        destination: formMeta.destination,
        startDate: today.toISOString(),
        endDate: endDate.toISOString(),
        budget: formMeta.budget,
        itinerary: itinerary.days,
      });
      toast.success("Trip saved successfully!");
      setShowModal(false);
      router.push("/my-trips");
    } catch (err) {
      toast.error(err.message || "Failed to save trip.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="page-title">Plan a trip with AI</h1>
        <p className="mt-2 max-w-2xl text-lg text-soft">Fill in the basics and you&apos;ll get a day-by-day itinerary you can edit by chatting.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[5fr_4fr]">
        <form onSubmit={handleGenerate} className="card space-y-6 p-6 sm:p-8">
          <Input ref={destinationRef} id="destination" name="destination" label="Where do you want to go?" placeholder="Kyoto, Japan" icon={HiOutlineLocationMarker} required />

          <div className="grid gap-5 sm:grid-cols-2">
            <Input id="duration" name="duration" label="How many days?" type="number" min="1" placeholder="7" icon={HiOutlineCalendar} required />
            <Input id="budget" name="budget" label="Budget in USD" type="number" min="0" placeholder="2000" icon={HiOutlineCurrencyDollar} required />
          </div>

          <fieldset>
            <legend className="label">Travel style</legend>
            <div className="flex flex-wrap gap-2">
              {TRAVEL_STYLES.map(([value, name]) => (
                <label key={value} className="flex min-h-11 cursor-pointer items-center rounded-full bg-mist px-4 dark:bg-lagoon-tint font-semibold transition-colors hover:bg-lagoon-tint has-checked:bg-strong has-checked:text-white dark:has-checked:bg-sun dark:has-checked:text-night has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-lagoon">
                  <input type="radio" name="travelStyle" value={value} defaultChecked={value === "balanced"} className="sr-only" />
                  {name}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="specialRequests" className="label">Anything else we should know? (optional)</label>
            <textarea id="specialRequests" name="specialRequests" rows={3} className="field resize-none" placeholder="Vegetarian food only, no early mornings" />
          </div>

          <button type="submit" disabled={isGenerating} className="btn btn-primary min-h-13 w-full text-lg">
            {isGenerating ? <><span className="spinner" /> Writing your itinerary…</> : <><HiOutlineSparkles className="size-5" /> Create itinerary</>}
          </button>
        </form>

        <div className="relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl bg-ink p-6 text-white sm:p-8" aria-live="polite">
          <Image src={unsplash("photo-1493976040374-85c8e12f0c0e", 1200)} alt="Traditional street and pagoda in Kyoto at dusk" fill sizes="(max-width: 1024px) 100vw, 40vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/50 via-45% to-transparent" />
          {isGenerating ? (
            <>
              <span className="spinner mb-4" />
              <h2 className="text-3xl font-bold">Writing your itinerary</h2>
              <p className="mt-2 text-lg">Longer trips can take a minute or so. Keep this page open.</p>
            </>
          ) : itinerary ? (
            <>
              <h2 className="text-3xl font-bold">{itinerary.title}</h2>
              <p className="mt-2 text-lg">Your plan is ready but not saved yet.</p>
              <button onClick={() => setShowModal(true)} className="btn btn-sun mt-5 w-fit">Open itinerary</button>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold">Your plan opens here</h2>
              <p className="mt-2 text-lg">Read it, ask for changes, then save it to My Trips.</p>
            </>
          )}
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={itinerary?.title} maxWidth="max-w-4xl">
        {itinerary && (
          <div className="space-y-8">
            <DayPlan days={itinerary.days} />

            <section className="rounded-2xl bg-mist p-4 sm:p-6">
              <h3 className="mb-4 text-xl font-bold">Want to change something?</h3>
              <div className="mb-4 max-h-56 space-y-3 overflow-y-auto" aria-live="polite">
                {chatMessages.map((msg) => <ChatBubble key={msg.id} role={msg.role}>{msg.content}</ChatBubble>)}
                {isRefining && <TypingDots />}
                <div ref={chatEndRef} />
              </div>
              <form onSubmit={handleRefine} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  aria-label="Describe the change you want"
                  placeholder="Make day 2 slower"
                  disabled={isRefining}
                  className="field"
                />
                <button type="submit" aria-label="Send" disabled={!chatInput.trim() || isRefining} className="btn btn-primary px-4">
                  <HiOutlinePaperAirplane className="size-5 rotate-90" />
                </button>
              </form>
            </section>

            <div className="flex justify-end">
              <button onClick={handleSave} disabled={isSaving || isRefining} className="btn btn-primary w-full sm:w-auto">
                <HiOutlineSave className="size-5" /> {isSaving ? "Saving…" : "Save trip"}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
