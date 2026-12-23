export type ReelWorkflow =
  | "AI Agent & Talking-Head Editors"
  | "Long-to-Short Auto-Clippers"
  | "Full Pipeline & Script-to-Reel";

export type InputSource = "Talking-Head Footage" | "Long Video / Podcast" | "Text Prompt / Script";

export interface ReelRepository {
  id: string;
  name: string;
  repo: string;
  url: string;
  workflow: ReelWorkflow;
  inputSource: InputSource;
  stack: string;
  stars: string;
  setupType: "AI Skill / CLI" | "MCP Server" | "Desktop App" | "Docker" | "Remotion / TS";
  summary: string;
  bestForGoodwin: string;
  cloneCommand: string;
  quickStart: string[];
}

export const REEL_REPOSITORIES: ReelRepository[] = [
  // 1. AI Agent & Talking-Head Editors
  {
    id: "ghost-editor",
    name: "Ghost Editor",
    repo: "kurbaitaev/ghost-editor",
    url: "https://github.com/kurbaitaev/ghost-editor",
    workflow: "AI Agent & Talking-Head Editors",
    inputSource: "Talking-Head Footage",
    stack: "Python",
    stars: "1.5k+",
    setupType: "AI Skill / CLI",
    summary:
      "Open-source Claude Code and Codex video editing skill built as a CapCut/Submagic alternative for talking-head Reels, dynamic captions, and motion graphics.",
    bestForGoodwin:
      "Founder & dealer testimonial Reels with punchy animated captions and brand-colored highlights.",
    cloneCommand: "git clone https://github.com/kurbaitaev/ghost-editor.git",
    quickStart: [
      "git clone https://github.com/kurbaitaev/ghost-editor.git",
      "cd ghost-editor && pip install -r requirements.txt",
    ],
  },
  {
    id: "video-edit-skill",
    name: "Video Edit Skill",
    repo: "tenfoldmarc/video-edit-skill",
    url: "https://github.com/tenfoldmarc/video-edit-skill",
    workflow: "AI Agent & Talking-Head Editors",
    inputSource: "Talking-Head Footage",
    stack: "Python / Node.js",
    stars: "Rising",
    setupType: "AI Skill / CLI",
    summary:
      "Turns raw talking-head clips into finished Reels by cutting dead air, adding 4K punch-ins, removing backgrounds, checking Instagram safe zones, and inserting animations.",
    bestForGoodwin:
      "Fast turnaround for battery care tips & dealer pitch clips with Instagram safe-zone checks.",
    cloneCommand: "git clone https://github.com/tenfoldmarc/video-edit-skill.git",
    quickStart: [
      "git clone https://github.com/tenfoldmarc/video-edit-skill.git",
      "cd video-edit-skill && npm install",
    ],
  },
  {
    id: "instaedits",
    name: "InstaEdits",
    repo: "yashm1/instaedits",
    url: "https://github.com/yashm1/instaedits",
    workflow: "AI Agent & Talking-Head Editors",
    inputSource: "Talking-Head Footage",
    stack: "TypeScript / Remotion",
    stars: "Active",
    setupType: "Remotion / TS",
    summary:
      "Takes a script and talking-head video as input and outputs an edited Reel complete with Remotion infographics, captions, music, and sound effects.",
    bestForGoodwin:
      "Technical explainer Reels (e.g., 550+ CCA, 30G Shock Proofing, Calcium-Tin grids) with crisp Remotion data overlays.",
    cloneCommand: "git clone https://github.com/yashm1/instaedits.git",
    quickStart: [
      "git clone https://github.com/yashm1/instaedits.git",
      "cd instaedits && npm install && npm run dev",
    ],
  },
  {
    id: "favstash-video-skills",
    name: "Favstash AI Video Skills",
    repo: "alisadiq-ai/favstash-ai-video-editing-skills",
    url: "https://github.com/alisadiq-ai/favstash-ai-video-editing-skills",
    workflow: "AI Agent & Talking-Head Editors",
    inputSource: "Talking-Head Footage",
    stack: "JavaScript",
    stars: "200+",
    setupType: "AI Skill / CLI",
    summary:
      "AI video editing skills packed with 99 film looks, motion graphics, and live previewing tailored for Instagram Reels and YouTube Shorts.",
    bestForGoodwin:
      "Cinematic color-graded factory tours and flagship battery product reveals.",
    cloneCommand: "git clone https://github.com/alisadiq-ai/favstash-ai-video-editing-skills.git",
    quickStart: [
      "git clone https://github.com/alisadiq-ai/favstash-ai-video-editing-skills.git",
      "cd favstash-ai-video-editing-skills && npm install",
    ],
  },

  // 2. Long-to-Short Auto-Clippers
  {
    id: "autoclip",
    name: "AutoClip",
    repo: "zhouxiaoka/autoclip",
    url: "https://github.com/zhouxiaoka/autoclip",
    workflow: "Long-to-Short Auto-Clippers",
    inputSource: "Long Video / Podcast",
    stack: "Python / MCP",
    stars: "19k+",
    setupType: "MCP Server",
    summary:
      "Local-first AI video clipping tool and MCP server for automatically slicing long videos into high-retention vertical short-form clips.",
    bestForGoodwin:
      "Auto-clipping dealer conferences, factory walkthroughs, and long YouTube product reviews into 10+ Reels.",
    cloneCommand: "git clone https://github.com/zhouxiaoka/autoclip.git",
    quickStart: [
      "git clone https://github.com/zhouxiaoka/autoclip.git",
      "cd autoclip && pip install -e .",
    ],
  },
  {
    id: "yt-short-clipper",
    name: "YT Short Clipper",
    repo: "jipraks/yt-short-clipper",
    url: "https://github.com/jipraks/yt-short-clipper",
    workflow: "Long-to-Short Auto-Clippers",
    inputSource: "Long Video / Podcast",
    stack: "TypeScript / Rust",
    stars: "1.1k+",
    setupType: "Desktop App",
    summary:
      "Desktop app that turns long-form videos into 9:16 Reels using AI highlight detection, MediaPipe face-tracking reframe, and word-by-word captions.",
    bestForGoodwin:
      "One-click desktop workflow for marketing staff to reframe horizontal dealer interviews into vertical 9:16 Reels.",
    cloneCommand: "git clone https://github.com/jipraks/yt-short-clipper.git",
    quickStart: [
      "git clone https://github.com/jipraks/yt-short-clipper.git",
      "cd yt-short-clipper && npm install",
    ],
  },
  {
    id: "openshorts",
    name: "OpenShorts",
    repo: "mutonby/openshorts",
    url: "https://github.com/mutonby/openshorts",
    workflow: "Long-to-Short Auto-Clippers",
    inputSource: "Long Video / Podcast",
    stack: "Docker / Python",
    stars: "Active",
    setupType: "Docker",
    summary:
      "Self-hosted Docker tool that converts podcasts and long videos into vertical Reels with face tracking and watermark-free captions.",
    bestForGoodwin:
      "Self-hosted team server for unlimited watermark-free Reel generation without SaaS subscriptions.",
    cloneCommand: "git clone https://github.com/mutonby/openshorts.git",
    quickStart: [
      "git clone https://github.com/mutonby/openshorts.git",
      "cd openshorts && docker compose up -d",
    ],
  },

  // 3. Full Pipeline & Script-to-Reel Generators
  {
    id: "openreels",
    name: "OpenReels",
    repo: "tsensei/OpenReels",
    url: "https://github.com/tsensei/OpenReels",
    workflow: "Full Pipeline & Script-to-Reel",
    inputSource: "Text Prompt / Script",
    stack: "TypeScript / Remotion",
    stars: "275+",
    setupType: "Remotion / TS",
    summary:
      "End-to-end CLI pipeline that takes a topic and handles research, scriptwriting, TTS voiceover, visuals, music, captions, and Remotion assembly in one command.",
    bestForGoodwin:
      "Automated daily product & battery-care Reels straight from a single topic prompt without filming.",
    cloneCommand: "git clone https://github.com/tsensei/OpenReels.git",
    quickStart: [
      "git clone https://github.com/tsensei/OpenReels.git",
      "cd OpenReels && npm install",
    ],
  },
  {
    id: "instagram-agent-skill",
    name: "Instagram Agent Skill",
    repo: "Jakeschincariol/instagram-agent-skill",
    url: "https://github.com/Jakeschincariol/instagram-agent-skill",
    workflow: "Full Pipeline & Script-to-Reel",
    inputSource: "Text Prompt / Script",
    stack: "Python",
    stars: "14k+",
    setupType: "AI Skill / CLI",
    summary:
      "Pre-edit and growth skill that generates timed beat sheets, scores hooks against 26 viral formulas, and lints Instagram captions for reach.",
    bestForGoodwin:
      "High-converting viral hooks & beat sheets for Goodwin Batteries campaigns before shooting or rendering.",
    cloneCommand: "git clone https://github.com/Jakeschincariol/instagram-agent-skill.git",
    quickStart: [
      "git clone https://github.com/Jakeschincariol/instagram-agent-skill.git",
      "cd instagram-agent-skill",
    ],
  },
  {
    id: "cutflow",
    name: "CutFlow",
    repo: "carnoba/cutflow",
    url: "https://github.com/carnoba/cutflow",
    workflow: "Full Pipeline & Script-to-Reel",
    inputSource: "Text Prompt / Script",
    stack: "Python / MCP",
    stars: "Active",
    setupType: "MCP Server",
    summary:
      "Autonomous AI editing studio and MCP server tailored for fast-paced Reels and beat-synced product montages.",
    bestForGoodwin:
      "Beat-synced montage Reels showcasing Goodwin Two-Wheeler, Car, Commercial, and Tubular Inverter lineups.",
    cloneCommand: "git clone https://github.com/carnoba/cutflow.git",
    quickStart: [
      "git clone https://github.com/carnoba/cutflow.git",
      "cd cutflow && pip install -r requirements.txt",
    ],
  },
];

export interface GoodwinReelTemplate {
  id: string;
  title: string;
  duration: string;
  recommendedRepo: string;
  hook: string;
  beats: { time: string; visual: string; voiceover: string }[];
  caption: string;
}

export const GOODWIN_REEL_TEMPLATES: GoodwinReelTemplate[] = [
  {
    id: "two-wheeler-cold-start",
    title: "Two-Wheeler VRLA Instant Cold-Start Challenge",
    duration: "30s",
    recommendedRepo: "yashm1/instaedits or kurbaitaev/ghost-editor",
    hook: "Your bike hesitates at 6 AM in winter? Here's why 90% of batteries fail early.",
    beats: [
      { time: "0:00–0:04", visual: "Close-up of bike ignition cranking instantly + 550+ CCA overlay", voiceover: "Your bike hesitates at 6 AM in winter? Here is why ordinary batteries fail." },
      { time: "0:04–0:14", visual: "3D cutaway / close-up of Goodwin TZ5LB sealed AGM VRLA casing", voiceover: "Goodwin VRLA AGM batteries use 99.99% pure calcium-tin radial grids with zero water top-up." },
      { time: "0:14–0:23", visual: "Rough road vibration shot + 30G Shock Proofing badge", voiceover: "Built with 30G vibration armor for Indian potholes and up to 48-month warranty." },
      { time: "0:23–0:30", visual: "QR scan on battery sticker + goodwinbatteries.in URL", voiceover: "Find your exact bike battery in 10 seconds at goodwinbatteries.in." },
    ],
    caption: "Instant crank. Zero maintenance. 30G Indian-road armor. ⚡🏍️ Find your exact bike match at goodwinbatteries.in #GoodwinBatteries #TwoWheelerBattery #VRLA #MadeInIndia",
  },
  {
    id: "digital-qr-warranty",
    title: "Paperless 10-Second Digital QR Warranty Swap",
    duration: "25s",
    recommendedRepo: "tsensei/OpenReels or tenfoldmarc/video-edit-skill",
    hook: "Lost your paper battery warranty card? With Goodwin, you never need one.",
    beats: [
      { time: "0:00–0:04", visual: "Crumpled paper warranty card tossed aside -> phone scanning Goodwin QR", voiceover: "Lost your paper battery warranty card? With Goodwin, you never need one." },
      { time: "0:04–0:15", visual: "Screen recording of goodwinbatteries.in/warranty serial check", voiceover: "Every Goodwin battery has a laser-tracked serial number verified online in 10 seconds." },
      { time: "0:15–0:25", visual: "Dealer handing over fresh replacement battery + 500+ Dealers badge", voiceover: "Fast, paperless warranty swaps across 500+ authorized dealers nationwide." },
    ],
    caption: "No paper bills. No waiting. Instant QR warranty verification across 500+ Goodwin dealers. 🛡️🔋 Check yours at goodwinbatteries.in/warranty #GoodwinBatteries #DigitalWarranty",
  },
  {
    id: "dealer-partner-pitch",
    title: "Become an Authorized Goodwin Dealer / Distributor",
    duration: "35s",
    recommendedRepo: "Jakeschincariol/instagram-agent-skill + carnoba/cutflow",
    hook: "Auto parts & battery dealers: stop settling for razor-thin margins.",
    beats: [
      { time: "0:00–0:05", visual: "Beat-synced montage of Goodwin factory dispatch & stock racks", voiceover: "Battery dealers—stop settling for razor-thin margins and slow warranty claims." },
      { time: "0:05–0:18", visual: "Highlight cards: Direct Factory Pricing • Territory Protection • 30+ SKUs", voiceover: "Partner directly with Goodwin Batteries for factory-direct margins across 2W, 4W, Commercial, and Tubular Inverter lines." },
      { time: "0:18–0:28", visual: "Dealer portal screen showing instant warranty registration", voiceover: "Our digital dealer portal automates warranty registration and speeds up customer swaps." },
      { time: "0:28–0:35", visual: "CTA card: Call 96677 24411 | goodwinbatteries.in/dealer-distributor", voiceover: "Call 96677 24411 or apply online today to lock your territory." },
    ],
    caption: "Expand your battery business with factory-direct margins & paperless warranty automation. 💼⚡ Call 96677 24411 or apply at goodwinbatteries.in/dealer-distributor #BatteryDealer #GoodwinBatteries",
  },
];
