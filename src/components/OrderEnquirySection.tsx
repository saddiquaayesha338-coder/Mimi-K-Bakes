import React, { useMemo, useState } from "react";
import { Check, Instagram, MessageCircle, Send } from "lucide-react";
import {
  CUPCAKE_FLAVOURS,
  INSTAGRAM_URL,
  OFFICIAL_PRICING,
  WHATSAPP_BASE_URL,
} from "../data/bakeryData";

interface OrderEnquirySectionProps {
  selectedBoxId: string;
  onSelectBoxId: (id: string) => void;
  selectedFlavours: string[];
  onToggleFlavour: (flavourName: string) => void;
}

export const OrderEnquirySection: React.FC<OrderEnquirySectionProps> = ({
  selectedBoxId,
  onSelectBoxId,
  selectedFlavours,
  onToggleFlavour,
}) => {
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [customNotes, setCustomNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeBox = useMemo(
    () => OFFICIAL_PRICING.find((b) => b.id === selectedBoxId) ?? OFFICIAL_PRICING[2],
    [selectedBoxId]
  );

  const whatsappHref = useMemo(() => {
    const flavourSummary = activeBox.isCakePops
      ? "White chocolate & gold cake pops"
      : selectedFlavours.length > 0
      ? selectedFlavours.join(" & ")
      : "To be confirmed";

    const lines = [
      `Hello Mimi K. Bakes, I would like to enquire about an order:`,
      `• Selection: ${activeBox.title} ($${activeBox.price})`,
      `• Flavour(s): ${flavourSummary}`,
      eventDate ? `• Preferred Date: ${eventDate}` : null,
      customerName ? `• Name: ${customerName}` : null,
      customNotes ? `• Notes: ${customNotes}` : null,
    ].filter(Boolean);

    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [activeBox, selectedFlavours, eventDate, customerName, customNotes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedRef(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: customerName,
          contact: customerContact,
          boxOption: `${activeBox.title} ($${activeBox.price})`,
          flavours: activeBox.isCakePops ? ["Cake Pops"] : selectedFlavours,
          eventDate,
          notes: customNotes,
        }),
      });
      const data = (await res.json()) as {
        reference?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit your enquiry.");
        return;
      }
      setSubmittedRef(
        data.message || `Enquiry ${data.reference ?? ""} saved. Thank you!`
      );
      setCustomerName("");
      setCustomerContact("");
      setEventDate("");
      setCustomNotes("");
    } catch {
      setErrorMsg("Network error while sending your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 border-t border-[#B99A7B]/25 bg-[#F5EFE5]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-xs tracking-[0.18em] uppercase text-[#76513B] mb-2">
            Enquiries &amp; Ordering
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#382419]">
            Reserve Your Cupcake Box
          </h2>
          <p className="text-base text-[#76513B] mt-3 leading-relaxed">
            Configure your box size and flavours below, then send a custom enquiry or message Mimi K. Bakes directly via WhatsApp or Instagram DM for Sydney pickup.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Interactive Box & Flavour Configurator */}
          <div className="lg:col-span-6 bg-[#EFE6D8] border border-[#B99A7B]/35 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-serif text-2xl text-[#382419] mb-4">
                1. Choose Your Box
              </h3>
              <div className="space-y-2.5">
                {OFFICIAL_PRICING.map((tier) => {
                  const selected = tier.id === activeBox.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => onSelectBoxId(tier.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                        selected
                          ? "bg-[#382419] text-[#F5EFE5] border-[#382419]"
                          : "bg-[#F5EFE5] text-[#382419] border-[#B99A7B]/40 hover:border-[#76513B]"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold">{tier.title}</p>
                        <p
                          className={`text-xs mt-0.5 ${
                            selected ? "text-[#E5D5C1]/85" : "text-[#76513B]"
                          }`}
                        >
                          {tier.summary}
                        </p>
                      </div>
                      <span className="font-mono text-base font-medium tabular-nums shrink-0">
                        ${tier.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {!activeBox.isCakePops && (
              <div className="pt-5 border-t border-[#B99A7B]/25">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h3 className="font-serif text-2xl text-[#382419]">
                    2. Select Flavour{activeBox.maxFlavours > 1 ? "s" : ""}
                  </h3>
                  <span className="text-xs text-[#76513B]">
                    {activeBox.maxFlavours === 2
                      ? `Maximum 2 different flavours (${selectedFlavours.length}/2 selected)`
                      : `1 flavour per box (${selectedFlavours.length}/1 selected)`}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CUPCAKE_FLAVOURS.map((flavour) => {
                    const isPicked = selectedFlavours.includes(flavour.name);
                    return (
                      <button
                        key={flavour.id}
                        type="button"
                        onClick={() => onToggleFlavour(flavour.name)}
                        className={`px-3 py-2 text-left text-xs font-medium rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          isPicked
                            ? "bg-[#76513B] text-[#F5EFE5] border-[#76513B]"
                            : "bg-[#F5EFE5] text-[#382419] border-[#B99A7B]/35 hover:border-[#76513B]"
                        }`}
                      >
                        <span className="truncate">{flavour.name}</span>
                        {isPicked && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Enquiry Form + Direct WhatsApp & Instagram Links */}
          <div className="lg:col-span-6 bg-[#E5D5C1]/55 border border-[#B99A7B]/40 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#B99A7B]/30">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#76513B]">
                  Order Summary
                </p>
                <p className="font-serif text-2xl text-[#382419] mt-0.5">
                  {activeBox.title}
                </p>
                <p className="text-xs text-[#76513B] mt-1">
                  {activeBox.isCakePops
                    ? "25 handcrafted cake pops"
                    : selectedFlavours.length > 0
                    ? `Flavour: ${selectedFlavours.join(" & ")}`
                    : "Select your preferred flavour on the left"}
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#76513B] block">Official Price</span>
                <span className="font-mono text-3xl font-medium tabular-nums text-[#382419]">
                  ${activeBox.price}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-xs font-medium text-[#76513B] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Amelia K."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE5] border border-[#B99A7B]/45 rounded-lg text-[#382419] focus:outline-none focus:border-[#382419]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="order-contact"
                    className="block text-xs font-medium text-[#76513B] mb-1.5"
                  >
                    Phone or Instagram Handle
                  </label>
                  <input
                    id="order-contact"
                    type="text"
                    required
                    value={customerContact}
                    onChange={(e) => setCustomerContact(e.target.value)}
                    placeholder="04XX XXX XXX or @handle"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE5] border border-[#B99A7B]/45 rounded-lg text-[#382419] focus:outline-none focus:border-[#382419]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-date"
                  className="block text-xs font-medium text-[#76513B] mb-1.5"
                >
                  Preferred Pickup / Event Date
                </label>
                <input
                  id="order-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE5] border border-[#B99A7B]/45 rounded-lg text-[#382419] focus:outline-none focus:border-[#382419]"
                />
              </div>

              <div>
                <label
                  htmlFor="order-notes"
                  className="block text-xs font-medium text-[#76513B] mb-1.5"
                >
                  Custom Decoration Notes or Message
                </label>
                <textarea
                  id="order-notes"
                  rows={3}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Share colour palette, plaque wording (e.g. Happy Birthday), or dietary notes..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE5] border border-[#B99A7B]/45 rounded-lg text-[#382419] focus:outline-none focus:border-[#382419]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-sm text-[#7A2D2A]">
                  {errorMsg}
                </p>
              )}

              {submittedRef && (
                <div className="flex items-center gap-2 text-sm text-[#382419] bg-[#F5EFE5] border border-[#76513B]/40 rounded-lg px-4 py-3">
                  <Check className="w-4 h-4 text-[#76513B] shrink-0" />
                  <span>{submittedRef}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium rounded-lg bg-[#382419] text-[#F5EFE5] hover:bg-[#76513B] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Sending..." : "Submit Order Enquiry"}
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium rounded-lg bg-[#76513B] text-[#F5EFE5] hover:bg-[#382419] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order via WhatsApp
                </a>
              </div>
            </form>

            <div className="mt-6 pt-5 border-t border-[#B99A7B]/30 flex flex-wrap items-center justify-between gap-3 text-xs text-[#76513B]">
              <span>Sydney, Australia · Enquiries &amp; orders also via Instagram DM</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#382419] hover:text-[#76513B] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                @mimi.k.bakes
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
