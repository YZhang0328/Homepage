export interface MethodReference {
  label: string;
  url: string;
}

export interface PowerModellingMethod {
  id: string;
  title: string;
  construction: string;
  tradingUse: string;
  boundary: string;
  equation?: string;
  references: MethodReference[];
}

export interface PowerModellingStage {
  category: "price-model" | "curve-construction" | "commercial-application";
  id: string;
  label: string;
  summary: string;
  methods: PowerModellingMethod[];
}

// A guide to established modelling approaches, not a list of proprietary
// implementations or a claim that every approach has been deployed personally.
// Practical modelling approaches can be combined. Forward construction and
// commercial applications are presented separately from price modelling.
export const powerModellingStages: PowerModellingStage[] = [
  {
    "id": "market-representation",
    "category": "price-model",
    "label": "Power-price modelling methods",
    "summary": "These approaches differ in what they represent and how they calculate prices. They can be combined: for example, adjust real bids and then clear them with network constraints.",
    "methods": [
      {
        "id": "merit-order",
        "title": "Merit order: rank generation by cost",
        "construction": "Calculate the cost of producing one more MWh for each available plant, then rank generation from cheapest to most expensive. Add enough supply to meet demand. In this simple model, the last plant needed sets the price. Count renewable output once, as supply or as a deduction from demand.",
        "equation": "SRMC = fuel price / electrical efficiency + CO2 price × emissions per MWh of electricity + variable O&M",
        "tradingUse": "Identify the price-setting technology and see how changes in demand, fuel or carbon costs move the market along the stack.",
        "boundary": "This is the simple benchmark. Start-up decisions, storage and grid congestion need additional constraints, which a full dispatch model can include.",
        "references": [
          {
            "label": "PyPSA: market dispatch and network constraints",
            "url": "https://docs.pypsa.org/stable/examples/example-1/"
          }
        ]
      },
      {
        "id": "dispatch-unit-commitment",
        "title": "Cost minimization (LP/MILP)",
        "construction": "Choose which plants run and how much they produce to meet demand at the lowest total cost. Include fuel, carbon, start-up and other operating costs. Enforce supply-demand balance, output and ramp limits, minimum run times, storage energy balances, hydro limits and network capacity. LP handles continuous dispatch; MILP adds on/off decisions.",
        "tradingUse": "Test how weather, outages or grid constraints change dispatch and prices. Compare the value of flexible plants and storage under the same physical limits.",
        "boundary": "In a convex dispatch model, the balance constraint's dual value measures the cost of one more unit of demand. With start-up decisions, prices need a separate rule; raw mixed-integer solver outputs are not settlement prices.",
        "references": [
          {
            "label": "PyPSA: market dispatch and network constraints",
            "url": "https://docs.pypsa.org/stable/examples/example-1/"
          },
          {
            "label": "PyPSA: unit-commitment formulations",
            "url": "https://docs.pypsa.org/stable/user-guide/optimization/unit-commitment/"
          },
          {
            "label": "PyPSA: interpreting prices with commitment",
            "url": "https://docs.pypsa.org/stable/examples/uc-prices/"
          }
        ],
        "equation": "Minimise total generation and start-up costs, subject to demand, plant and grid constraints"
      },
      {
        "id": "strategic-bidding",
        "title": "Strategic bidding and agent-based models",
        "construction": "Cournot models let firms choose output; supply-function models let them choose offer curves. Both account for rivals' responses. Agent-based models simulate participants with different bidding rules or learned strategies over repeated auctions.",
        "tradingUse": "Test how competition, withholding and rule changes affect prices and revenues.",
        "boundary": "Results depend on what participants know and how they bid. Check simulated behaviour against market data.",
        "references": [
          {
            "label": "Klemperer & Meyer: supply-function equilibria",
            "url": "https://www.nuffield.ox.ac.uk/economics/papers/Abstracts/MeyerSupplyFunction.html"
          },
          {
            "label": "ASSUME: agent-based electricity-market simulation",
            "url": "https://github.com/assume-framework/assume"
          }
        ]
      },
      {
        "id": "structural-stochastic-stacks",
        "title": "Structural supply-stack models",
        "construction": "Approximate the supply stack with a curve rather than modelling every unit. Demand selects a point on that curve; fuel and carbon prices move its cost levels. Fit the curve parameters to historical data, including efficiency ranges, bid levels and capacity adjustments, or set them from engineering assumptions.",
        "tradingUse": "Quickly test how demand, fuel prices or available capacity change the price. This supports price forecasts, scenario analysis and the valuation of a plant's operating flexibility.",
        "boundary": "Fitted parameters summarise market behaviour and may differ from measured plant data. A fitted fundamental price model does not automatically match quoted forward contracts; option valuation also needs appropriate pricing assumptions.",
        "references": [
          {
            "label": "Carmona, Coulon & Schwarz: multi-fuel structural modelling",
            "url": "https://collaborate.princeton.edu/en/publications/electricity-price-modeling-and-asset-valuation-a-multi-fuel-struc/"
          },
          {
            "label": "Ghelasi & Ziel: A data-driven merit order (Energy Economics, 2026)",
            "url": "https://www.sciencedirect.com/science/article/pii/S0140988325009442"
          }
        ]
      },
      {
        "id": "statistical-probabilistic-models",
        "title": "Statistical and machine-learning forecasts",
        "construction": "Learn how historical prices, demand, weather, outages, fuel and carbon costs relate to future prices. Models range from regression to gradient boosting and neural networks. Predict a range of outcomes as well as a single expected price.",
        "tradingUse": "Track changes in expected prices and spreads, and weigh a trade's expected return against its downside and execution costs.",
        "boundary": "Test on later data using only information available at the forecast time. Check whether forecast ranges match observed outcomes, including negative prices and shortages.",
        "references": [
          {
            "label": "Lago et al.: forecasting benchmarks and evaluation practice",
            "url": "https://arxiv.org/abs/2008.08004"
          }
        ]
      },
      {
        "id": "welfare-market-coupling",
        "title": "Order books and European day-ahead auctions",
        "construction": "Start with actual buy and sell curves. Adjust prices where fuel or carbon exposure is known, and volumes for demand or renewable revisions, then clear again. European day-ahead auctions match orders across zones to maximise economic surplus, subject to order conditions and grid limits.",
        "tradingUse": "Use bid-volume forecasts such as the X-Model to test how forecast revisions move prices and zonal spreads, especially where few bids can absorb a volume change.",
        "boundary": "Check units and delivery intervals. Published curves may already include accepted blocks and net flows; missing order links or network inputs limit exact replay. Bids can reflect opportunity costs and strategy as well as generation costs.",
        "references": [
          {
            "label": "ENTSO-E: Single Day-Ahead Coupling (SDAC)",
            "url": "https://www.entsoe.eu/network_codes/cacm/implementation/sdac/"
          },
          {
            "label": "Ziel & Steinert: the X-Model",
            "url": "https://arxiv.org/abs/1509.00372"
          },
          {
            "label": "Nord Pool: aggregated curve data conventions",
            "url": "https://www.nordpoolgroup.com/en/services/power-market-data-services/day-ahead-market-data/"
          }
        ]
      }
    ]
  },
  {
    "id": "forward-calibration",
    "label": "Hourly forward curves",
    "summary": "Combine an hourly shape model with quoted forward contracts to construct a market price reference. This is a curve-construction task, separate from forecasting future spot prices.",
    "methods": [
      {
        "id": "hourly-forward-construction",
        "title": "Hourly shape and forward calibration",
        "construction": "Estimate hourly patterns with statistical or machine-learning models, then fit them to a consistent set of liquid forward quotes. Weight hourly prices using each contract's delivery calendar, including peak definitions and daylight-saving changes. Use a quote hierarchy or weighted fit when observations conflict.",
        "equation": "Σ(hourly price × delivery weight) = contract price; weights sum to 1",
        "tradingUse": "Price different delivery profiles, compare calendar and hourly spreads, and measure how independent scenarios differ from the market curve.",
        "boundary": "Forward prices and expected future spot prices can differ because of risk premia. Keep that distinction when interpreting a fitted curve.",
        "references": [
          {
            "label": "Caldana, Fusai & Roncoroni: hourly forward-curve construction",
            "url": "https://www.sciencedirect.com/science/article/pii/S0377221717301224"
          },
          {
            "label": "EEX: contract details and delivery conventions",
            "url": "https://www.eex.com/en/trading-resources/product-specifications/contract-details-product-codes"
          }
        ]
      }
    ],
    "category": "curve-construction"
  },
  {
    "id": "commercial-decisions",
    "label": "Asset value, portfolios and trading",
    "summary": "Use price scenarios and market curves to value assets, manage portfolio exposures and test trades. Account for physical limits, execution costs and uncertainty.",
    "methods": [
      {
        "id": "multi-market-asset-value",
        "title": "Asset revenues and NPV",
        "construction": "Optimise revenues from wholesale energy, ancillary services and balancing under shared capacity, ramp and energy limits. Add eligible capacity payments and contract settlements. Discount revenues, operating costs and investment over the asset's life to calculate net present value (NPV).",
        "tradingUse": "Decide when to run an asset, which market to use and whether the expected cash flows justify the investment.",
        "boundary": "Keep system savings separate from owner revenue. Use a shared schedule to avoid double counting capacity, and test perfect-foresight value against decisions an operator could actually make.",
        "references": [
          {
            "label": "IRENA: system value and project viability",
            "url": "https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2020/Mar/IRENA_storage_valuation_2020.pdf"
          },
          {
            "label": "NREL: operational benefits and multi-service valuation",
            "url": "https://docs.nlr.gov/docs/fy16osti/65061.pdf"
          }
        ]
      },
      {
        "id": "portfolio-management-hedging",
        "title": "Portfolio management and hedging",
        "construction": "Bring generation, customer demand, storage, PPAs and traded positions into one view, by delivery period and market. Value the portfolio on consistent forward curves and test joint weather, power, gas and carbon scenarios. Track price levels, hourly shape, uncertain volumes and regional price differences, including correlations and natural offsets.",
        "tradingUse": "Choose hedge volumes and delivery periods against the remaining exposure. Balance expected margin with downside cash flow and collateral needs. Use price sensitivities, Value at Risk (VaR) and stress tests to set limits, rebalance positions and explain which exposures drive P&L.",
        "boundary": "Check cash and collateral needs separately from long-term profitability. Correlations can weaken under stress, and financial hedges can leave volume or delivery risk. Account for counterparty exposure, trading liquidity and the clearing rules before assuming positions offset.",
        "references": [
          {
            "label": "RWE: commodity hedging, risk limits and stress testing",
            "url": "https://www.rwe.com/-/media/RWE/documents/05-investor-relations/finanzkalendar-und-veroeffentlichungen/2025-GJ/RWE-Annual-Report-2025.pdf"
          },
          {
            "label": "Axpo: portfolio exposures, hedging and liquidity risk",
            "url": "https://www.axpo.com/content/dam/axpo19/global/annual-results/results_25_26/reports/Finanzbericht%20Axpo%20Holding%20AG%202025_26_EN.pdf"
          },
          {
            "label": "ECC: portfolio margining and collateral requirements",
            "url": "https://www.ecc.de/en/risk-management/margin-methodology/"
          }
        ]
      },
      {
        "id": "trading-signal-validation",
        "title": "Trading signals and backtesting",
        "construction": "Build signals from forecast revisions, changing residual demand, fuel-switching levels and gaps between modelled and traded prices. Define the delivery period, entry and exit rules, and holding period. Test hourly, calendar, cross-border and day-ahead versus intraday spreads through rolling backtests that train on earlier data and trade later periods, using only forecasts, outages and quotes available at each decision time.",
        "tradingUse": "Size positions for forecast uncertainty, portfolio exposure and available liquidity. Model executable bids and offers, order-book depth and partial fills; include fees, slippage, market impact and residual imbalance costs. Price indices are benchmarks, not guaranteed execution prices. Compare net P&L, drawdowns, tail losses and collateral needs with a simple trading benchmark.",
        "boundary": "Check negative-price, low-wind and scarcity periods separately, and stress execution assumptions. Keep final test data separate from rule selection, track all strategies tried and account for selection bias. Paper trading and live monitoring help detect fill errors and model drift. Better forecasts or matching forward quotes alone do not establish a trading edge.",
        "references": [
          {
            "label": "Lago et al.: forecast evaluation and benchmarks",
            "url": "https://arxiv.org/abs/2008.08004"
          },
          {
            "label": "Chen et al.: price-path forecasts and economic evaluation",
            "url": "https://arxiv.org/abs/2506.00044"
          },
          {
            "label": "Bailey et al.: backtest overfitting and strategy selection",
            "url": "https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf"
          },
          {
            "label": "Nord Pool: order types and partial execution",
            "url": "https://www.nordpoolgroup.com/en/trading/intraday-trading/order-types/"
          },
          {
            "label": "EPEX SPOT: intraday indices and trading benchmarks",
            "url": "https://www.epexspot.com/sites/default/files/sites/annual-report-2020/innovation/indices-signals-with-purpose/"
          },
          {
            "label": "Nord Pool: collateral and trading limits",
            "url": "https://www.nordpoolgroup.com/en/trading/Clearing/Collateral/"
          }
        ]
      }
    ],
    "category": "commercial-application"
  }
];
