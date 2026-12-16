import React, { useEffect, useState } from "react";
import { Check, Coffee } from "lucide-react";
import { BRAND_ASSETS, CUPCAKE_FLAVOURS } from "../data/bakeryData";
import { EditorialPhoto } from "./ArtisanVisuals";

const ROAST_OPTIONS = [
  "Light Floral Filter Roast",
  "Medium Espresso Roast",
  "Rich Mocha Dark Roast",
  "Swiss Water Decaf Blend",
];

export const CoffeeWaitlistSection: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roastPreference, setRoastPreference] = useState(ROAST_OPTIONS[1]);
  const [cupcakePairing, setCupcakePairing] = useState("Tiramisu");
  const [waitlistCount, setWaitlistCount] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/waitlist")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number } | null) => {
        if (active && typeof data?.count === "number") {
          setWaitlistCount(data.count);
        }
      })
      .catch(() => {
        // Ignore silent fetch error on mount
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setConfirmation(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          roastPreference,
          cupcakePairing,
        }),
      });
      const data = (await res.json()) as {
        message?: string;
        count?: number;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Unable to save waitlist signup.");
        return;
      }
      if (typeof data.count === "number") {
        setWaitlistCount(data.count);
      }
      setConfirmation(data.message || "You are on the neighborhood roastery waitlist.");
      setName("");
      setEmail("");
    } catch {
      setError("Network error while saving your signup.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="roastery-waitlist"
      className="py-24 px-6 border-t border-[#B99A7B]/25 bg-[#EFE6D8]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Editorial Roastery Hero Photography */}
        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#B99A7B]/35 bg-[#E5D5C1]">
          <EditorialPhoto
            src={BRAND_ASSETS.roasteryHero}
            alt="Sunlit neighborhood coffee roastery pour-over paired with a Mimi K. Bakes vanilla cupcake"
            className="w-full h-full min-h-[340px] object-cover"
          />
        </div>

        {/* Calm Waitlist Form */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#76513B] mb-2">
            <Coffee className="w-3.5 h-3.5" />
            <span>Neighborhood Roastery Pairing</span>
            {waitlistCount !== null && waitlistCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{waitlistCount} neighbours joined</span>
              </>
            )}
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-[#382419]">
            Slow Mornings &amp; Small-Batch Roasts
          </h2>
          <p className="text-sm sm:text-base text-[#76513B] leading-relaxed mt-3 max-w-xl">
            Join the waitlist for our upcoming neighborhood coffee roastery subscription—freshly roasted single-origin beans curated specifically to pair with Mimi K. Bakes cupcakes.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="waitlist-name"
                  className="block text-xs font-medium text-[#76513B] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="waitlist-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Clara Bennett"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE5] border border-[#B99A7B]/45 rounded-lg text-[#382419] focus:outline-none focus:border-[#382419]"
                />
              </div>
              <div>
                <label
                  htmlFor="waitlist-email"
                  className="block text-xs font-medium text-[#76513B] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="clara@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE5] border border-[#B99A7B]/45 rounded-lg text-[#382419] focus:outline-none focus:border-[#382419]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="waitlist-roast"
                  className="block text-xs font-medium text-[#76513B] mb-1.5"
                >
                  Preferred Roast
                </label>
                <select
                  id="waitlist-roast"
                  value={roastPreference}
                  onChange={(e) => setRoastPreference(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE5] border border-[#B99A7B]/45 rounded-lg text-[#382419] focus:outline-none focus:border-[#382419]"
                >
                  {ROAST_OPTIONS.map((roast) => (
                    <option key={roast} value={roast}>
                      {roast}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="waitlist-pairing"
                  className="block text-xs font-medium text-[#76513B] mb-1.5"
                >
                  Cupcake Pairing Note
                </label>
                <select
                  id="waitlist-pairing"
                  value={cupcakePairing}
                  onChange={(e) => setCupcakePairing(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE5] border border-[#B99A7B]/45 rounded-lg text-[#382419] focus:outline-none focus:border-[#382419]"
                >
                  {CUPCAKE_FLAVOURS.map((flavour) => (
                    <option key={flavour.id} value={flavour.name}>
                      {flavour.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm text-[#7A2D2A]">
                {error}
              </p>
            )}

            {confirmation && (
              <div className="flex items-center gap-2 text-sm text-[#382419] bg-[#F5EFE5] border border-[#76513B]/35 rounded-lg px-4 py-3">
                <Check className="w-4 h-4 text-[#76513B] shrink-0" />
                <span>{confirmation}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 text-sm font-medium rounded-lg bg-[#382419] text-[#F5EFE5] hover:bg-[#76513B] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting ? "Saving Signup..." : "Join the Roastery Waitlist"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
