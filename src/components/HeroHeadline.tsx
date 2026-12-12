import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type SegNode = { html: string };
type SegLine = SegNode[];

function parseTitle(html: string): SegLine[] {
  const lines = html.split(/<br\s*\/?>/i);
  return lines.map((line) => {
    const out: SegLine = [];
    const re = /(<span[^>]*>.*?<\/span>)/gi;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = re.exec(line)) !== null) {
      if (match.index > lastIndex) {
        const text = line.slice(lastIndex, match.index);
        if (text) out.push({ html: text });
      }
      out.push({ html: match[0] });
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < line.length) {
      const text = line.slice(lastIndex);
      if (text) out.push({ html: text });
    }
    return out;
  });
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface HeroHeadlineProps {
  slideIndex: number;
  title: string;
  subtitle: string;
}

/**
 * Renders the animated multi-line hero headline and subtitle with smooth
 * slide transitions and reduced-motion support.
 */
export default function HeroHeadline({ slideIndex, title, subtitle }: HeroHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const parsedLines = parseTitle(title);

  return (
    <div className="min-w-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={slideIndex}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
        >
          <h1
            className="font-black tracking-[-0.04em] text-[#161014]"
            style={{
              fontSize: "clamp(2.8rem, 6.8vw, 6.1rem)",
              lineHeight: 0.95,
              fontFamily: "'Inter', sans-serif",
              marginBottom: "1.35rem",
            }}
          >
            {parsedLines.map((line, lineIdx) => (
              <div key={lineIdx} className="block overflow-hidden pb-[0.06em]">
                {line.map((seg, segIdx) => (
                  <motion.span
                    key={segIdx}
                    className="inline-block will-change-transform"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : lineIdx * 0.08 + segIdx * 0.05,
                      ease: EASE_OUT_EXPO,
                    }}
                    dangerouslySetInnerHTML={{ __html: seg.html }}
                  />
                ))}
              </div>
            ))}
          </h1>

          <motion.p
            className="text-[#2a2228]/90 font-normal leading-[1.6]"
            style={{
              fontSize: "clamp(1rem, 1.4vw, 1.22rem)",
              maxWidth: "620px",
              margin: 0,
            }}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 0.95, y: 0 }}
            transition={{
              duration: 0.65,
              delay: prefersReducedMotion ? 0 : 0.18,
              ease: EASE_OUT_EXPO,
            }}
          >
            {subtitle}
          </motion.p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
