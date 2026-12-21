import { getAllStories, getTopicDefinition, type StoryIndexItem } from "./newsTopics";

export interface TopicHubDefinition {
  slug: string;
  label: string;
  title: string;
  description: string;
  summary: string;
  searchIntent: string;
  topicSlugs: string[];
  storySlugs: string[];
  keyQuestions: string[];
}

export interface TopicHubView extends TopicHubDefinition {
  stories: StoryIndexItem[];
  topics: Array<NonNullable<ReturnType<typeof getTopicDefinition>>>;
}

const storyIndex = new Map<string, StoryIndexItem>(
  getAllStories().map((story) => [story.slug, story])
);

const hubDefinitions: TopicHubDefinition[] = [
  {
    "slug": "power-markets-data-centres",
    "label": "Power & gas",
    "title": "European power reforms change price shape and hedging",
    "description": "German EEG 2027, French curtailment and solar hedging reforms, firm-power investment, gas storage and LNG delivery.",
    "summary": "Follow Germany's EEG and grid reforms into project timing and cash flows, and France's curtailment and forward-sale changes into negative prices and tradable shape. Gas, LNG and nuclear briefings connect those policy changes to the wider physical supply balance. Earlier analysis remains available below.",
    "searchIntent": "EEG 2027, French negative power prices, EDF OA solar hedging, European power curves, gas and LNG",
    "topicSlugs": [
      "power-markets",
      "electricity",
      "rate-design",
      "load-growth",
      "data-centres",
      "energy-islands",
      "oil",
      "macro",
      "gas",
      "lng",
      "gas-storage",
      "nuclear-power",
      "renewable-support",
      "negative-prices",
      "power-hedging"
    ],
    "storySlugs": [
      "germany-eeg-2027-renewable-power-cfd-grid-access",
      "france-2027-oa-curtailment-negative-power-prices",
      "france-2027-edf-oa-solar-forward-hedging",
      "germany-gas-storage-winter-deliverability-december-2026",
      "germany-capacity-market-firm-power-december-2026",
      "france-nuclear-investment-german-power-spread-december-2026",
      "russian-lng-ban-europe-winter-cargo-replacement-2026",
      "lng-capacity-wave-qatar-delay-delivered-supply-2026",
      "ai-power-market-reset-2026",
      "why-pjm-capacity-prices-matter",
      "pjm-capacity-prices-data-centers-2026",
      "energy-islands-shadow-grid-2026",
      "oil-supply-shock-math",
      "pjm-shared-reliability-market-design-2026",
      "pjm-large-load-curtailment-strategy-2026",
      "ferc-summer-reliability-large-load-2026"
    ],
    "keyQuestions": [
      "How do EEG 2027 approval, contract vintages and grid limits change deliverable German power?",
      "How does French OA curtailment change auction outcomes and negative-price tails?",
      "Which solar shape risks can the new forward products actually hedge?",
      "Which assets can deliver electricity through sustained scarcity?",
      "How do gas storage and LNG availability affect power hedges?",
      "What separates announced nuclear and LNG capacity from usable supply?"
    ]
  },
  {
    "slug": "agents-governance",
    "label": "AI Research & Agents",
    "title": "AI research and agent economics depend on accepted output",
    "description": "A reading hub on AI-assisted research, independent verification, agent supervision, frontier-model costs, and enterprise distribution.",
    "summary": "Read December's major research claims alongside the evidence for dependable execution. These briefings distinguish mathematical announcements from accepted results and reported benchmarks from the cost of completing a customer's actual work.",
    "searchIntent": "AI mathematics, proof verification, enterprise agents, cost per accepted task, frontier availability",
    "topicSlugs": [
      "mcp",
      "agents",
      "enterprise-ai",
      "ai-governance",
      "software-engineering",
      "ai-research",
      "model-economics"
    ],
    "storySlugs": [
      "ai-millennium-problem-claims-verification-december-2026",
      "openai-eim1-agent-control-incident-december-2026",
      "gpt-6-3-astra-cost-accepted-task-2026",
      "gemini-free-agent-workspace-distribution-december-2026",
      "anthropic-frontier-training-delay-ai-supply-2026",
      "mcp-97-million-installs-standard",
      "claude-code-autonomous-software-agent",
      "microsoft-frontier-suite",
      "openai-promptfoo-evals-infrastructure",
      "anthropic-enterprise-dominance-2026",
      "openai-codex-safety-controls-2026",
      "gamedevbench-multimodal-agents-2026"
    ],
    "keyQuestions": [
      "What has been claimed, checked, and independently accepted?",
      "What does an accepted task cost after supervision and review?",
      "How do distribution and release timing affect enterprise adoption?"
    ]
  },
  {
    "slug": "stablecoins-payments",
    "label": "Stablecoins & Payments",
    "title": "Digital money competes on liquidity, distribution, and usable settlement",
    "description": "A reading hub on stablecoin reserves, tokenised deposits, the digital euro, and wholesale settlement, with earlier analysis retained for context.",
    "summary": "December's policy decisions and live pilots make digital money easier to assess as a business. Follow reserve income, funding requirements, distribution costs, and operating arrangements to assess whether faster transfers produce useful savings.",
    "searchIntent": "stablecoin reserves, tokenised deposits, digital euro, settlement liquidity, payment distribution",
    "topicSlugs": [
      "stablecoins",
      "payments",
      "fintech",
      "regulation",
      "treasury",
      "agentic-commerce",
      "tokenised-settlement",
      "digital-euro"
    ],
    "storySlugs": [
      "swift-live-tokenised-deposits-liquidity-december-2026",
      "uk-systemic-stablecoin-final-rules-reserve-economics-2026",
      "occ-genius-applications-stablecoin-deadline-2026",
      "digital-euro-agreement-payment-economics-december-2026",
      "uk-tokenisation-roadmap-central-bank-settlement-2026",
      "stablecoin-stack-race-2026",
      "genius-act-stablecoins-payment-infrastructure",
      "stablecoin-treasury-management-2026",
      "revolut-us-bank-charter",
      "agentic-commerce-liability-stack-2026",
      "coinbase-checkout-stablecoin-acceptance-2026",
      "mastercard-yellow-card-stablecoin-corridors-2026",
      "adyen-sap-unified-payment-stack-2026"
    ],
    "keyQuestions": [
      "How do reserve requirements affect stablecoin earnings?",
      "When does faster settlement release usable liquidity?",
      "What must happen between a policy agreement and payment adoption?"
    ]
  }
];

function lookupStory(slug: string) {
  return storyIndex.get(slug) ?? null;
}

export function getTopicHubDefinition(hubSlug: string) {
  return hubDefinitions.find((hub) => hub.slug === hubSlug) ?? null;
}

export function getHubTopics(hubSlug: string) {
  const hub = getTopicHubDefinition(hubSlug);
  if (!hub) {
    return [];
  }

  return hub.topicSlugs
    .map((topicSlug) => getTopicDefinition(topicSlug))
    .filter((topic): topic is NonNullable<ReturnType<typeof getTopicDefinition>> =>
      Boolean(topic)
    );
}

export function getStoriesForHub(hubSlug: string) {
  const hub = getTopicHubDefinition(hubSlug);
  if (!hub) {
    return [];
  }

  return hub.storySlugs
    .map((storySlug) => lookupStory(storySlug))
    .filter((story): story is StoryIndexItem => Boolean(story));
}

export function getTopicHubs(): TopicHubView[] {
  return hubDefinitions.map((hub) => ({
    ...hub,
    stories: getStoriesForHub(hub.slug),
    topics: getHubTopics(hub.slug),
  }));
}
