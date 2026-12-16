// Read from public/projects/*, public/newsboard and the live sites (Dec 2026)
import birthday from "@/assets/projects/birthday.webp"
import jhograLogo from "@/assets/projects/jhogra-logo.webp"
import newsBoard from "@/assets/projects/news-board.webp"
import nnTab from "@/assets/projects/nn-tab.webp"
import sbAssistant from "@/assets/projects/sb-assistant.webp"
import ytVibe from "@/assets/projects/yt-premium-vibe.webp"

export type Project = {
  title: string
  kind: string
  problem: string
  tools: string[]
  image: string
  imageAlt: string
  // logo art instead of a screenshot
  logo?: boolean
  live?: { label: string; href: string } // no live link: card shows "Back soon"
  more?: { label: string; href: string }
  code?: string
  wide?: boolean
  // crop screenshot around its middle instead of the top
  center?: boolean
  // Product Hunt launch: shows "Launching on Product Hunt · date" before the day, then links to the post
  productHunt?: { date: string; slug: string }
  // live number fetched from the project's own data, e.g. News Board editions
  liveStat?: "newsBoardEditions"
}

export const projects: Project[] = [
  {
    title: "News Board",
    kind: "Daily newspaper",
    problem: "BBA students get one morning read of business news, with why each story matters, in Bangla and English.",
    tools: ["Claude Code", "Routines", "GitHub Pages"],
    image: newsBoard,
    imageAlt: "Sandip's Board front page with market prices and a lead story",
    live: { label: "Read today’s issue", href: "https://news.itzsandippal.com/" },
    more: { label: "How it works", href: "/projects/news-board/" },
    code: "https://github.com/sandip617/news-board",
    wide: true,
    productHunt: { date: "2026-12-17", slug: "news-board" },
    liveStat: "newsBoardEditions",
  },
  {
    title: "YT Premium Vibe",
    kind: "Browser extension",
    problem: "Skips YouTube ads, sponsors and Shorts, and summarises videos with AI, without paying for Premium.",
    tools: ["Chrome", "Safari", "Gemini", "yt-dlp"],
    image: ytVibe,
    imageAlt: "YT Premium Vibe logo with its eleven feature names",
    live: { label: "Get it", href: "/projects/yt-premium-vibe/" },
    code: "https://github.com/sandip617/YT-Premium-Vibe-Extension",
    productHunt: { date: "2026-12-20", slug: "yt-premium-vibe" },
  },
  {
    title: "SB Assistant",
    kind: "Mac voice assistant",
    problem: "Study planning, quizzes and Mac control by voice in Bangla, with everything kept on your own Mac.",
    tools: ["Claude Code", "Node", "macOS"],
    image: sbAssistant,
    imageAlt: "SB Assistant's glowing gold ring showing SB online",
    live: { label: "Get it", href: "/projects/sb-assistant/" },
    code: "https://github.com/sandip617/SB-Assistant",
    productHunt: { date: "2026-12-29", slug: "sb-assistant-2" },
  },
  {
    title: "NN Tab",
    kind: "Browser extension",
    problem: "Replaces a cluttered new tab with a calm one: clock, quotes, notes and a bookmarks grid that opens instantly.",
    tools: ["HTML", "CSS", "JavaScript", "Xcode"],
    image: nnTab,
    imageAlt: "NN Tab dark new tab page with clock, notes and bookmark icons",
    live: { label: "Get it", href: "/projects/nn-tab/" },
    code: "https://github.com/sandip617/Safari-New_Tab_Extension",
    wide: true,
    productHunt: { date: "2026-12-23", slug: "nn-tab" },
  },
  {
    title: "Jhogra Card",
    kind: "Party game · Bangla",
    problem: "A Bengali family card game where 4–8 people each play on their own phone and act out silly excuses.",
    tools: ["Web app", "Google sign-in"],
    image: jhograLogo,
    imageAlt: "Jhogra Card logo",
    logo: true,
    // Offline until it moves to a new server; restore: live: { label: "Play", href: "https://jhogra.itzsandippal.com" },
  },
  {
    title: "Greeting Card",
    kind: "Birthday & puja cards",
    problem: "Anyone can make a Bangla or English birthday or Puja card with their own photo, and share it on WhatsApp in one tap.",
    tools: ["HTML", "CSS", "JavaScript", "Cloudflare"],
    image: birthday,
    imageAlt: "Pink greeting page with balloons reading Shubhechha janao",
    center: true,
    live: { label: "Make a card", href: "https://greetingcard.itzsandippal.com/" },
    code: "https://github.com/sandip617/happy-birthday-mittar",
    wide: true,
    productHunt: { date: "2026-12-26", slug: "greeting-card" },
  },
]
