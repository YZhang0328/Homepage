import type { ModellingStage } from "./modellingTypes";

// Public methods grouped around gas-market decisions and asset flexibility.
export const gasModellingStages: ModellingStage[] = [
  {
    "id": "gas-price-formation",
    "label": "Supply, flows and regional prices",
    "summary": "Supply costs, pipeline bottlenecks and competing LNG destinations determine which source balances a region. Market models connect those physical limits with demand and supplier behaviour.",
    "methods": [
      {
        "id": "gas-delivered-supply",
        "title": "Merit order: compare delivered supply",
        "construction": "Build a supply curve for a particular market and delivery period. Compare available field production, pipeline imports and LNG after transport costs and losses. Storage withdrawals enter at the value of the gas kept for later use, plus withdrawal costs. Demand can also respond through fuel switching or reduced consumption.",
        "tradingUse": "Identify which source or demand response balances the market. A cold-weather shock can move prices sharply once cheap supply, pipeline capacity or storage deliverability runs out.",
        "boundary": "Competing LNG destinations and the value of stored gas change the supply order as regional prices and inventories move.",
        "references": [
          {
            "label": "CME: gas supply, demand and infrastructure limits",
            "url": "https://www.cmegroup.com/education/courses/introduction-to-energy/introduction-to-natural-gas/understanding-supply-and-demand-natural-gas"
          },
          {
            "label": "KYOS: storage opportunity costs",
            "url": "https://www.kyos.com/solution/gas-storage-optimization/"
          }
        ]
      },
      {
        "id": "gas-network-cost-minimization",
        "title": "Cost minimization across the gas network",
        "construction": "Represent production areas and demand centres as nodes connected by pipelines and LNG routes. Minimise supply and delivery costs over time, subject to gas balances, infrastructure capacity, storage inventories and contract obligations. Linear programming (LP) handles continuous flows; mixed-integer linear programming (MILP) adds discrete operating or investment decisions.",
        "equation": "Minimise supply + transport + storage costs, subject to regional gas balances and capacity limits",
        "tradingUse": "Estimate flows, bottlenecks and regional price differences. In a convex model, the gas-balance dual gives the marginal cost of meeting one more unit of demand at that node and time.",
        "boundary": "Deterministic runs assume known future inputs. Weather and outage scenarios test the resulting supply pattern and marginal costs.",
        "references": [
          {
            "label": "AFRY: minimum-cost global gas modelling",
            "url": "https://afry.com/en/services/advisory/market-analysis-and-forecasting/pegasus4-afrys-global-gas-market-model"
          },
          {
            "label": "EWI: gas infrastructure and intertemporal dispatch",
            "url": "https://www.ewi.uni-koeln.de/en/methods/tiger/"
          }
        ]
      },
      {
        "id": "gas-strategic-equilibrium",
        "title": "Strategic supply and market equilibrium",
        "construction": "Let suppliers choose export volumes in response to demand and competing suppliers. An equilibrium model solves these profit-maximising decisions together with transport and market balances. Mixed complementarity formulations can represent competition, capacity scarcity and strategic behaviour within the same framework.",
        "tradingUse": "Test how concentrated supply, a new export route or a contract change affects regional prices and infrastructure value.",
        "boundary": "The results are sensitive to competition assumptions, demand elasticity and the model's time resolution.",
        "references": [
          {
            "label": "EWI: strategic gas-market equilibrium",
            "url": "https://www.ewi.uni-koeln.de/de/methoden/columbus/"
          },
          {
            "label": "Hecking & Panke: spatial gas-market formulation",
            "url": "https://www.ewi.uni-koeln.de/cms/wp-content/uploads/2017/01/EWI-WP-12-06-COLUMBUS%E2%80%93A-global-gas-market-model.pdf"
          }
        ]
      }
    ]
  },
  {
    "id": "gas-asset-optimisation",
    "label": "Storage and flexible supply",
    "summary": "Storage links today's gas balance to future delivery. Swing contracts and flexible field production provide other ways to shift volumes, each with its own operating and contractual limits.",
    "methods": [
      {
        "id": "gas-storage-optimisation",
        "title": "Storage: intrinsic schedules and stochastic decisions",
        "construction": "First optimise injections and withdrawals against today's forward curve to calculate intrinsic value. Rolling intrinsic updates the schedule and hedges as the curve moves. Stochastic dynamic programming or LSMC compares acting today with the expected value of waiting, subject to inventory-dependent rates, fuel losses, costs and terminal inventory requirements.",
        "equation": "Inventory tomorrow = inventory today + injections − withdrawals − storage fuel and losses",
        "tradingUse": "Produce injection and withdrawal thresholds, feasible schedules and hedge sensitivities. Simulate decisions as prices become known to measure the margin captured by the operating and hedging strategy.",
        "references": [
          {
            "label": "KYOS: intrinsic, rolling and stochastic storage methods",
            "url": "https://www.kyos.com/solution/gas-storage-optimization/"
          },
          {
            "label": "Boogert & de Jong: simulation and operating decisions",
            "url": "https://www.energyquants.com/assets/uploads/documenten/boogert-de-jong-gas-storage-multifactor.pdf"
          }
        ]
      },
      {
        "id": "gas-swing-contracts",
        "title": "Swing contracts: decide how much gas to take",
        "construction": "Optimise daily nominations against the contract price and resale or replacement value. Respect daily and cumulative volume limits, take-or-pay terms and any make-up rights. Dynamic programming or least-squares Monte Carlo (LSMC) tracks remaining obligations and estimates the value of keeping volume flexibility for later.",
        "tradingUse": "Set nomination thresholds, price flexible supply and calculate forward hedges. A contract can cover changing customer demand while leaving some gas available for higher-value periods.",
        "references": [
          {
            "label": "KYOS: swing constraints, LSMC and hedging",
            "url": "https://www.kyos.com/solution/swing-contract-optimization/"
          }
        ]
      },
      {
        "id": "gas-production-planning",
        "title": "Gas fields: production timing and deliverability",
        "construction": "Choose production rates across wells and periods while respecting reservoir performance, depletion and processing or export capacity. Multi-period optimisation compares today's sales with the value of gas left for later. Detailed models may need nonlinear reservoir and pressure relationships; practical planning models can use approximations and discrete operating decisions.",
        "tradingUse": "Assess the value of permitted production flexibility, maintenance timing and additional processing capacity. Feed realistic production availability into supply forecasts and sales commitments.",
        "boundary": "Reservoir interactions, production licences and joint-venture commitments set the available flexibility.",
        "references": [
          {
            "label": "Research: multiperiod gas-production optimisation",
            "url": "https://doi.org/10.1016/j.petrol.2011.03.007"
          },
          {
            "label": "Equinor: production flexibility and field constraints",
            "url": "https://cdn.equinor.com/files/h61q9gi9/global/7bbc3e86584d1bc68584fb84bbd340a9116b19e2.pdf?equinor-gas-seminar-2019-transcript.pdf="
          }
        ]
      }
    ]
  },
  {
    "id": "gas-transport-and-lng",
    "label": "Pipeline capacity and LNG cargoes",
    "summary": "Moving gas between hubs earns the delivered price difference after transport costs. LNG routing adds vessel schedules, cargo windows and terminal access to the calculation.",
    "methods": [
      {
        "id": "gas-pipeline-optimisation",
        "title": "Pipelines: transport rights and operating limits",
        "construction": "For a capacity holder, optimise flows between markets against hub spreads after tariffs, fuel and losses. Represent booked capacity, nomination rules and interruption rights. For a network operator, hydraulic models add pressure, compressor operation and linepack, the gas held inside the pipes; these can require nonlinear optimisation.",
        "tradingUse": "Value transport capacity and test whether a regional price difference can be monetised with available delivery rights. Compare capacity bookings with short-term purchases and alternative supply routes.",
        "references": [
          {
            "label": "GAMS: nonlinear gas flow and pressure constraints",
            "url": "https://www.gams.com/latest/gamslib_ml/libhtml/gamslib_gastrans.html"
          },
          {
            "label": "ENTSOG: capacity, nominations and physical flows",
            "url": "https://transparency.entsog.eu/pdf/TP_REG715_Documentation_TP_API_v1.3.pdf"
          }
        ]
      },
      {
        "id": "gas-lng-optimisation",
        "title": "LNG: optimise cargoes, shipping and terminals together",
        "construction": "Choose cargo liftings, destinations and delivery dates alongside vessel schedules, tank inventories and regasification capacity. MILP can represent voyages, berth windows, vessel availability and contract commitments. Rolling-horizon or multistage stochastic models allow later choices to respond to changing prices and availability.",
        "tradingUse": "Compare destination netbacks after freight, boil-off and relevant terminal costs. Value diversions, cargo swaps and delivery flexibility within the rights granted by each contract, including who controls shipping under free-on-board (FOB) or delivered terms.",
        "boundary": "Cargo routing uses incremental voyage and terminal costs. Investment appraisal includes capacity charges and other committed costs, with consistent currency, energy and delivery conventions.",
        "references": [
          {
            "label": "SINTEF: LNG inventory routing and delivery schedules",
            "url": "https://www.sintef.no/publikasjoner/publikasjon/806587/"
          },
          {
            "label": "SINTEF: multistage stochastic LNG portfolio planning",
            "url": "https://www.sintef.no/en/publications/publication/0198cc456852-54afc7f8-3958-4a94-852d-80dad526f6d9/"
          },
          {
            "label": "Shell: physical LNG trading and destination flexibility",
            "url": "https://www.shell.com/what-we-do/oil-and-natural-gas/liquefied-natural-gas-lng"
          }
        ]
      }
    ]
  },
  {
    "id": "gas-curves-and-scenarios",
    "label": "Forward curves and the value of optionality",
    "summary": "Gas contracts combine exposure to delivery dates, hubs and price indices. Daily curves price those deliveries; demand forecasts and joint price simulations support nomination decisions, hedging and flexibility valuation.",
    "methods": [
      {
        "id": "gas-forward-curves",
        "title": "Daily gas curves anchored to traded contracts",
        "construction": "Build a coherent daily curve from quoted gas products, retaining market levels across overlapping delivery periods. Shape unquoted days with seasonal and calendar structure. Use the relevant gas-day hours, delivery weights and settlement rules when reconciling daily prices with monthly, quarterly and seasonal contracts.",
        "tradingUse": "Price supply profiles, storage schedules and contract nominations on the same basis as the hedge instruments. Separate outright exposure from calendar spreads and the price difference between hubs, known as basis.",
        "boundary": "Bid–offer ranges and quote availability determine how precisely the curve can be calibrated, especially at longer maturities.",
        "references": [
          {
            "label": "KYOS: market-calibrated gas forward curves",
            "url": "https://www.kyos.com/data-services/price-data/"
          },
          {
            "label": "ICE: TTF gas-day and delivery specifications",
            "url": "https://www.ice.com/products/45436633/dutch-ttf-gas-daily-futures"
          }
        ]
      },
      {
        "id": "gas-statistical-forecasts",
        "title": "Statistical and machine-learning forecasts",
        "construction": "Forecast heating demand from temperature, calendar effects and recent consumption; model industrial demand and gas-fired generation separately. Regression, time-series models and machine learning can also predict prices or spreads from weather revisions, inventories, flows and outages. A hybrid approach feeds demand forecasts into a physical market model.",
        "tradingUse": "Translate a changed weather forecast or supply interruption into a range of demand and price outcomes. Compare that range with what the market already prices.",
        "boundary": "Evaluate forecast errors across normal demand and scarcity periods, using the weather forecasts available on each historical date.",
        "references": [
          {
            "label": "ICIS: demand forecasts linked to gas optimisation",
            "url": "https://iaee2025paris.org/download/contribution/abstract/147/147_abstract_20250113_090136.pdf"
          },
          {
            "label": "Research: machine learning for gas-price forecasts",
            "url": "https://www.mdpi.com/1996-1073/12/9/1680"
          }
        ]
      },
      {
        "id": "gas-stochastic-price-models",
        "title": "Joint spot, forward and spread simulations",
        "construction": "Simulate price paths with factors for short-lived shocks, persistent curve moves and seasonality. Include relationships across delivery months and hubs, and add LNG, freight, FX or power exposures where the asset needs them. Calibrate to the current curve and use observable option prices where available, alongside historical behaviour.",
        "tradingUse": "Value flexibility under different future price paths and calculate hedge sensitivities. Storage depends on the movement of time spreads; an LNG diversion depends on destination spreads after delivery costs.",
        "boundary": "Option valuation uses market-consistent price dynamics; earnings-risk analysis uses real-world scenarios. Storage value depends on the volatility of tradable spreads and how the facility can respond.",
        "references": [
          {
            "label": "Boogert & de Jong: multifactor gas-storage valuation",
            "url": "https://www.energyquants.com/assets/uploads/documenten/boogert-de-jong-gas-storage-multifactor.pdf"
          },
          {
            "label": "Baringa: LNG optionality, basis and hedging risks",
            "url": "https://www.baringa.com/en/industries/energy-resources/energy-commodities-trading/navigating-risk-lng-trading/"
          }
        ]
      }
    ]
  },
  {
    "id": "gas-trading-and-portfolios",
    "label": "Gas-to-power and portfolio trading",
    "summary": "Gas-fired generation links gas prices to power and carbon. Across a wider portfolio, operating schedules and hedge positions determine margins, liquidity needs and capital at risk.",
    "methods": [
      {
        "id": "gas-power-clean-spark",
        "title": "Gas–power trading and the clean spark spread",
        "construction": "Link gas-fired dispatch to power prices, gas costs, efficiency and carbon allowances. The clean spark spread measures the energy margin after fuel and carbon. A coupled gas–power model also captures the feedback: generation increases gas demand, while constrained gas delivery can limit generation and raise power prices.",
        "equation": "Clean spark spread = power price − gas price / efficiency − carbon price × emissions per MWh of electricity",
        "tradingUse": "Compare selling gas with using it to generate electricity. Gas delivery and electricity sales form the physical legs. Financial legs can hedge the expected generation margin through power futures sales and efficiency-adjusted gas and carbon hedges. Update those hedge volumes as expected dispatch changes.",
        "boundary": "Dispatch also depends on start-up costs, minimum run times and variable O&M. Gas, power and carbon positions need consistent delivery periods and fuel-quality conventions.",
        "references": [
          {
            "label": "S&P Global: spark and clean spark methodology",
            "url": "https://www.spglobal.com/content/dam/spglobal/ci/en/documents/platts/en/our-methodology/methodology-specifications/electric-power/european-electricity-specifications.pdf"
          },
          {
            "label": "CME: fuel-to-power hedge ratios",
            "url": "https://www.cmegroup.com/tools-information/calc_spark.html"
          },
          {
            "label": "Energy Exemplar: coupled gas and power constraints",
            "url": "https://www.energyexemplar.com/industries/gas"
          }
        ]
      },
      {
        "id": "gas-portfolio-management",
        "title": "Portfolio value, hedging and capital allocation",
        "construction": "Optimise supply, storage, transport and LNG commitments as one portfolio, alongside financial hedges. Track purchase and sales exposures by hub, delivery period, index and currency. Shared capacity and contract obligations mean the value of adding an asset depends on the portfolio already held.",
        "tradingUse": "Compare expected cash flows and downside across hedging and investment choices. Use NPV for investment appraisal, exposure sensitivities for hedge design, and earnings or cash-flow-at-risk for operating risk. Include collateral, credit limits and liquidity when sizing positions.",
        "boundary": "Use one operating schedule for shared assets and attribute cash flows to physical operations, hedges and financing.",
        "references": [
          {
            "label": "Baringa: integrated LNG and energy portfolios",
            "url": "https://www.baringa.com/en/industries/energy-resources/energy-commodities-trading/value-of-integrated-energy-portfolios/"
          },
          {
            "label": "Baringa: LNG volume, basis, credit and liquidity risk",
            "url": "https://www.baringa.com/en/industries/energy-resources/energy-commodities-trading/navigating-risk-lng-trading/"
          },
          {
            "label": "RWE: gas, transport, storage and LNG portfolio management",
            "url": "https://www.rwe.com/-/media/RWE/documents/05-investor-relations/finanzkalendar-und-veroeffentlichungen/veroeffentlichungen-und-praesentationen/RWE-factbook-2025.pdf"
          }
        ]
      },
      {
        "id": "gas-trading-signals",
        "title": "Trading signals and backtesting",
        "construction": "Turn changes in the gas balance into testable views on outright prices, calendar spreads and hub basis. Track weather-driven demand revisions, storage trajectories, pipeline outages and LNG send-out. Compare feasible flows and asset operating thresholds with market prices to identify where the market view and model view differ.",
        "tradingUse": "Backtest the actual decision: a spread trade, hedge adjustment, storage nomination or cargo allocation. Use data as first published, realistic trading times, bid–offer costs and available capacity. Measure net P&L, drawdowns, collateral needs and performance across different market regimes.",
        "references": [
          {
            "label": "ENTSOG: timestamped gas-flow and capacity data",
            "url": "https://www.entsog.eu/transparency-gl"
          },
          {
            "label": "GIE: storage inventories and LNG send-out",
            "url": "https://www.gie.eu/agsi-and-alsi-transparency-platforms/"
          },
          {
            "label": "KYOS: published valuation and trading benchmarks",
            "url": "https://www.kyos.com/gas-storage-and-swing-quarterly-update/"
          }
        ]
      }
    ]
  }
];
