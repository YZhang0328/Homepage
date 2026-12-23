import { useRef, useState } from "react";
import ModellingGuide, { ModellingNav } from "@/components/ModellingGuide";
import { commodityOverviewStages } from "@/data/commodityOverview";

const topics = [
  { id: "derivatives-payoffs", label: "Pricing & valuation", description: "Payoff structure, price dynamics and calibration." },
  { id: "derivatives-hedging-risk", label: "Hedging & P&L", description: "Market sensitivities, portfolio exposure and cash flows." },
  { id: "market-making-quote-risk", label: "Market making", description: "Inventory, quote design and hedging costs." },
];

export default function CommodityQuantSections() {
  const readerRef = useRef<HTMLDivElement>(null);
  const [activeTopic, setActiveTopic] = useState(topics[0].id);

  return (
    <section id="commodity-derivatives" className="commodity-quant-section mx-auto max-w-6xl scroll-mt-24 px-6 pt-8 pb-12 md:pt-10 md:pb-16">
      <div className="border-t border-border pt-8 md:pt-10">
        <header>
          <h2 className="font-serif text-3xl font-bold leading-tight lg:text-4xl">Commodity Derivatives &amp; Risk</h2>
        </header>
        <div className="mt-8 grid items-stretch gap-6 md:mt-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.55fr)] md:gap-8">
          <div className="min-w-0 space-y-6">
            <p className="leading-relaxed text-muted">
              Contract terms define the cash flows to be valued. An average-price
              option depends on prices across its fixing period; a spread option
              depends on how its price legs move together. Calibration to forward
              and option quotes ties those valuations to current market prices.
            </p>
            <p className="leading-relaxed text-muted">
              Risk sensitivities measure how value changes when prices or
              volatility move. They help size hedges and explain P&amp;L from
              market moves. For market making, valuation provides a reference
              price, while inventory and hedging costs influence the bid and
              offer.
            </p>
            <ModellingNav
              label="Commodity pricing and trading topics"
              links={topics}
              readerRef={readerRef}
              variant="topics"
              activeId={activeTopic}
            />
          </div>
          <ModellingGuide
            id="commodity-derivatives-guide"
            title="Pricing, hedging & market making"
            stages={commodityOverviewStages}
            readerRef={readerRef}
            variant="editorial"
            onStageChange={setActiveTopic}
          />
        </div>
      </div>
    </section>
  );
}
