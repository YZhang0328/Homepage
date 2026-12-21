import { Link } from "react-router-dom";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Zap, TrendingUp } from "lucide-react";
import BrandTicker from "@/components/BrandTicker";
import Seo from "@/components/Seo";
import { getTopicsWithCounts } from "@/data/newsTopics";
import { powerModellingStages, type PowerModellingStage } from "@/data/powerMethodology";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

const stats = [
  { value: "PhD", label: "Engineering" },
  { value: "CFA", label: "Level I Passed" },
  { value: "5+", label: "Years Research" },
];

function ModellingSection({ section }: {
  section: PowerModellingStage;
}) {
  return (
    <section id={section.id} className="scroll-mt-24">
      <div className="border-b border-border pb-4">
        <h3 className="text-lg font-semibold leading-snug">
          {section.label}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{section.summary}</p>
      </div>
      <div className="mt-4 space-y-4">
        {section.methods.map((method) => (
          <article
            key={method.id}
            id={method.id}
            className="min-w-0 scroll-mt-24 rounded-2xl border border-border bg-background p-5 md:p-6"
          >
            <h4 className="text-base font-semibold leading-snug">
              {method.title}
            </h4>
            <p className="mt-3 text-base leading-7 text-muted">{method.construction}</p>
            {method.equation && (
              <p className="mt-4 break-words rounded-xl border border-border bg-card p-3 font-mono text-sm leading-relaxed">
                {method.equation}
              </p>
            )}
            <p className="mt-4 text-sm leading-relaxed">{method.tradingUse}</p>
            <p className="mt-3 border-l-2 border-border pl-3 text-sm leading-relaxed text-muted">
              {method.boundary}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-3">
              {method.references.map((reference) => (
                <a
                  key={reference.url}
                  href={reference.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs leading-relaxed text-muted underline underline-offset-4 hover:text-foreground"
                >
                  {reference.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const methodologyReaderRef = useRef<HTMLDivElement>(null);
  const topicsBySlug = new Map(
    getTopicsWithCounts().map((topic) => [topic.slug, topic])
  );
  const energyTopics = ["power-markets", "electricity", "data-centres"]
    .map((slug) => topicsBySlug.get(slug))
    .filter((topic): topic is NonNullable<typeof topic> => Boolean(topic));

  return (
    <>
      <Seo
        title="Yujia Zhang | Quantitative Researcher"
        description="Quantitative researcher and industrial mathematician building statistical and optimization models for energy markets."
        canonicalPath="/"
        imagePath="/images/Photo_Yujia.jpg"
        imageAlt="Yujia Zhang portrait"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Yujia Zhang",
            jobTitle: "Quantitative Researcher and Industrial Mathematician",
            url: "https://yujiazhang.co.uk/",
            image: "https://yujiazhang.co.uk/images/Photo_Yujia.jpg",
            sameAs: [
              "https://www.linkedin.com/in/yujia-zhang-94417a295/",
            ],
            knowsAbout: [
              "Energy modelling",
              "Quantitative research",
              "Optimization",
              "Capital markets",
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Yujia Zhang",
            url: "https://yujiazhang.co.uk/",
          },
        ]}
      />
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid gap-10 items-center md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative mx-auto w-full max-w-[26rem] md:mx-0 md:max-w-[340px] lg:max-w-[360px]"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-3xl bg-neutral-100">
              <img
                src="/images/Photo_Yujia.jpg"
                alt="Yujia Zhang"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <div className="md:-translate-y-6 md:pl-6 lg:-translate-y-8 lg:pl-8">
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mb-4 text-[0.98rem] text-muted tracking-[0.14em] uppercase md:text-[1.06rem]"
            >
              Energy Markets · Quantitative Research
            </motion.p>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="max-w-[12ch] font-serif text-[1.9rem] md:text-[2.2rem] lg:text-[2.6rem] font-bold leading-[0.93] tracking-tight"
            >
              Industrial
              <br />
              Mathematician
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-3 max-w-lg text-[1.02rem] text-muted leading-relaxed md:text-[1.12rem]"
            >
              I build statistical and optimisation models for energy markets and
              orchestrate AI agents to advance quantitative research.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/research/"
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-white px-6 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors"
              >
                View Research <ArrowRight size={16} />
              </Link>
              <a
                href="https://www.linkedin.com/in/yujia-zhang-94417a295/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-accent transition-colors"
              >
                LinkedIn
              </a>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Brand Ticker */}
      <BrandTicker />

      {/* About */}
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-6 md:pt-18 md:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm text-muted uppercase tracking-wide mb-3">
            About Me
          </p>
          <h2 className="font-sans text-xl md:text-2xl font-semibold leading-snug">
            Rigor in analysis. Clarity in decision-making.
          </h2>
          <p className="mt-6 max-w-[56rem] text-[1.02rem] text-muted leading-relaxed md:text-[1.1rem]">
            I am passionate about applying quantitative methods and statistical
            modeling to capture the volatility of energy markets, with a strong
            intellectual curiosity to explore the mathematics behind data patterns.
            I have a PhD in engineering and subsequently worked as a postdoctoral
            research scientist. My experience spans energy consulting for buy-side
            clients and front-office quantitative research at a commodity trading
            house.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4 md:gap-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex min-h-24 items-center rounded-2xl border border-border bg-card px-4 py-4 md:px-5"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="font-serif text-3xl font-semibold leading-none tracking-tight md:text-4xl">
                  {s.value}
                </p>
                <p className="text-xs uppercase tracking-[0.1em] text-muted md:text-sm">
                  {s.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12 md:pb-16">
        <div className="rounded-3xl border border-border bg-card p-5 md:p-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-sm uppercase tracking-wide text-muted">
                Energy Topics
              </p>
              <h2 className="font-sans text-xl md:text-2xl font-semibold leading-snug">
                Energy Market Topics
              </h2>
            </div>
            <Link
              to="/news/"
              className="inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2 text-sm font-medium transition-colors hover:bg-foreground hover:text-white w-fit"
            >
              Explore news <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {energyTopics.map((topic) => (
              <Link
                key={topic.slug}
                to={`/news/tag/${topic.slug}/`}
                className="rounded-2xl border border-border bg-accent p-4 transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-muted">
                  Energy Markets
                </p>
                <h3 className="mt-3 font-serif text-xl font-bold leading-tight">
                  {topic.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {topic.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-white">
                    {topic.count} stories
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="bg-foreground text-white">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-18">
          <p className="text-sm text-neutral-400 uppercase tracking-wide mb-3">
            Expertise
          </p>
          <h2 className="font-sans text-xl md:text-2xl font-semibold leading-snug max-w-xl mb-8">
            My expertise lies in optimization and prediction.
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-neutral-700 bg-neutral-900 p-8"
            >
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                <Zap size={20} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Optimization</h3>
              <p className="text-neutral-400 leading-relaxed">
                I specialize in transforming intricate financial and regulatory
                constraints into structured, solvable frameworks. Whether
                ensuring compliance with evolving market regulations or
                optimizing resource allocation, I build solutions that balance
                efficiency and robustness.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-neutral-700 bg-neutral-900 p-8"
            >
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                <TrendingUp size={20} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Prediction</h3>
              <p className="text-neutral-400 leading-relaxed">
                I analyze trends and anomalies within data series using both
                linear and nonlinear models. I help businesses anticipate market
                movements, optimize strategies, and make informed financial
                decisions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured power curve project */}
      <section id="power-curve-methodology" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-10 md:pt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-border bg-card p-7 md:p-10"
        >
          <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                European Power Markets · Quantitative Research
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
                Power Trading &amp; Curve Methodology
              </h2>
            </div>
          </div>

          <p className="mt-6 max-w-4xl text-base leading-relaxed text-muted">
            I developed hourly power curves now used in live trading and
            asset valuation. My modelling background combines machine learning,
            statistics and mathematical optimisation with an understanding of
            generation economics and market clearing. I led the work
            from research through validation and production, and remain
            responsible for curve methodology across seven markets.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              {
                label: "Curve construction",
                title: "Market-consistent hourly power curves",
                text: "I develop hourly curve methodologies that reflect power-market fundamentals and remain consistent with traded market prices. The framework captures differences across delivery profiles and market conditions, providing a coherent basis for trading, hedging and asset valuation.",
              },
              {
                label: "Research to production",
                title: "From model design to live trading",
                text: "I led model design, testing and rollout with traders, Risk Control and Product Management. The curves replaced legacy models in Germany, France, Spain, the Netherlands and the UK, and are used by trading desks.",
              },
              {
                label: "Market responsibility",
                title: "Curve methodology across seven markets",
                text: "I am responsible for curve methodology in Germany, France, Spain, the Netherlands, the UK, Belgium and Austria. I analyse how weather, fuel and carbon costs, and neighbouring power markets affect hourly prices and spreads.",
              },
              {
                label: "Trading applications",
                title: "Turn model outputs into trading signals",
                text: "Comparing modelled scenarios with market prices helps identify trading opportunities in hourly prices and spreads. I use weather and cost sensitivities to test the view behind a trade and understand what could change it. The curves also support pricing, hedging and asset valuation.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border/80 bg-background/70 p-5 md:p-6"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                  {item.label}
                </p>
                <h3 className="mt-3 text-base font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Modelling expertise */}
      <section id="power-market-modelling" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-12 pb-12 md:pt-16 md:pb-16">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] md:gap-10 items-start">
          <div className="min-w-0">
            <p className="text-sm text-muted uppercase tracking-wide mb-3">
              Modelling Expertise
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
              Power Market Modelling &amp; Asset Economics
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Building a power curve means understanding both the power
              system and the way electricity trades. That includes generation
              costs, bidding, grid limits and market rules. The methods below
              explain how those factors shape prices, guide trading decisions
              and affect asset returns.
            </p>
            <nav aria-label="Power modelling framework" className="mt-5 flex flex-wrap gap-2">
              {[
                { id: "market-representation", label: "Supply & bidding" },
                { id: "welfare-market-coupling", label: "Clearing & prices" },
                { id: "forward-calibration", label: "Forward calibration" },
                { id: "commercial-decisions", label: "Trading & asset value" },
              ].map((stage) => (
                <a
                  key={stage.id}
                  href={`#${stage.id}`}
                  onClick={(event) => {
                    const reader = methodologyReaderRef.current;
                    const target = document.getElementById(stage.id);
                    const firstStage = reader?.firstElementChild as HTMLElement | null;
                    if (!reader || !target || !firstStage) return;

                    event.preventDefault();
                    reader.scrollTo({
                      top: target.offsetTop - firstStage.offsetTop,
                      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                        ? "instant"
                        : "smooth",
                    });
                    reader.focus({ preventScroll: true });
                  }}
                  className="rounded-full border border-border bg-card px-3 py-2 text-sm transition-colors hover:border-foreground"
                >
                  {stage.label}
                </a>
              ))}
            </nav>
            <figure className="mt-8">
              <img
                src="/images/Aurora_refined.gif"
                alt="Electricity-market optimisation framework linking generation, demand, operating constraints and interconnected bidding zones"
                className="rounded-2xl border border-border w-full"
              />
              <figcaption className="mt-3 text-xs leading-relaxed text-muted">
                The diagram illustrates physical dispatch. The guide also
                covers auction rules and direct price forecasts, followed by
                forward curves and commercial uses.
              </figcaption>
            </figure>
          </div>

          <div className="min-w-0 overflow-hidden rounded-3xl border border-border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4 md:px-6">
              <p id="modelling-guide-title" className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
                Methods &amp; applications
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                Scroll to explore <ArrowDown size={14} aria-hidden="true" />
              </span>
            </div>
            <div
              ref={methodologyReaderRef}
              role="region"
              aria-labelledby="modelling-guide-title"
              tabIndex={0}
              className="methodology-reader relative min-w-0 space-y-8 p-5 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-foreground md:p-6"
            >
              {powerModellingStages.map((section) => (
                <ModellingSection key={section.id} section={section} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Project */}
      <section className="mx-auto max-w-6xl px-6 pb-16 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-border bg-card p-7 md:p-9"
        >
          <p className="text-sm uppercase tracking-wide text-muted">Founder Project</p>
          <div className="mt-3 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold md:text-4xl">
                AtlasNotes AI
              </h2>
              <p className="mt-4 max-w-3xl font-serif text-base leading-[1.8] text-muted md:text-lg">
                I am the founder of AtlasNotes AI, a knowledge platform for
                professionals who want their research and best thinking to compound.
                It turns everyday work into an organised, reusable knowledge base,
                helping users develop stronger insights and create original work from
                what they already know.
              </p>
            </div>
            <div className="flex flex-col items-center gap-5 md:min-w-56">
              <img
                src="/images/atlasnotes-logo-square.png"
                alt="AtlasNotes AI logo"
                className="h-[6.75rem] w-[6.75rem] rounded-2xl object-cover shadow-lg"
              />
              <a
                href="https://atlasnote.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                Explore AtlasNotes AI <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl bg-card border border-border p-10 md:p-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold">
            Let's exchange ideas.
          </h2>
          <p className="mt-3 text-muted max-w-lg mx-auto">
            Whether it's a question, a collaboration, or just an interesting
            thought &mdash; I'd love to hear from you 😊.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <a
              href="mailto:yujia.zhang.uom@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-foreground text-white px-6 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors"
            >
              Send Email <ArrowRight size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/yujia-zhang-94417a295/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-accent transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
