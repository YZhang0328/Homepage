import type { ModellingStage } from "./modellingTypes";

export const commodityOverviewStages: ModellingStage[] = [
  {
    id: "derivatives-payoffs",
    label: "Pricing & valuation",
    summary: "Start with the cash flows and decisions in the contract, then choose price dynamics that capture the risks driving its value.",
    methods: [
      {
        id: "derivatives-contract-value",
        title: "Payoffs and contractual flexibility",
        construction: "Delivery indices, averaging dates, payment terms and exercise rights define the payoff. Valuation discounts the expected cash flows under market-consistent price dynamics. Black '76 and Bachelier provide standard pricing models for European options on forwards and futures. Black '76 assumes a lognormal underlying price, while Bachelier models normally distributed price changes in absolute units, such as euros per MWh, allowing the underlying price to move below zero. Average-price and basket options depend on how their constituent prices move together. Spreads add exposure to differences between delivery periods, locations or commodities, while barriers depend on the price path. For swing contracts, dynamic programming or least-squares Monte Carlo compares immediate exercise with the value of retaining rights, subject to volume and rate constraints.",
        tradingUse: "For an average-price option, the model must capture how prices on different fixing dates move together. For a calendar-spread option, it must capture how prices for two delivery months move together. These correlations affect the volatility of the average or spread, the option value and the hedge required for each price exposure.",
        references: [
          { label: "OpenGamma: Black '76 option formulae", url: "https://strata.opengamma.io/apidocs/com/opengamma/strata/pricer/impl/option/BlackFormulaRepository.html" },
          { label: "OpenGamma: Bachelier option formulae", url: "https://strata.opengamma.io/apidocs/com/opengamma/strata/pricer/impl/option/NormalFormulaRepository.html" },
          { label: "Longstaff & Schwartz: simulation and exercise", url: "https://www.anderson.ucla.edu/documents/areas/fac/finance/file11.pdf" },
        ],
      },
      {
        id: "derivatives-market-calibration",
        title: "Price dynamics and market calibration",
        construction: "Multi-factor models describe common price moves and changes in curve shape, with seasonal loadings and mean reversion where appropriate. Risk-neutral valuation uses price dynamics calibrated to traded instruments. Forward and option quotes constrain price levels, volatility and the variation of implied volatility across strikes; historical co-movement provides additional evidence for dependence assumptions where quotes are sparse. Two models may fit individual option prices equally well yet assign different values to a spread because their correlations differ.",
        tradingUse: "Assess calibration errors alongside parameter stability and the exposures being priced. For simulation-based valuation, check convergence and compare simpler payoffs with analytical benchmarks before relying on more complex results.",
        references: [
          { label: "Clewlow & Strickland: multi-factor energy models", url: "https://www.researchgate.net/publication/23697100_A_Multi-Factor_Model_for_Energy_Derivatives" },
          { label: "Glasserman: Monte Carlo valuation", url: "https://link.springer.com/book/10.1007/978-0-387-21617-1" },
        ],
      },
    ],
  },
  {
    id: "derivatives-hedging-risk",
    label: "Hedging & P&L",
    summary: "Translate valuation sensitivities into tradable hedge exposures, then reconcile portfolio value with cash flows and realised results.",
    methods: [
      {
        id: "derivatives-hedge-mapping",
        title: "From sensitivities to hedge positions",
        construction: "Delta measures exposure to price moves, gamma captures how that exposure changes, and vega measures sensitivity to volatility. For a calibrated model, the useful hedge measure is often sensitivity to observable market quotes. This can be calculated by changing a quote and recalibrating, or through a calibration Jacobian that maps quote changes into model parameters. Grouping the resulting exposures by commodity and delivery period makes them comparable with available futures and options.",
        tradingUse: "Use these sensitivities to select and size hedges in tradable futures and options. Assess how closely each instrument matches the exposure's commodity, delivery period, location and pricing index, alongside its liquidity and transaction costs. If a more liquid contract is used as a substitute, measure the remaining exposure to price differences between that contract and the position being hedged.",
        references: [
          { label: "OpenGamma: market sensitivities and hedging risk", url: "https://quant.opengamma.io/Sensitivity-Computation-OpenGamma.pdf" },
          { label: "OpenGamma: calibration Jacobian", url: "https://strata.opengamma.io/apidocs/com/opengamma/strata/market/curve/JacobianCalibrationMatrix.html" },
        ],
      },
      {
        id: "derivatives-portfolio-risk",
        title: "Portfolio risk and P&L attribution",
        construction: "Bring physical exposures, derivatives and hedges onto consistent curves, units and currency conventions. Track fixings, exercise, settlement and cash flows as contracts move through their lifecycle. Explain changes in portfolio value through price and volatility moves, time decay, currency effects and trading activity. Compare sensitivity-based attribution with full revaluation; unexplained differences can reveal missing risk factors, lifecycle events or numerical issues.",
        tradingUse: "Stress delivery-period spreads, location basis and physical volumes alongside outright prices. Include collateral and liquidity needs: a hedge can reduce economic exposure while increasing near-term cash requirements.",
        references: [
          { label: "OpenGamma: valuation and cash-flow measures", url: "https://strata.opengamma.io/apidocs/com/opengamma/strata/measure/Measures.html" },
          { label: "RWE: commodity, liquidity and collateral risk", url: "https://www.rwe.com/-/media/RWE/documents/05-investor-relations/finanzkalendar-und-veroeffentlichungen/2025-GJ/RWE-Annual-Report-2025.pdf" },
        ],
      },
    ],
  },
  {
    id: "market-making-quote-risk",
    label: "Market making",
    summary: "Connect valuation to buy and sell quotes, then adjust those quotes for the positions created by customer trades and the cost of hedging them.",
    methods: [
      {
        id: "market-making-quote-design",
        title: "Fair value, inventory and quote design",
        construction: "A market maker provides liquidity by quoting a bid to buy and an offer to sell, seeking to earn the bid–offer spread. Valuation gives a reference price for those quotes. Customer trades create positions that the dealer must hold or hedge. If customer sales leave the dealer with too much long inventory, lowering the bid discourages further purchases and lowering the offer encourages sales. Stochastic-control models choose how these quotes should change as inventory and prices evolve, allowing for uncertainty about future customer trades and market moves.",
        tradingUse: "The quoted spread and trade size must also allow for hedging costs and any price risk left by the hedge. Using a contract from another month, hub or commodity can leave exposure to differences between the two prices. Hedging immediately reduces exposure at a trading cost. The dealer can instead hold the position in anticipation of later customer trades in the opposite direction. Those trades may reduce the position, but their timing and size are uncertain. While the position remains unhedged, price changes continue to affect its value.",
        references: [
          { label: "Avellaneda & Stoikov: market-making models", url: "https://math.nyu.edu/inmemoriam/avellaneda/HighFrequencyTrading.pdf" },
          { label: "Guéant and co-authors: inventory risk", url: "https://arxiv.org/abs/1105.3115" },
        ],
      },
    ],
  },
];
