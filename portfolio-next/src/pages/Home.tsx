import { Link } from "react-router-dom";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap, TrendingUp } from "lucide-react";
import BrandTicker from "@/components/BrandTicker";
import CommodityQuantSections from "@/components/CommodityQuantSections";
import GasMarketSection from "@/components/GasMarketSection";
import ModellingGuide, { ModellingNav } from "@/components/ModellingGuide";
import Seo from "@/components/Seo";
import { getTopicsWithCounts } from "@/data/newsTopics";
import { powerModellingStages } from "@/data/powerMethodology";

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
        description="Quantitative research in commodity markets, covering power and gas modelling, derivatives pricing, risk management and market microstructure."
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
              "Commodity derivatives pricing",
              "Market risk",
              "Market microstructure",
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
            I developed power price curves now used in live trading and
            asset valuation. My modelling background combines machine learning,
            statistics and mathematical optimisation with an understanding of
            generation economics and market clearing.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              {
                label: "Curve construction",
                title: "Market-consistent power curves",
                text: "The framework connects modelled price structure with traded forward prices, reflecting differences across delivery profiles and seasons. It provides a consistent basis for trading, hedging and asset valuation.",
              },
              {
                label: "Research to production",
                title: "From model design to live trading",
                text: "I led model design, backtesting, validation and rollout with traders, Risk Control and Product Management. The curves replaced legacy models in Germany, France, Spain, the Netherlands and the UK. I also built risk dashboards for ongoing model review and risk monitoring.",
              },
              {
                label: "Market responsibility",
                title: "Curve methodology across seven markets",
                text: "I remain responsible for the hybrid curve methodology in Germany, France, Spain, the Netherlands, the UK, Belgium and Austria. The framework combines machine learning, statistical modelling and calibration to traded forward prices, with assumptions tailored to each market.",
              },
              {
                label: "Trading applications",
                title: "Turn model outputs into trading signals",
                text: "Comparing modelled scenarios with market prices helps identify trading opportunities in price shape and spreads. I use weather and generation-cost sensitivities to test the view behind a trade and assess how its expected margin changes.",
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
      <nav aria-label="Commodity expertise areas" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-6 pt-12 text-sm">
        <span className="text-xs uppercase tracking-wide text-muted">Modelling &amp; trading</span>
        {[
          { id: "power-market-modelling", label: "Power markets" },
          { id: "gas-market-modelling", label: "Gas & LNG" },
          { id: "commodity-derivatives", label: "Derivatives, risk & market making" },
        ].map((area) => (
          <a key={area.id} href={`#${area.id}`} className="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground">
            {area.label}
          </a>
        ))}
      </nav>
      <section id="power-market-modelling" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-12 pb-12 md:pt-16 md:pb-16">
        <div className="power-modelling-layout grid items-stretch gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] md:gap-10">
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
            <ModellingNav
              label="Power modelling framework"
              readerRef={methodologyReaderRef}
              links={[
                { id: "market-representation", label: "Supply & bidding" },
                { id: "welfare-market-coupling", label: "Clearing & prices" },
                { id: "forward-calibration", label: "Forward calibration" },
                { id: "commercial-decisions", label: "Trading & asset value" },
              ]}
            />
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

          <ModellingGuide
            id="modelling-guide"
            stages={powerModellingStages}
            readerRef={methodologyReaderRef}
          />
        </div>
      </section>

      <GasMarketSection />

      <CommodityQuantSections />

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
