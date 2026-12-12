import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, X, Sparkles, ArrowUpRight, CheckCircle2, Layers, MessageCircle, Phone } from "lucide-react";
import { SERVICE_PILLARS, type ServicePillar } from "@/content/services";
import {
  BELVO_DIGITAL_PROMISE,
  SERVICES_CATALOGUE,
  type ServiceCatalogueCategory,
} from "@/content/servicesCatalogue";
import { WHATSAPP_DISPLAY_NUMBER, WHATSAPP_TEL_HREF, buildServiceWhatsAppUrl } from "@/lib/contact";

interface ServicesCatalogueProps {
  id?: string;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Interactive 20-category Belvo Digital services catalogue with live search,
 * pillar filtering, and the Belvo Digital promise showcase.
 */
export default function ServicesCatalogue({ id = "services-catalogue" }: ServicesCatalogueProps) {
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [activePillar, setActivePillar] = useState<ServicePillar | "All">("All");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return SERVICES_CATALOGUE.filter((category) => {
      if (activePillar !== "All" && category.pillar !== activePillar) {
        return false;
      }
      if (!normalizedQuery) return true;
      const inTitle = category.title.toLowerCase().includes(normalizedQuery);
      const inSummary = category.summary.toLowerCase().includes(normalizedQuery);
      const inItems = category.items.some((item) => item.toLowerCase().includes(normalizedQuery));
      return inTitle || inSummary || inItems;
    });
  }, [activePillar, normalizedQuery]);

  const totalVisibleServices = useMemo(
    () =>
      filteredCategories.reduce((sum, cat) => {
        if (!normalizedQuery || cat.title.toLowerCase().includes(normalizedQuery)) {
          return sum + cat.items.length;
        }
        const matched = cat.items.filter((i) => i.toLowerCase().includes(normalizedQuery)).length;
        return sum + (matched > 0 ? matched : cat.items.length);
      }, 0),
    [filteredCategories, normalizedQuery]
  );

  const handleReset = () => {
    setQuery("");
    setActivePillar("All");
  };

  return (
    <section
      id={id}
      style={{
        background: "#050308",
        padding: "clamp(72px, 9vw, 112px) 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle radial accents */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "120px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "75vw",
          height: "420px",
          background:
            "radial-gradient(ellipse at center, rgba(123, 47, 190, 0.14) 0%, transparent 70%)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1260px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 44px" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              borderRadius: "999px",
              background: "rgba(123, 47, 190, 0.14)",
              border: "1px solid rgba(199, 148, 255, 0.35)",
              color: "#c794ff",
              fontSize: "0.74rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              marginBottom: "16px",
            }}
          >
            <Layers size={13} />
            BELVO DIGITAL • COMPLETE CAPABILITIES
          </span>

          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2rem, 4.2vw, 3.35rem)",
              color: "#ffffff",
              letterSpacing: "-0.025em",
              lineHeight: 1.1,
              margin: "0 0 16px",
            }}
          >
            Complete Creative &amp; Digital Marketing{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #c794ff, #F45B96)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Services Catalogue
            </span>
          </h2>

          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "rgba(255, 255, 255, 0.66)",
              margin: 0,
            }}
          >
            Every platform, creative format, growth channel, and industry vertical we execute — structured across 20 specialized disciplines.
          </p>
        </div>

        {/* Search + Pillar Filter Bar */}
        <div
          className="mb-10 rounded-2xl p-4 sm:p-5"
          style={{
            background: "rgba(18, 13, 28, 0.85)",
            border: "1px solid rgba(199, 148, 255, 0.18)",
            backdropFilter: "blur(14px)",
          }}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Box */}
            <div className="relative w-full lg:max-w-[380px]">
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#c794ff]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search any service (e.g. "Reels", "GEO", "Amazon")'
                aria-label="Search Belvo Digital services"
                className="w-full rounded-xl py-2.5 pr-9 pl-10 text-sm text-white placeholder:text-white/40 focus:outline-none"
                style={{
                  background: "rgba(10, 7, 18, 0.85)",
                  border: "1px solid rgba(199, 148, 255, 0.24)",
                }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-white/60 hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Pillar Filter Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <FilterChip
                label={`All (${SERVICES_CATALOGUE.length})`}
                active={activePillar === "All"}
                onClick={() => setActivePillar("All")}
              />
              {SERVICE_PILLARS.map((pillar) => {
                const count = SERVICES_CATALOGUE.filter((c) => c.pillar === pillar.id).length;
                return (
                  <FilterChip
                    key={pillar.id}
                    label={`${pillar.name} (${count})`}
                    active={activePillar === pillar.id}
                    onClick={() => setActivePillar(pillar.id)}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-white/55">
            <span>
              Showing <strong className="text-white">{filteredCategories.length}</strong> of{" "}
              {SERVICES_CATALOGUE.length} categories &middot;{" "}
              <strong className="text-[#c794ff]">{totalVisibleServices}</strong> capabilities
            </span>
            {(query || activePillar !== "All") && (
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-[#c794ff] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* 20-Category Grid */}
        {filteredCategories.length === 0 ? (
          <div
            className="rounded-2xl p-12 text-center"
            style={{
              background: "rgba(18, 13, 28, 0.72)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <p className="mb-4 text-base font-medium text-white/80">
              No services matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
              style={{ background: "linear-gradient(135deg, #7B2FBE, #a855f7)" }}
            >
              Show All 20 Categories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredCategories.map((category, idx) => (
              <CatalogueCard
                key={category.id}
                category={category}
                index={idx}
                query={normalizedQuery}
                prefersReducedMotion={!!prefersReducedMotion}
              />
            ))}
          </div>
        )}

        {/* OUR PROMISE / BELVO DIGITAL Banner */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="relative mt-16 overflow-hidden rounded-3xl p-8 sm:p-12"
          style={{
            background:
              "linear-gradient(135deg, rgba(28, 15, 48, 0.94) 0%, rgba(14, 9, 24, 0.96) 55%, rgba(36, 12, 34, 0.92) 100%)",
            border: "1px solid rgba(199, 148, 255, 0.36)",
            boxShadow: "0 24px 64px rgba(123, 47, 190, 0.2)",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "-60px",
              right: "-60px",
              width: "280px",
              height: "280px",
              borderRadius: "999px",
              background: "radial-gradient(circle, rgba(244, 91, 150, 0.22) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[740px]">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em]"
                style={{
                  background: "rgba(199, 148, 255, 0.14)",
                  border: "1px solid rgba(199, 148, 255, 0.35)",
                  color: "#c794ff",
                }}
              >
                <Sparkles size={12} />
                {BELVO_DIGITAL_PROMISE.eyebrow}
              </span>

              <h3
                className="mt-4 mb-3 font-black tracking-tight text-white"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(1.55rem, 3vw, 2.35rem)",
                  lineHeight: 1.15,
                }}
              >
                {BELVO_DIGITAL_PROMISE.headline}
              </h3>

              <p
                className="m-0 text-sm leading-relaxed sm:text-base"
                style={{ color: "rgba(255, 255, 255, 0.74)" }}
              >
                {BELVO_DIGITAL_PROMISE.body}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end lg:text-right">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#c794ff]">
                  {BELVO_DIGITAL_PROMISE.brand}
                </div>
                <div className="mt-1 text-sm font-semibold text-white/90">
                  {BELVO_DIGITAL_PROMISE.tagline}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={WHATSAPP_TEL_HREF}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white/90 transition-colors hover:text-white"
                  style={{
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(199, 148, 255, 0.28)",
                  }}
                >
                  <Phone size={14} className="text-[#c794ff]" />
                  {WHATSAPP_DISPLAY_NUMBER}
                </a>

                <a
                  href={buildServiceWhatsAppUrl(
                    "Belvo Digital — Creative & Digital Marketing",
                    BELVO_DIGITAL_PROMISE.headline
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition-transform hover:-translate-y-0.5"
                  style={{
                    background: "linear-gradient(135deg, #7B2FBE, #F45B96)",
                    boxShadow: "0 10px 30px rgba(123, 47, 190, 0.35)",
                  }}
                >
                  <MessageCircle size={15} />
                  Enquire on WhatsApp <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all"
      style={{
        background: active
          ? "linear-gradient(135deg, #7B2FBE, #a855f7)"
          : "rgba(255, 255, 255, 0.05)",
        border: active
          ? "1px solid rgba(199, 148, 255, 0.6)"
          : "1px solid rgba(255, 255, 255, 0.12)",
        color: active ? "#ffffff" : "rgba(255, 255, 255, 0.72)",
      }}
    >
      {label}
    </button>
  );
}

function CatalogueCard({
  category,
  index,
  query,
  prefersReducedMotion,
}: {
  category: ServiceCatalogueCategory;
  index: number;
  query: string;
  prefersReducedMotion: boolean;
}) {
  const titleMatches = query.length > 0 && category.title.toLowerCase().includes(query);

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: prefersReducedMotion ? 0 : Math.min((index % 4) * 0.05, 0.18),
        ease: EASE_OUT,
      }}
      className="flex flex-col justify-between rounded-2xl p-6 transition-colors sm:p-7"
      style={{
        background: "rgba(18, 14, 26, 0.78)",
        border: "1px solid rgba(199, 148, 255, 0.16)",
      }}
    >
      <div>
        {/* Card Header */}
        <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-extrabold tracking-wider"
              style={{
                background: "rgba(123, 47, 190, 0.22)",
                border: "1px solid rgba(199, 148, 255, 0.35)",
                color: "#c794ff",
              }}
            >
              {category.number}
            </span>
            <h3
              className="m-0 text-lg font-extrabold tracking-tight text-white sm:text-xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {category.title}
            </h3>
          </div>

          <span
            className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              color: "rgba(255, 255, 255, 0.65)",
            }}
          >
            {category.items.length} services
          </span>
        </div>

        <p
          className="mb-5 text-xs leading-relaxed sm:text-[13px]"
          style={{ color: "rgba(255, 255, 255, 0.62)" }}
        >
          {category.summary}
        </p>

        {/* Sub-grid of all deliverables in this category */}
        <ul className="m-0 grid list-none grid-cols-1 gap-x-4 gap-y-2 border-t border-white/10 pt-4 p-0 sm:grid-cols-2">
          {category.items.map((item) => {
            const isMatch =
              query.length > 0 && !titleMatches && item.toLowerCase().includes(query);
            return (
              <li
                key={item}
                className="flex items-start gap-2 rounded-md px-1.5 py-0.5 text-[13px] leading-snug"
                style={{
                  background: isMatch ? "rgba(199, 148, 255, 0.16)" : "transparent",
                  color: isMatch ? "#ffffff" : "rgba(255, 255, 255, 0.84)",
                  fontWeight: isMatch ? 600 : 400,
                }}
              >
                <CheckCircle2
                  size={13}
                  className="mt-0.5 shrink-0"
                  style={{ color: isMatch ? "#F45B96" : "#c794ff" }}
                />
                <span>{item}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Footer Metadata & Action */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-white/45">
          {category.pillar}
        </span>

        <div className="flex items-center gap-3">
          <a
            href={WHATSAPP_TEL_HREF}
            className="text-[11px] font-medium text-white/55 transition-colors hover:text-white"
            title={`Call ${WHATSAPP_DISPLAY_NUMBER}`}
          >
            8928466820
          </a>
          <a
            href={buildServiceWhatsAppUrl(category.title, category.summary, category.items)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-[#c794ff] transition-colors hover:text-white"
            style={{
              background: "rgba(123, 47, 190, 0.16)",
              border: "1px solid rgba(199, 148, 255, 0.28)",
            }}
          >
            <MessageCircle size={13} />
            Enquire <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
