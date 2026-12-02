import { useEffect, type ElementType } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, Tag } from "lucide-react";
import SEO from "@/components/SEO";
import Footer from "@/sections/Footer";
import { blogPosts, type BlogPost } from "@/content/blogs";

// ─── Animation helpers ──────────────────────────────────────────────────────
const easeOut = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: easeOut },
  }),
};

// ─── Markdown-to-JSX renderer (matches Blogs.tsx renderBlogContent) ──────────
function renderContent(content: string) {
  const blocks = content
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block, index) => {
    const headingMatch = block.match(/^(#{1,6})\s+(.*)$/);

    if (headingMatch) {
      const level = headingMatch[1].length;
      const HeadingTag = `h${Math.min(level, 4)}` as ElementType;
      const isH1 = level === 1;
      const isH2 = level === 2;

      return (
        <HeadingTag
          key={`h-${index}`}
          style={{
            color: "var(--belvo-text-1)",
            fontFamily: "'Inter', sans-serif",
            fontWeight: isH1 ? 900 : isH2 ? 800 : 750,
            fontSize: isH1
              ? "clamp(1.9rem, 4vw, 2.8rem)"
              : isH2
              ? "clamp(1.25rem, 2.5vw, 1.65rem)"
              : "1.1rem",
            letterSpacing: isH1 ? "-0.04em" : "-0.02em",
            lineHeight: 1.18,
            margin: isH1 ? "0 0 20px" : "36px 0 10px",
          }}
        >
          {headingMatch[2]}
        </HeadingTag>
      );
    }

    if (block.split("\n").every((line) => line.startsWith("- "))) {
      return (
        <ul
          key={`ul-${index}`}
          style={{
            color: "var(--belvo-text-2)",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.97rem",
            lineHeight: 1.78,
            margin: "0 0 16px",
            paddingLeft: 24,
          }}
        >
          {block.split("\n").map((line, li) => (
            <li key={li} style={{ marginBottom: 4 }}>
              {line.replace(/^-\s*/, "")}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={`p-${index}`}
        style={{
          color: "var(--belvo-text-2)",
          fontFamily: "'Inter', sans-serif",
          fontSize: "1rem",
          lineHeight: 1.85,
          margin: "0 0 20px",
        }}
      >
        {block}
      </p>
    );
  });
}

// ─── Article page ────────────────────────────────────────────────────────────
export default function BlogArticle({ slug }: { slug: string }) {
  const [, navigate] = useLocation();

  const post: BlogPost | undefined = blogPosts.find((p) => p.slug === slug);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!post) {
    return (
      <div
        style={{
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          justifyContent: "center",
          minHeight: "60vh",
          padding: "120px 24px",
          textAlign: "center",
        }}
      >
        <SEO title="Article Not Found" path={`/blogs/${slug}`} />
        <p
          style={{
            color: "var(--belvo-text-2)",
            fontFamily: "'Inter', sans-serif",
            fontSize: "1rem",
          }}
        >
          Article not found.
        </p>
        <button
          onClick={() => navigate("/blogs")}
          style={{
            alignItems: "center",
            background: "transparent",
            border: "1px solid rgba(130,40,200,0.4)",
            borderRadius: 999,
            color: "#b87cff",
            cursor: "pointer",
            display: "inline-flex",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.78rem",
            fontWeight: 700,
            gap: 8,
            letterSpacing: "0.14em",
            padding: "10px 22px",
            textTransform: "uppercase",
          }}
        >
          <ArrowLeft size={14} /> Back to Resources
        </button>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Related posts: same category, excluding current
  const related = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  // Fallback: pick any 3 recent posts if no same-category posts
  const relatedPosts =
    related.length > 0
      ? related
      : blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        ogImage={post.thumbnail.startsWith("/") ? post.thumbnail : `/${post.thumbnail}`}
        ogType="article"
        path={`/blogs/${post.slug}`}
      />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        style={{
          background:
            "radial-gradient(circle at 15% 20%, rgba(255,154,201,0.14), transparent 30%), radial-gradient(circle at 85% 25%, rgba(157,78,221,0.32), transparent 32%), linear-gradient(145deg, #0a0512 0%, #1b0b30 55%, #08050e 100%)",
          overflow: "hidden",
          padding: "120px 24px 0",
          position: "relative",
        }}
      >
        {/* Dot grid */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.20) 0.7px, transparent 0.7px)",
            backgroundSize: "28px 28px",
            inset: 0,
            maskImage: "linear-gradient(to bottom, black, transparent 85%)",
            opacity: 0.18,
            pointerEvents: "none",
            position: "absolute",
          }}
        />

        <div
          style={{
            margin: "0 auto",
            maxWidth: 860,
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Back link */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{ marginBottom: 32 }}
          >
            <Link
              href="/blogs"
              style={{
                alignItems: "center",
                color: "rgba(255,255,255,0.5)",
                display: "inline-flex",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.75rem",
                fontWeight: 600,
                gap: 7,
                letterSpacing: "0.12em",
                textDecoration: "none",
                textTransform: "uppercase",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#c794ff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "rgba(255,255,255,0.5)";
              }}
            >
              <ArrowLeft size={13} />
              Resources
            </Link>
          </motion.div>

          {/* Category + date */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              alignItems: "center",
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <span
              style={{
                alignItems: "center",
                backdropFilter: "blur(10px)",
                background: "rgba(157,78,221,0.15)",
                border: "1px solid rgba(157,78,221,0.3)",
                borderRadius: 999,
                color: "#c794ff",
                display: "inline-flex",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.63rem",
                fontWeight: 700,
                gap: 5,
                letterSpacing: "0.18em",
                padding: "5px 12px",
                textTransform: "uppercase",
              }}
            >
              <Tag size={11} />
              {post.category}
            </span>

            <span
              style={{
                alignItems: "center",
                color: "rgba(255,255,255,0.4)",
                display: "inline-flex",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.75rem",
                gap: 6,
              }}
            >
              <CalendarDays size={12} />
              {formattedDate}
            </span>
          </motion.div>

          {/* H1 title */}
          <motion.h1
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              color: "#ffffff",
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(1.9rem, 5vw, 3.2rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              margin: "0 0 24px",
            }}
          >
            {post.title}
          </motion.h1>

          {/* Excerpt */}
          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              color: "rgba(255,255,255,0.6)",
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(0.95rem, 1.8vw, 1.1rem)",
              lineHeight: 1.72,
              margin: "0 0 48px",
              maxWidth: 720,
            }}
          >
            {post.excerpt}
          </motion.p>
        </div>

        {/* Featured image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: easeOut }}
          style={{
            margin: "0 auto",
            maxWidth: 1060,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              aspectRatio: "16 / 7",
              borderRadius: "18px 18px 0 0",
              border: "1px solid rgba(130,40,200,0.22)",
              borderBottom: "none",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <img
              src={post.thumbnail}
              alt="Project Sakhi menstrual hygiene initiative supported through community contributions"
              loading="eager"
              style={{
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                width: "100%",
              }}
            />
            {/* Fade to background */}
            <div
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 55%, var(--belvo-bg) 100%)",
                bottom: 0,
                left: 0,
                position: "absolute",
                right: 0,
                top: 0,
              }}
            />
          </div>
        </motion.div>
      </section>

      {/* ── ARTICLE BODY ──────────────────────────────────────────────────── */}
      <section
        style={{
          background: "var(--belvo-bg)",
          padding: "0 24px 80px",
        }}
      >
        <div
          style={{
            display: "grid",
            gap: "0 56px",
            gridTemplateColumns: "1fr min(700px, 100%) 1fr",
            margin: "0 auto",
            maxWidth: 1060,
          }}
        >
          {/* Sidebar: key facts card */}
          <aside
            aria-label="Article key facts"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 0,
              gridColumn: "1 / 2",
              paddingTop: 56,
            }}
          >
            <div
              style={{
                background: "var(--belvo-bg-card)",
                border: "1px solid var(--belvo-border-card)",
                borderRadius: 16,
                padding: "22px 20px",
                position: "sticky",
                top: 96,
              }}
            >
              <p
                style={{
                  color: "#b87cff",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.6rem",
                  fontWeight: 750,
                  letterSpacing: "0.22em",
                  margin: "0 0 16px",
                  textTransform: "uppercase",
                }}
              >
                Key facts
              </p>

              {[
                { label: "Initiative", value: "Project Sakhi" },
                { label: "Led by", value: "Sahay Foundation" },
                { label: "Reached", value: "50+ girls" },
                { label: "Via", value: "Menstrual hygiene kits" },
                {
                  label: "Belvo Ventures Group",
                  value: "70% of financial support",
                },
                {
                  label: "Individual donors & founders",
                  value: "30% of financial support",
                },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  style={{
                    borderTop: "1px solid var(--belvo-border-divider)",
                    padding: "10px 0",
                  }}
                >
                  <p
                    style={{
                      color: "var(--belvo-text-3)",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      margin: "0 0 3px",
                      textTransform: "uppercase",
                    }}
                  >
                    {label}
                  </p>
                  <p
                    style={{
                      color: "var(--belvo-text-1)",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      lineHeight: 1.4,
                      margin: 0,
                    }}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </aside>

          {/* Main article */}
          <article
            aria-label={post.title}
            style={{
              gridColumn: "2 / 3",
              paddingTop: 56,
            }}
          >
            {renderContent(post.content)}

            {/* ── CTA ─────────────────────────────────────────────────────── */}
            <div
              style={{
                background:
                  "linear-gradient(145deg, rgba(157,78,221,0.14), rgba(255,154,201,0.07))",
                border: "1px solid rgba(187,120,244,0.28)",
                borderRadius: 20,
                marginTop: 56,
                padding: "36px 32px",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  color: "#c794ff",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.65rem",
                  fontWeight: 750,
                  letterSpacing: "0.22em",
                  margin: "0 0 10px",
                  textTransform: "uppercase",
                }}
              >
                Work with Belvo
              </p>
              <h2
                style={{
                  color: "var(--belvo-text-1)",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(1.3rem, 3vw, 1.9rem)",
                  fontWeight: 850,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.2,
                  margin: "0 0 12px",
                }}
              >
                Ready to build your brand?
              </h2>
              <p
                style={{
                  color: "var(--belvo-text-6)",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.9rem",
                  lineHeight: 1.68,
                  margin: "0 auto 28px",
                  maxWidth: 420,
                }}
              >
                Belvo is a full-service digital agency helping brands scale
                through design, development, and performance marketing.
              </p>
              <div
                style={{
                  alignItems: "center",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 12,
                  justifyContent: "center",
                }}
              >
                <Link
                  href="/about"
                  style={{
                    alignItems: "center",
                    background:
                      "linear-gradient(135deg, #7b2fbe, #9d4edd)",
                    border: "none",
                    borderRadius: 999,
                    color: "#ffffff",
                    cursor: "pointer",
                    display: "inline-flex",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    gap: 7,
                    letterSpacing: "0.14em",
                    padding: "12px 26px",
                    textDecoration: "none",
                    textTransform: "uppercase",
                  }}
                >
                  Book a free call <ArrowRight size={14} />
                </Link>
                <Link
                  href="/services"
                  style={{
                    alignItems: "center",
                    background: "transparent",
                    border: "1px solid rgba(130,40,200,0.38)",
                    borderRadius: 999,
                    color: "#b87cff",
                    cursor: "pointer",
                    display: "inline-flex",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    gap: 7,
                    letterSpacing: "0.14em",
                    padding: "12px 26px",
                    textDecoration: "none",
                    textTransform: "uppercase",
                  }}
                >
                  Our services
                </Link>
              </div>
            </div>
          </article>

          {/* Right gutter — empty on desktop, hidden on mobile */}
          <div style={{ gridColumn: "3 / 4" }} aria-hidden="true" />
        </div>
      </section>

      {/* ── RELATED ARTICLES ──────────────────────────────────────────────── */}
      {relatedPosts.length > 0 && (
        <section
          aria-label="Related articles"
          style={{
            background: "var(--belvo-bg)",
            borderTop: "1px solid var(--belvo-border-bottom)",
            padding: "64px 24px 80px",
          }}
        >
          <div style={{ margin: "0 auto", maxWidth: 1060 }}>
            <p
              style={{
                color: "#b87cff",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.65rem",
                fontWeight: 750,
                letterSpacing: "0.22em",
                marginBottom: 8,
                textTransform: "uppercase",
              }}
            >
              Keep reading
            </p>
            <h2
              style={{
                color: "var(--belvo-text-1)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(1.4rem, 3vw, 2rem)",
                fontWeight: 850,
                letterSpacing: "-0.03em",
                margin: "0 0 32px",
              }}
            >
              More from Belvo
            </h2>

            <div
              style={{
                display: "grid",
                gap: 20,
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
              }}
            >
              {relatedPosts.map((related, i) => (
                <motion.article
                  key={related.slug}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  onClick={() => navigate(`/blogs/${related.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      navigate(`/blogs/${related.slug}`);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  style={{
                    background: "var(--belvo-bg-card)",
                    border: "1px solid var(--belvo-border-card)",
                    borderRadius: 18,
                    cursor: "pointer",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      aspectRatio: "16 / 9",
                      backgroundImage: `url(${related.thumbnail})`,
                      backgroundPosition: "center",
                      backgroundSize: "cover",
                      borderBottom: "1px solid var(--belvo-border-card)",
                      position: "relative",
                    }}
                  >
                    <span
                      style={{
                        backdropFilter: "blur(10px)",
                        background: "rgba(12,7,23,0.72)",
                        border: "1px solid rgba(255,255,255,0.15)",
                        borderRadius: 999,
                        bottom: 12,
                        color: "#fff",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        left: 12,
                        letterSpacing: "0.06em",
                        padding: "5px 10px",
                        position: "absolute",
                        textTransform: "uppercase",
                      }}
                    >
                      {related.category}
                    </span>
                  </div>

                  <div style={{ padding: 22 }}>
                    <h3
                      style={{
                        color: "var(--belvo-text-1)",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "1rem",
                        fontWeight: 800,
                        lineHeight: 1.4,
                        margin: "0 0 10px",
                      }}
                    >
                      {related.title}
                    </h3>
                    <p
                      style={{
                        color: "var(--belvo-text-6)",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.82rem",
                        lineHeight: 1.65,
                        margin: "0 0 16px",
                      }}
                    >
                      {related.excerpt}
                    </p>
                    <span
                      style={{
                        alignItems: "center",
                        color: "#b87cff",
                        display: "inline-flex",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        gap: 6,
                      }}
                    >
                      Read article <ArrowRight size={13} />
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
