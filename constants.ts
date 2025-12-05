import { StartupIdea } from './types';

export const SEED_IDEAS: StartupIdea[] = [
  {
    id: "seed-1",
    name: "MicroSaaS Validator",
    category: "Developer Tools",
    difficulty: "Medium",
    timeEstimate: "2 weeks",
    techStack: ["Next.js", "Stripe API", "OpenAI API"],
    coreIdea: "A platform that automatically generates landing pages and runs small Google Ads campaigns to test demand for user-submitted startup ideas for $50.",
    validation: [
      "Check search volume for 'validate startup idea'",
      "Post on IndieHackers to gauge interest in automated validation",
      "Manually run one validation campaign for a friend"
    ],
    mvp: [
      "User input form for idea description",
      "Automated landing page generator (AI-based text)",
      "Integration with a payment gateway",
      "Manual ad setup initially (concierge MVP)"
    ],
    stretch: [
      "Full ad automation",
      "A/B testing varying value propositions",
      "Dashboard for click-through analytics"
    ],
    uiHint: "Minimalist dashboard with a single 'Validate Now' call to action. Use green accents for 'verified' status.",
    ignitePrompt: "Build a landing page generator that accepts a prompt and outputs a React component.",
    readmeSummary: "Automated idea validation service using AI-generated landing pages and micro-ad campaigns."
  },
  {
    id: "seed-2",
    name: "NomadNests",
    category: "Real Estate / Travel",
    difficulty: "Easy",
    timeEstimate: "3 weeks",
    techStack: ["React", "Firebase", "Google Maps API"],
    coreIdea: "A curated directory of coffee shops and coworking spaces specifically rated by wifi speed, power outlet availability, and noise level for remote workers.",
    validation: [
      "Survey remote workers in digital nomad subreddits",
      "Check competition (WorkFrom is old/cluttered)",
      "Create a spreadsheet MVP and share it"
    ],
    mvp: [
      "Map view of current city",
      "List of locations with 3 key metrics (Wifi, Power, Noise)",
      "User submission form for new spots"
    ],
    stretch: [
      "Real-time occupancy tracking",
      " 'Check-in' feature for social proof",
      "Paid verified listings for cafe owners"
    ],
    uiHint: "Map-centric interface. split view: map on left, cards on right. Clean, airy aesthetic.",
    ignitePrompt: "Create a mobile-first layout showing a map pin and a details card for a coffee shop.",
    readmeSummary: "Crowdsourced workspace finder for digital nomads focused on practical work needs."
  },
  {
    id: "seed-3",
    name: "LegacyLocker",
    category: "Consumer / Security",
    difficulty: "Hard",
    timeEstimate: "1 month",
    techStack: ["Node.js", "PostgreSQL", "Encryption Libs"],
    coreIdea: "A digital dead man's switch. If you don't check in via email/app for a set period, it automatically sends pre-written messages and file access to your loved ones.",
    validation: [
      "Interview people about their digital asset inheritance plans",
      "Legal research on digital inheritance",
      "Landing page collecting waitlist emails"
    ],
    mvp: [
      "Secure user account creation",
      "Heartbeat check-in mechanism (email link)",
      "One 'Beneficiary' setup",
      "Simple text message storage"
    ],
    stretch: [
      "Integration with password managers",
      "Blockchain-based proof of life",
      "Video message recording"
    ],
    uiHint: "Trustworthy, secure aesthetic. Deep blues and shield iconography. Very clear, step-by-step wizards.",
    ignitePrompt: "Design a secure 'Vault' interface where users can upload files and assign a recipient.",
    readmeSummary: "Automated digital inheritance system ensuring your digital legacy is passed on."
  },
  {
    id: "seed-4",
    name: "MealPrepMate",
    category: "Health & Fitness",
    difficulty: "Medium",
    timeEstimate: "2 weeks",
    techStack: ["Vue.js", "Spoonacular API", "Supabase"],
    coreIdea: "Generates a shopping list and meal plan based strictly on the current discounts at local grocery stores (scraped or API).",
    validation: [
      "Compare grocery flyer apps (Flipp) vs meal planners",
      "Ask budget-conscious shoppers if they plan meals around sales",
      "Manually match a flyer to recipes and see if it saves money"
    ],
    mvp: [
      "Input zip code to find store flyers",
      "Select 3-4 key ingredients on sale",
      "Generate recipes using those ingredients",
      "Export shopping list"
    ],
    stretch: [
      "Pantry inventory tracking",
      "Macro-nutrient calculation",
      "Price history tracking"
    ],
    uiHint: "Clean, card-based recipe view. Green tags for 'Saved $X'. Mobile-focused for in-store use.",
    ignitePrompt: "Build a recipe card component that highlights ingredients found on sale.",
    readmeSummary: "Budget meal planner that reverse-engineers recipes from local grocery store discounts."
  },
  {
    id: "seed-5",
    name: "SkillSwap",
    category: "Education / Social",
    difficulty: "Medium",
    timeEstimate: "3 weeks",
    techStack: ["React Native", "WebRTC", "Firebase"],
    coreIdea: "Tinder for learning. Match with someone who wants to learn what you know, and knows what you want to learn. 1:1 video calls.",
    validation: [
      "Post in language learning forums",
      "Check demand for 'language exchange' vs general skills",
      "Concierge MVP: Match 10 people manually via email"
    ],
    mvp: [
      "Profile creation (I offer: X, I want: Y)",
      "Simple matching algorithm",
      "Chat interface to schedule calls",
      "Basic rating system"
    ],
    stretch: [
      "In-app video calling",
      "Timed sessions with curriculum",
      "Gamified streaks"
    ],
    uiHint: "Playful but professional. Profile cards with clear 'Teach' and 'Learn' columns.",
    ignitePrompt: "Create a swiping interface for user profiles displaying skills.",
    readmeSummary: "Peer-to-peer skill exchange platform connecting learners directly."
  },
  {
    id: "seed-6",
    name: "SubscriptionCull",
    category: "FinTech",
    difficulty: "Hard",
    timeEstimate: "4 weeks",
    techStack: ["Plaid API", "React", "Express"],
    coreIdea: "Connects to bank account, identifies recurring subscription payments, and provides a 'One Click Cancel' (via generated email/letter) service.",
    validation: [
      "Ask friends how many unused subs they have",
      "Research 'Rocket Money' competitors",
      "Validate the 'cancellation' pain point (is it finding them or cancelling them?)"
    ],
    mvp: [
      "Bank transaction import (Plaid)",
      "Regex logic to identify subscriptions",
      "Dashboard showing monthly burn",
      "Template generator for cancellation emails"
    ],
    stretch: [
      "Automated negotiation for lower rates",
      "Virtual cards to auto-kill future charges",
      "Shared subscription management"
    ],
    uiHint: "Data-heavy but clean. Red highlights for 'Waste'. Big clear numbers for 'Annual Savings'.",
    ignitePrompt: "Design a dashboard widget showing total monthly subscription costs vs utilization.",
    readmeSummary: "Automated subscription tracker and cancellation assistant."
  },
  {
    id: "seed-7",
    name: "LocalLens",
    category: "Media / News",
    difficulty: "Easy",
    timeEstimate: "2 weeks",
    techStack: ["Next.js", "NewsAPI", "Leaflet"],
    coreIdea: "Hyper-local news aggregator that places news stories on a map. See what's happening on your specific street block.",
    validation: [
      "Check NextDoor complaints (too noisy)",
      "See if local papers have map views (usually no)",
      "Prototype with 50 curated local links"
    ],
    mvp: [
      "Map interface",
      "Scraper for local police blotters/news sites",
      "Geocoding of news addresses",
      "Time filter (Today, This Week)"
    ],
    stretch: [
      "User reporter submissions",
      "Push notifications for events within 1km",
      "Community moderation"
    ],
    uiHint: "Map dominance. News pins with category icons (Crime, Event, Opening).",
    ignitePrompt: "Build a map interface that renders news markers with popover summaries.",
    readmeSummary: "Geospatial news aggregator visualizing local events on a map."
  },
  {
    id: "seed-8",
    name: "DocuBrief",
    category: "B2B / Productivity",
    difficulty: "Medium",
    timeEstimate: "2 weeks",
    techStack: ["Python", "LangChain", "React"],
    coreIdea: "AI tool that summarizes long legal contracts or Terms of Service into 'What you're actually agreeing to' bullet points.",
    validation: [
      "Everyone hates reading TOS",
      "Check 'Terms of Service; Didn't Read' project",
      "Test with a standard lease agreement"
    ],
    mvp: [
      "Text input / PDF upload",
      "LLM summarization pipeline",
      "Risk highlighting (Red flags)",
      "Simple shareable link"
    ],
    stretch: [
      "Browser extension for checkout pages",
      "Specific 'Lease' or 'Freelance' modes",
      "Compare versions of documents"
    ],
    uiHint: "Very text focused, high contrast. Split screen: Original text vs Simplified summary.",
    ignitePrompt: "Create a document viewer with a sidebar for AI-generated insights.",
    readmeSummary: "AI-powered summarizer for complex legal documents and agreements."
  },
  {
    id: "seed-9",
    name: "GiftGuru",
    category: "E-commerce",
    difficulty: "Easy",
    timeEstimate: "1 week",
    techStack: ["React", "Amazon Product API", "OpenAI"],
    coreIdea: "Describe a person (age, interests, relation) and get 5 highly specific, non-generic gift recommendations with purchase links.",
    validation: [
      "Gift giving anxiety is high",
      "Generic lists are useless",
      "Run a manual service for holidays"
    ],
    mvp: [
      "Simple form (Who is it for? What do they like?)",
      "Prompt engineering for specific ideas",
      "Affiliate link integration",
      "Save for later"
    ],
    stretch: [
      "Calendar integration for birthdays",
      "Price tracking for gifts",
      "Social sharing for group buying"
    ],
    uiHint: "Festive but elegant. Clean typography. High-quality product images.",
    ignitePrompt: "Design a multi-step form for capturing user persona details for gift matching.",
    readmeSummary: "AI-driven gift recommendation engine based on detailed recipient personas."
  },
  {
    id: "seed-10",
    name: "CodeSnippet.io",
    category: "Developer Tools",
    difficulty: "Easy",
    timeEstimate: "1 week",
    techStack: ["Next.js", "Supabase", "PrismJS"],
    coreIdea: "A visually beautiful way to share code snippets as images (like Carbon) but with persistent links and editable text for the receiver.",
    validation: [
      "Carbon.now.sh is popular but static",
      "Devs share code on Twitter/LinkedIn constantly",
      "Need for copy-paste ability from images"
    ],
    mvp: [
      "Code editor input",
      "Beautiful syntax highlighting themes",
      "Generate unique URL",
      "Export as PNG option"
    ],
    stretch: [
      "Analytics on views/copies",
      "Integration with VS Code",
      "Comment system on specific lines"
    ],
    uiHint: "Dark mode default. Sleek, glowing accents. Focus on the code window.",
    ignitePrompt: "Build a code editor component with selectable themes and window controls.",
    readmeSummary: "Shareable, beautiful code snippets that remain text-selectable and editable."
  }
];

export const EMAIL_SUBJECT_PREFIX = "Your DailyIgnite Idea: ";
