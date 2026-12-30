"use client";

import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlineChatAlt2, HiOutlineLocationMarker } from "react-icons/hi";
import { toast } from "sonner";

export default function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.info("Coming soon! We're working on this feature.");
  };

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-ink mb-6"
        >
          Get in <span className="text-coral">Touch</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xl text-muted max-w-2xl mx-auto"
        >
          Have questions about your itinerary or need support? Our team is here to help you navigate your journey.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-1 space-y-6"
        >
          <div className="card p-6 flex items-start space-x-4">
            <div className="flex-shrink-0 w-12 h-12 bg-coral-tint rounded-full flex items-center justify-center">
              <HiOutlineMail className="h-6 w-6 text-coral" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ink">Email Us</h3>
              <p className="text-muted mt-1">For general inquiries and support.</p>
              <a href="mailto:support@voyageai.com" className="text-coral hover:text-coral-deep mt-2 inline-block font-medium">
                support@voyageai.com
              </a>
            </div>
          </div>

          <div className="card p-6 flex items-start space-x-4">
            <div className="flex-shrink-0 w-12 h-12 bg-lagoon-tint rounded-full flex items-center justify-center">
              <HiOutlineChatAlt2 className="h-6 w-6 text-lagoon" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ink">Live Chat</h3>
              <p className="text-muted mt-1">Available 24/7 for premium members.</p>
              <button
                onClick={() => toast.info("Coming soon! Live chat will be available in a future update.")}
                className="text-lagoon hover:text-coral-deep mt-2 inline-block font-medium"
              >
                Start a conversation
              </button>
            </div>
          </div>

          <div className="card p-6 flex items-start space-x-4">
            <div className="flex-shrink-0 w-12 h-12 bg-sun-tint rounded-full flex items-center justify-center">
              <HiOutlineLocationMarker className="h-6 w-6 text-sun-deep" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ink">Office</h3>
              <p className="text-muted mt-1">Come say hi at our headquarters.</p>
              <p className="text-soft mt-2 font-medium">
                123 AI Boulevard<br />
                San Francisco, CA 94105
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="lg:col-span-2"
        >
          <div className="card p-8 md:p-10">
            <h2 className="text-2xl font-bold text-ink mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="label">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    className="field"
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="label">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    className="field"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="field"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="label">Subject</label>
                <input
                  type="text"
                  id="subject"
                  className="field"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label htmlFor="message" className="label">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="field resize-none"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full"
              >
                Send Message
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
