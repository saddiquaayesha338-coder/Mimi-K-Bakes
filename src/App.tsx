import { useMemo, useState } from "react";
import { ArrowRight, Instagram, MessageCircle, X } from "lucide-react";
import { Navbar } from "./components/Navbar";
import {
  BotanicalCupcakeArtwork,
  CroppedBakeryPhoto,
  EditorialPhoto,
  MimiCrestMark,
} from "./components/ArtisanVisuals";
import { EditableLayerStudio } from "./components/EditableLayerStudio";
import { CatchCupcakesGame } from "./components/CatchCupcakesGame";
import { CoffeeWaitlistSection } from "./components/CoffeeWaitlistSection";
import { OrderEnquirySection } from "./components/OrderEnquirySection";
import {
  BRAND_ASSETS,
  CUPCAKE_FLAVOURS,
  GALLERY_ITEMS,
  INSTAGRAM_URL,
  OFFICIAL_PRICING,
  TESTIMONIAL_PLACEHOLDERS,
  WHATSAPP_BASE_URL,
  type GalleryItem,
} from "./data/bakeryData";

type MenuFilter = "All" | "Signature" | "Chocolate" | "Fruit & Spice";

export default function App() {
  const [menuFilter, setMenuFilter] = useState<MenuFilter>("All");
  const [selectedBoxId, setSelectedBoxId] = useState<string>("box-12");
  const [selectedFlavours, setSelectedFlavours] = useState<string[]>(["Biscoff"]);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredFlavours = useMemo(() => {
    if (menuFilter === "All") return CUPCAKE_FLAVOURS;
    return CUPCAKE_FLAVOURS.filter((item) => item.category === menuFilter);
  }, [menuFilter]);

  const activePricingTier = useMemo(
    () => OFFICIAL_PRICING.find((tier) => tier.id === selectedBoxId) ?? OFFICIAL_PRICING[2],
    [selectedBoxId]
  );

  const handleSelectBox = (boxId: string) => {
    setSelectedBoxId(boxId);
    const tier = OFFICIAL_PRICING.find((t) => t.id === boxId);
    if (tier && tier.maxFlavours === 1 && selectedFlavours.length > 1) {
      setSelectedFlavours([selectedFlavours[0]]);
    }
  };

  const handleToggleFlavour = (flavourName: string) => {
    const maxAllowed = activePricingTier.maxFlavours;
    setSelectedFlavours((prev) => {
      if (prev.includes(flavourName)) {
        return prev.filter((item) => item !== flavourName);
      }
      if (maxAllowed === 1) {
        return [flavourName];
      }
      if (prev.length >= maxAllowed) {
        return [prev[1], flavourName];
      }
      return [...prev, flavourName];
    });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const pickFlavourAndJump = (flavourName: string) => {
    handleToggleFlavour(flavourName);
    scrollToSection("contact");
  };

  return (
    <div className="min-h-screen bg-[#F5EFE5] text-[#382419]">
      <Navbar onOrderClick={() => scrollToSection("contact")} />

      <main>
        {/* 1. Cinematic Hero Section */}
        <section id="home" className="pt-10 pb-20 lg:pt-14 lg:pb-28 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center py-4">
              <p className="text-xs tracking-[0.2em] uppercase text-[#76513B] mb-4">
                Sydney Boutique Patisserie · @mimi.k.bakes
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl xl:text-[4.25rem] leading-[1.04] tracking-tight text-[#382419]">
                A Little Moment of Sweetness
              </h1>
              <p className="text-base sm:text-lg text-[#76513B] leading-relaxed mt-6 max-w-md">
                Handcrafted gourmet cupcakes, custom celebration boxes, and delicate cake pops baked fresh in small batches with the finest ingredients.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection("menu")}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium rounded-lg bg-[#382419] text-[#F5EFE5] hover:bg-[#76513B] transition-colors duration-200 cursor-pointer"
                >
                  Explore Our Collection
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("custom-orders")}
                  className="px-5 py-3.5 text-sm font-medium rounded-lg border border-[#B99A7B] text-[#382419] hover:bg-[#E5D5C1]/60 transition-colors duration-200 cursor-pointer"
                >
                  Custom Creations
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#B99A7B]/35 bg-[#E5D5C1]">
              <EditorialPhoto
                src={BRAND_ASSETS.heroCupcakes}
                alt="Mimi K. Bakes gourmet cupcakes including Dubai Chocolate, Biscoff, Salted Caramel, and Red Velvet on travertine stone"
                className="w-full h-full min-h-[340px] lg:min-h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Balanced Editorial Quick-Facts Strip */}
          <div className="max-w-7xl mx-auto mt-14 pt-8 border-t border-[#B99A7B]/30 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-serif text-2xl text-[#382419]">14 Signature Flavours</p>
              <p className="text-xs text-[#76513B] mt-1">Baked fresh in small batches</p>
            </div>
            <div>
              <p className="font-serif text-2xl text-[#382419]">Boxes of 4, 6 &amp; 12</p>
              <p className="text-xs text-[#76513B] mt-1">Presented in signature ivory boxes</p>
            </div>
            <div>
              <p className="font-serif text-2xl text-[#382419]">25 Cake Pops</p>
              <p className="text-xs text-[#76513B] mt-1">White chocolate &amp; golden sugar pearls</p>
            </div>
            <div>
              <p className="font-serif text-2xl text-[#382419]">Sydney Pickup</p>
              <p className="text-xs text-[#76513B] mt-1">Custom enquiries via WhatsApp &amp; DM</p>
            </div>
          </div>
        </section>

        {/* 2. Signature Cupcake Menu (All 14 Original Flavours) */}
        <section id="menu" className="py-24 px-6 border-t border-[#B99A7B]/25 bg-[#EFE6D8]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.18em] uppercase text-[#76513B] mb-2">
                  The Original Menu
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-[#382419]">
                  Signature Cupcake Collection
                </h2>
                <p className="text-base text-[#76513B] mt-3 leading-relaxed">
                  Every cupcake is crafted to order and sold exclusively in boxes of 4, 6, or 12. Select any flavour below to begin building your box.
                </p>
              </div>

              {/* Interactive Category Filter Control */}
              <div
                role="tablist"
                aria-label="Filter cupcake flavours"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E5D5C1]/75 rounded-lg border border-[#B99A7B]/30 shrink-0"
              >
                {(["All", "Signature", "Chocolate", "Fruit & Spice"] as MenuFilter[]).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={menuFilter === tab}
                      onClick={() => setMenuFilter(tab)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        menuFilter === tab
                          ? "bg-[#382419] text-[#F5EFE5]"
                          : "text-[#76513B] hover:text-[#382419]"
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredFlavours.map((flavour) => {
                const isSelected = selectedFlavours.includes(flavour.name);
                return (
                  <article
                    key={flavour.id}
                    className="group bg-[#F5EFE5] rounded-2xl overflow-hidden border border-[#B99A7B]/35 flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {flavour.photoUrl ? (
                      <CroppedBakeryPhoto
                        src={flavour.photoUrl}
                        alt={`${flavour.name} cupcake by Mimi K. Bakes`}
                        objectPosition={flavour.photoPosition}
                      />
                    ) : (
                      <BotanicalCupcakeArtwork flavour={flavour} />
                    )}

                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <p className="text-xs text-[#76513B] mb-1">
                          {flavour.category} · Boxes of 4, 6 &amp; 12
                        </p>
                        <h3 className="font-serif text-2xl font-semibold text-[#382419]">
                          {flavour.name}
                        </h3>
                        <p className="text-sm text-[#76513B] leading-relaxed mt-2">
                          {flavour.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#B99A7B]/25 flex items-center justify-between gap-3">
                        <span className="text-xs text-[#76513B]">
                          Sold by the box ($20–$85)
                        </span>
                        <button
                          type="button"
                          onClick={() => pickFlavourAndJump(flavour.name)}
                          className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isSelected
                              ? "bg-[#76513B] text-[#F5EFE5]"
                              : "bg-[#E5D5C1]/80 text-[#382419] hover:bg-[#382419] hover:text-[#F5EFE5]"
                          }`}
                        >
                          {isSelected ? "Selected for Box" : "Select Flavour"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Cupcake Box Collection & Official Pricing */}
        <section id="boxes" className="py-24 px-6 border-t border-[#B99A7B]/25 bg-[#F5EFE5]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#76513B] mb-2">
                  Official Box Pricing
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-[#382419]">
                  Curated Boxes of 4, 6 &amp; 12
                </h2>
                <p className="text-base text-[#76513B] leading-relaxed mt-4">
                  Each box is ribbon-tied and packed fresh on the day of pickup. Prices apply strictly to the curated boxes listed—individual cupcakes are not sold separately.
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#B99A7B]/35 bg-[#E5D5C1]">
                <EditorialPhoto
                  src={BRAND_ASSETS.giftBoxes}
                  alt="Mimi K. Bakes presentation boxes of 4, 6, and 12 cupcakes tied with satin ribbon"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="bg-[#EFE6D8] border border-[#B99A7B]/35 rounded-2xl divide-y divide-[#B99A7B]/25">
                {OFFICIAL_PRICING.map((tier) => (
                  <div
                    key={tier.id}
                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="max-w-md">
                      {tier.badgeText && (
                        <p className="text-xs font-medium text-[#76513B] mb-1">
                          {tier.badgeText}
                        </p>
                      )}
                      <h3 className="font-serif text-2xl text-[#382419]">
                        {tier.title}
                      </h3>
                      <p className="text-sm text-[#76513B] mt-1 leading-relaxed">
                        {tier.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono text-2xl font-medium tabular-nums text-[#382419]">
                        ${tier.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          handleSelectBox(tier.id);
                          scrollToSection("contact");
                        }}
                        className="px-4 py-2 text-xs font-medium rounded-lg bg-[#382419] text-[#F5EFE5] hover:bg-[#76513B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Select Box
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Custom Creations & Editable Layered Card Studio */}
        <section
          id="custom-orders"
          className="py-24 px-6 border-t border-[#B99A7B]/25 bg-[#E5D5C1]/50"
        >
          <div className="max-w-7xl mx-auto space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs tracking-[0.18em] uppercase text-[#76513B] mb-2">
                  Custom Creations · $85 Box of 12
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-[#382419]">
                  Bespoke Florals &amp; Personalised Plaques
                </h2>
                <p className="text-base text-[#76513B] leading-relaxed mt-4">
                  Celebrate birthdays, bridal mornings, and intimate milestones with hand-piped buttercream blooms, metallic sugar pearls, and custom fondant plaques tailored to your palette.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectBox("box-12-custom");
                      scrollToSection("contact");
                    }}
                    className="px-5 py-3 text-sm font-medium rounded-lg bg-[#382419] text-[#F5EFE5] hover:bg-[#76513B] transition-colors cursor-pointer"
                  >
                    Enquire for Custom Box ($85)
                  </button>
                  <a
                    href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                      "Hello Mimi K. Bakes! I would love to enquire about a Box of 12 with decoration or custom design ($85)."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg border border-[#76513B] text-[#382419] hover:bg-[#F5EFE5] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Consultation
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="group bg-[#F5EFE5] rounded-2xl overflow-hidden border border-[#B99A7B]/35">
                  <CroppedBakeryPhoto
                    src={BRAND_ASSETS.customFloralBox}
                    alt="Custom lavender buttercream floral and Happy Birthday plaque cupcake box"
                    objectPosition="50% 45%"
                  />
                  <div className="p-5">
                    <h3 className="font-serif text-xl text-[#382419]">
                      Hand-Piped Botanical Roses
                    </h3>
                    <p className="text-xs text-[#76513B] mt-1">
                      Custom colour palette &amp; embossed Happy Birthday fondant toppers
                    </p>
                  </div>
                </div>

                <div className="group bg-[#F5EFE5] rounded-2xl overflow-hidden border border-[#B99A7B]/35">
                  <CroppedBakeryPhoto
                    src={BRAND_ASSETS.customCongratsBox}
                    alt="Congratulations flower cupcake box with peach buttercream roses"
                    objectPosition="50% 42%"
                  />
                  <div className="p-5">
                    <h3 className="font-serif text-xl text-[#382419]">
                      Congratulations Flower Box
                    </h3>
                    <p className="text-xs text-[#76513B] mt-1">
                      Delicate tulip piping paired with stamped celebration plaques
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Editable Layer Studio (Nano Banana 3 + DOMPurify) */}
            <EditableLayerStudio />
          </div>
        </section>

        {/* 5. Cake Pops Section */}
        <section id="cake-pops" className="py-24 px-6 border-t border-[#B99A7B]/25 bg-[#F5EFE5]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 group rounded-2xl overflow-hidden border border-[#B99A7B]/35 bg-[#E5D5C1]">
              <CroppedBakeryPhoto
                src={BRAND_ASSETS.cakePops}
                alt="Mimi K. Bakes white chocolate and gold-dusted cake pops"
                objectPosition="50% 44%"
                aspectClass="aspect-[4/3]"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs tracking-[0.18em] uppercase text-[#76513B] mb-2">
                A Touch of Gold · Box of 25
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#382419]">
                Hand-Dipped Cake Pops
              </h2>
              <p className="text-base text-[#76513B] leading-relaxed mt-4 max-w-xl">
                Soft sponge truffles dipped in silky white chocolate and finished with fine chocolate drizzle or golden sugar sprinkles—crafted for dessert tables, baby showers, and effortless gifting.
              </p>

              <div className="mt-7 p-5 rounded-xl bg-[#EFE6D8] border border-[#B99A7B]/35 flex items-center justify-between gap-4 max-w-md">
                <div>
                  <p className="font-serif text-xl text-[#382419]">Box of 25 cake pops</p>
                  <p className="text-xs text-[#76513B] mt-0.5">
                    Prepared fresh to order
                  </p>
                </div>
                <span className="font-mono text-2xl font-medium tabular-nums text-[#382419]">
                  $25
                </span>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleSelectBox("box-25-cakepops");
                    scrollToSection("contact");
                  }}
                  className="px-6 py-3 text-sm font-medium rounded-lg bg-[#382419] text-[#F5EFE5] hover:bg-[#76513B] transition-colors cursor-pointer"
                >
                  Order 25 Cake Pops ($25)
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Brand Story Section */}
        <section id="our-story" className="py-24 px-6 border-t border-[#B99A7B]/25 bg-[#EFE6D8]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <MimiCrestMark className="w-8 h-8 text-[#76513B]" />
                <span className="text-xs tracking-[0.18em] uppercase text-[#76513B]">
                  Our Story · Sydney, Australia
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#382419]">
                Beautifully Baked. Lovingly Made.
              </h2>
              <p className="text-base text-[#76513B] leading-relaxed mt-5">
                Born from a love of refined flavours and unhurried patisserie craft, Mimi K. Bakes is a boutique Sydney kitchen dedicated to homemade indulgence, one bite at a time.
              </p>
              <p className="text-base text-[#76513B] leading-relaxed mt-4">
                From simmering fresh strawberry and cinnamon apple compotes by hand to whipping velvety mascarpone, pistachio kataifi, and Biscoff buttercreams, every box leaves our kitchen finished with care and quiet luxury.
              </p>

              <div className="mt-8 pt-6 border-t border-[#B99A7B]/30 flex flex-wrap items-center gap-6 text-sm text-[#382419]">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium hover:text-[#76513B] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  Follow @mimi.k.bakes
                </a>
                <span className="text-[#76513B]">·</span>
                <span className="text-[#76513B]">Homemade indulgence, one bite at a time</span>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#B99A7B]/35 bg-[#E5D5C1]">
              <EditorialPhoto
                src={BRAND_ASSETS.editorialStory}
                alt="Baker piping silky mocha buttercream onto cupcakes in the Mimi K. Bakes kitchen"
                className="w-full h-full min-h-[340px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* 7. Product Gallery */}
        <section id="gallery" className="py-24 px-6 border-t border-[#B99A7B]/25 bg-[#F5EFE5]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#76513B] mb-2">
                  From Our Kitchen Table
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-[#382419]">
                  Patisserie Gallery
                </h2>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#76513B] hover:text-[#382419] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                See more on @mimi.k.bakes
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group text-left bg-[#EFE6D8] rounded-2xl overflow-hidden border border-[#B99A7B]/30 hover:-translate-y-0.5 transition-transform duration-200 cursor-pointer"
                >
                  <CroppedBakeryPhoto
                    src={item.imageUrl}
                    alt={item.title}
                    objectPosition={item.objectPosition}
                  />
                  <div className="p-5">
                    <h3 className="font-serif text-xl text-[#382419]">{item.title}</h3>
                    <p className="text-xs text-[#76513B] mt-1">{item.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Customer Testimonials (Clearly Marked Placeholders) */}
        <section className="py-24 px-6 border-t border-[#B99A7B]/25 bg-[#E5D5C1]/45">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-12">
              <p className="text-xs tracking-[0.18em] uppercase text-[#76513B] mb-2">
                Kind Words · Placeholder Testimonials
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#382419]">
                Shared Around the Table
              </h2>
              <p className="text-xs text-[#76513B] mt-2">
                Note: Sample placeholder testimonials shown below are clearly marked for replacement with verified @mimi.k.bakes customer reviews.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {TESTIMONIAL_PLACEHOLDERS.map((review) => (
                <figure
                  key={review.id}
                  className="bg-[#F5EFE5] border border-[#B99A7B]/35 rounded-2xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-[#76513B] mb-3">
                      {review.placeholderNote}
                    </p>
                    <blockquote className="font-serif text-xl leading-relaxed text-[#382419]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 pt-4 border-t border-[#B99A7B]/25">
                    <p className="text-sm font-semibold text-[#382419]">{review.author}</p>
                    <p className="text-xs text-[#76513B] mt-0.5">{review.occasion}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Dedicated Mini-Game Section (Visually Separate from Menu) */}
        <section id="play" className="py-24 px-6 border-t border-[#B99A7B]/25 bg-[#F5EFE5]">
          <div className="max-w-5xl mx-auto">
            <CatchCupcakesGame />
          </div>
        </section>

        {/* 10. Neighborhood Coffee Roastery Waitlist */}
        <CoffeeWaitlistSection />

        {/* 11. Custom Orders, WhatsApp & Contact */}
        <OrderEnquirySection
          selectedBoxId={selectedBoxId}
          onSelectBoxId={handleSelectBox}
          selectedFlavours={selectedFlavours}
          onToggleFlavour={handleToggleFlavour}
        />
      </main>

      {/* Footer */}
      <footer className="bg-[#382419] text-[#F5EFE5] py-16 px-6 border-t border-[#76513B]/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#B99A7B]/20">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <MimiCrestMark className="w-8 h-8 text-[#E5D5C1]" />
              <span className="font-serif text-2xl font-semibold">Mimi K. Bakes</span>
            </div>
            <p className="text-sm text-[#E5D5C1]/80 leading-relaxed mt-3 max-w-sm">
              Beautifully baked. Lovingly made. Handcrafted cupcakes, custom boxes, and white-chocolate cake pops in Sydney, Australia.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="text-xs uppercase tracking-[0.16em] text-[#B99A7B] mb-3">
              Navigation
            </p>
            <a href="#home" className="block text-[#E5D5C1] hover:text-white">
              Home
            </a>
            <a href="#menu" className="block text-[#E5D5C1] hover:text-white">
              Cupcake Menu
            </a>
            <a href="#boxes" className="block text-[#E5D5C1] hover:text-white">
              Boxes &amp; Pricing
            </a>
            <a href="#custom-orders" className="block text-[#E5D5C1] hover:text-white">
              Custom Orders
            </a>
            <a href="#play" className="block text-[#E5D5C1] hover:text-white">
              Catch the Cupcakes
            </a>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="text-xs uppercase tracking-[0.16em] text-[#B99A7B] mb-3">
              Direct Ordering
            </p>
            <p className="text-[#E5D5C1]">Sydney, Australia · Enquiries &amp; Pickup</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#F5EFE5] hover:text-[#E5D5C1]"
            >
              <Instagram className="w-4 h-4" />
              Instagram: @mimi.k.bakes
            </a>
            <div>
              <a
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                  "Hello Mimi K. Bakes! I would like to enquire about an order."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#F5EFE5] hover:text-[#E5D5C1]"
              >
                <MessageCircle className="w-4 h-4" />
                Order via WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B99A7B]">
          <p>© {new Date().getFullYear()} Mimi K. Bakes. All rights reserved.</p>
          <p>Boxes of 4 ($20) · 6 ($30) · 12 ($60) · Custom ($85) · Mixed 12 ($70) · 25 Cake Pops ($25)</p>
        </div>
      </footer>

      {/* Lightbox Modal for Gallery Photos */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#382419]/85 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F5EFE5] rounded-2xl max-w-lg w-full overflow-hidden border border-[#B99A7B]/40"
          >
            <CroppedBakeryPhoto
              src={lightboxItem.imageUrl}
              alt={lightboxItem.title}
              objectPosition={lightboxItem.objectPosition}
            />
            <div className="p-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl text-[#382419]">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[#76513B] mt-1">{lightboxItem.caption}</p>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxItem(null)}
                className="p-2 rounded-lg text-[#382419] hover:bg-[#E5D5C1] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
