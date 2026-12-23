import { useRef, useState } from "react";
import ModellingGuide, { ModellingNav } from "@/components/ModellingGuide";
import { gasModellingStages } from "@/data/gasMethodology";

const guideLinks = [
  {
    id: "gas-price-formation",
    label: "Supply & flows",
    description: "Regional balances, delivered costs and supplier behaviour.",
  },
  {
    id: "gas-asset-optimisation",
    label: "Storage & flexible supply",
    description: "Inventory, swing contracts and production timing.",
  },
  {
    id: "gas-transport-and-lng",
    label: "Pipelines & LNG",
    description: "Transport rights, cargo routing and destination value.",
  },
  {
    id: "gas-curves-and-scenarios",
    label: "Prices & optionality",
    description: "Forward curves, forecasts and the value of flexibility.",
  },
  {
    id: "gas-trading-and-portfolios",
    label: "Trading the portfolio",
    description: "Gas-to-power margins, hedges and trading signals.",
  },
];

export default function GasMarketSection() {
  const readerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(guideLinks[0].id);

  return (
    <section id="gas-market-modelling" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-8 pb-12 md:pt-10 md:pb-16">
      <div className="border-t border-border pt-8 md:pt-10">
        <header>
          <h2 className="font-serif text-3xl font-bold leading-tight lg:text-4xl">
            Gas Market Modelling &amp; Asset Optimisation
          </h2>
        </header>

        <div className="mt-8 grid items-start gap-6 md:mt-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.55fr)] md:gap-8">
          <div className="min-w-0 space-y-6">
            <p className="leading-relaxed text-muted">
              A gas position can change value through storage, access to another
              hub or a different LNG destination. Modelling starts with delivered
              supply and the choices each asset or contract allows, then connects
              those choices to forward prices, hedges and portfolio returns.
            </p>
            <ModellingNav
              label="Gas modelling framework"
              readerRef={readerRef}
              variant="topics"
              activeId={activeStage}
              links={guideLinks}
            />
          </div>
          <ModellingGuide
            id="gas-modelling-guide"
            title="Gas & LNG analysis"
            variant="editorial"
            stages={gasModellingStages}
            readerRef={readerRef}
            onStageChange={setActiveStage}
          />
        </div>
      </div>
    </section>
  );
}
