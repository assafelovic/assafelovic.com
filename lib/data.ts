export const site = {
  name: "Assaf Elovic",
  url: "https://assafe.com",
  portrait: "/images/assaf-elovic.jpg",
  title: "Assaf Elovic",
  description:
    "Building AI agents since 2015. Creator of GPT Researcher, co-founder of Tavily (acquired by Nebius), now building Ora. Angel investor and Sequoia scout.",
  email: "assaf.elovic@gmail.com",
};

export const socials = [
  { label: "github", href: "https://github.com/assafelovic" },
  { label: "x", href: "https://x.com/assaf_elovic" },
  { label: "linkedin", href: "https://www.linkedin.com/in/assafelovic/" },
  { label: "medium", href: "https://medium.com/@assafelovic" },
] as const;

export type Social = (typeof socials)[number];

export const headline = "I like building things that think.";

export const intro = `I’m Assaf. I’ve been building AI agents since 2015, back when we called them bots.

I spent years making machines useful to people. Now I’m building [Ora](https://ora.ai) to do the reverse: make the world usable by machines.

Before Ora, I created [GPT Researcher](https://github.com/assafelovic/gpt-researcher) and co-founded [Tavily](https://tavily.com), which Nebius acquired.`;

export const aboutStory = `I started building AI agents in 2015. We called them bots back then, and convincing people they were useful was a lot harder than it is today.

My first was at ServiceFriend, which Meta later acquired. It’s also where I got [my first patent](https://patents.google.com/patent/US10303758B2/en), for a way to incorporate human feedback into conversations with bots in real time. Next came Tiv.ai, my first startup, a personal assistant on WhatsApp that grew to over five million users. Over the years, I’ve also had the chance to build agents at scale at Wix and monday.com.

In early 2023, I tried getting AutoGPT to do research for me. It kept getting stuck in loops, lost track of its sources, and rarely finished the job.

So I built [GPT Researcher](https://gptr.dev). In July 2023, I released the [first open-source alpha](https://github.com/assafelovic/gpt-researcher/releases/tag/v1.0.0) and [wrote about how it worked](${site.url}/writing/how-i-built-an-autonomous-ai-agent-for-online-research).

I still lead development, and [hundreds of contributors](https://github.com/assafelovic/gpt-researcher/graphs/contributors) have helped shape the project. We’re now at over 30,000 GitHub stars and counting.

Building GPT Researcher made me realize how few everyday tools were designed for agents. Take Google, for example. We skim results, open a few tabs, and pick out what we need. For an agent, every one of those steps had to be built from scratch.

We wanted a search engine that could do all of that for an agent. So Rotem Weiss, Yuval Rozio and I built [Tavily](https://tavily.com).

GPT Researcher gave us a direct way to reach developers, and an early partnership with LangChain helped us earn their trust.

After Nebius acquired Tavily in 2026, I started [Ora](https://ora.ai) with a simple goal: to do for the rest of the web what we’d done for search.

I spent the better part of a decade making machines useful to people. Now I’m working on the reverse: making the world usable by machines.`;

export const thinkingAbout = {
  lead: "The last mile of autonomy. Models stopped being the bottleneck, the world is: AGI will only be as capable as what the web and the physical world let agents do without a human stepping in. Questions I keep coming back to:",
  questions: [
    "How much of the world has to be rebuilt before agents can act on our behalf, on their own?",
    "What does human–agent interaction look like when it empowers people and gives agents real autonomy, instead of trading one for the other?",
    "How much do we delegate, what do we keep, and where does that equilibrium settle?",
  ],
};

export type Post = {
  title: string;
  date: string; // ISO
  year: string;
  featured?: boolean;
} & (
  | { slug: string } // hosted on this site at /writing/[slug]
  | { href: string } // published elsewhere
);

export function postUrl(post: Post): string {
  return "href" in post ? post.href : `/writing/${post.slug}`;
}

export const posts: Post[] = [
  {
    title: "We raised $75M to make the world ready for agents",
    href: "https://ora.ai/blog/we-raised-75m",
    date: "2026-12-02",
    year: "2026",
    featured: true,
  },
  {
    title: "Introducing AgentReady.org: the first open standard for AX",
    href: "https://ora.ai/blog/agentready-launch",
    date: "2026-10-19",
    year: "2026",
  },
  {
    title: "The Hidden Metric That Determines AI Product Success",
    slug: "the-hidden-metric-that-determines-ai-product-success",
    date: "2025-06-11",
    year: "2025",
    featured: true,
  },
  {
    title: "You are Doing Research Wrong",
    slug: "you-are-doing-research-wrong",
    date: "2024-09-06",
    year: "2024",
  },
  {
    title: "How I Built an Autonomous AI Agent for Online Research",
    slug: "how-i-built-an-autonomous-ai-agent-for-online-research",
    date: "2023-07-24",
    year: "2023",
    featured: true,
  },
  {
    title: "Why Open Source Models May Not Win The AI Race",
    slug: "why-open-source-models-may-not-win-the-ai-race",
    date: "2023-06-22",
    year: "2023",
  },
  {
    title: "Action-Driven LLMs: The Future of Chatbot Development",
    slug: "action-driven-llms-the-future-of-chatbot-development",
    date: "2023-02-27",
    year: "2023",
  },
  {
    title: "How to Evaluate Startup Ideas",
    slug: "how-to-evaluate-startup-ideas",
    date: "2019-10-06",
    year: "2019",
    featured: true,
  },
  {
    title: "What I've Learned as VP at a Large Startup",
    slug: "what-ive-learned-as-vp-at-a-large-startup",
    date: "2019-03-04",
    year: "2019",
  },
  {
    title: "How My Startup Grew by Over 1M Users in One Month",
    slug: "how-my-startup-grew-by-over-1m-users-in-one-month",
    date: "2018-06-09",
    year: "2018",
  },
  {
    title: "Bots Are Here to Stay. Here Are 4 Reasons Why",
    slug: "bots-are-here-to-stay-here-are-4-reasons-why",
    date: "2017-09-08",
    year: "2017",
    featured: true,
  },
];

export type Project = {
  name: string;
  href: string;
  description: string;
  meta: string;
  active?: boolean;
};

export const projects: Project[] = [
  {
    name: "Ora",
    href: "https://ora.ai",
    description:
      "Making the world ready for AI agents. Backed by Sequoia, Index and Bessemer.",
    meta: "2026-now",
    active: true,
  },
  {
    name: "GPT Researcher",
    href: "https://github.com/assafelovic/gpt-researcher",
    description:
      "An open-source agent that researches the web and local documents and writes reports with citations.",
    meta: "★ 30k+",
    active: true,
  },
  {
    name: "Tavily",
    href: "https://tavily.com",
    description:
      "The search engine for AI agents. Over a million developers worldwide.",
    meta: "acq. by Nebius",
  },
  {
    name: "Tiv.ai",
    href: "https://www.crunchbase.com/organization/tiv-ai",
    description: "Consumer productivity assistant on WhatsApp.",
    meta: "5M+ users",
  },
  {
    name: "ServiceFriend",
    href: "https://patents.google.com/patent/US10303758B2",
    description: "Bots and humans answering customers together. US patent granted.",
    meta: "acq. by Meta",
  },
];

export type MediaItem = {
  title: string;
  href: string;
  source: string;
  year: string;
  thumbnail?: string;
};

export const videos: MediaItem[] = [
  {
    title: "Why Amazon Is Blocking Personal AI Assistants",
    href: "https://www.youtube.com/watch?v=yaoVj0Fy8u4",
    source: "MTS",
    year: "2026",
  },
  {
    title: "Can an Agent Use Your Website? How Ora Finds Out with Eve",
    href: "https://vercel.com/ship/sf/session/can-an-agent-use-your-website-how-ora-finds-out-with-eve",
    source: "Vercel Ship SF",
    year: "2026",
    thumbnail: "/images/media/vercel-ship-sf-2026.jpg",
  },
  {
    title:
      "How Monday.com Uses AI for SMBs: Assaf Elovic Takes on Agents, Workflows & Trust",
    href: "https://www.youtube.com/watch?v=ZT-qhfftx0o",
    source: "Aleph, Almost Human",
    year: "2025",
  },
  {
    title: "Learn How Monday.com Built Their AI Agent Workforce with LangGraph",
    href: "https://www.youtube.com/watch?v=P8ewpJrZVwo",
    source: "LangChain Interrupt",
    year: "2025",
  },
  {
    title: "Multi Agents | Assaf Elovic (GPT Researcher)",
    href: "https://www.youtube.com/watch?v=mLutiqfJxv0",
    source: "LangTalks",
    year: "2025",
  },
  {
    title: "Ctrl + AI + Delete: GenAI and the Disruption of Code Production",
    href: "https://www.youtube.com/watch?v=4dFGZqu0gGk",
    source: "Aideation",
    year: "2024",
  },
  {
    title: "From Single to Multi-Agents: GPT Researcher & Wix",
    href: "https://www.youtube.com/watch?v=J7wd-VtGVhM",
    source: "LangTalks",
    year: "2024",
  },
  {
    title: "Leveraging Generative AI to Build the Ultimate AI Chatbot",
    href: "https://www.youtube.com/watch?v=t7O-HU_Wa_k",
    source: "Wix Engineering",
    year: "2024",
  },
];

export const podcasts: MediaItem[] = [
  {
    title: "Assaf Elovic Takes on the SMB AI Revolution",
    href: "https://open.spotify.com/episode/72Paey7tdAt4Hlu0QUkGFr",
    source: "Almost Human",
    year: "2025",
  },
  {
    title: "How to create agents that people actually want to use",
    href: "https://open.spotify.com/episode/3oRVQvaQgpfWiL7sivZELP",
    source: "The Stack Overflow Podcast",
    year: "2025",
  },
  {
    title: "How to Price GenAI Products",
    href: "https://open.spotify.com/episode/1I9TDXuCYX37mWwxPW2QfT",
    source: "Mozzarella",
    year: "2025",
  },
  {
    title: "From Promise to Platform: Making AI Real in Enterprises",
    href: "https://open.spotify.com/episode/4JW3hjPNHEQTlEFB9f9O0Y",
    source: "Entrée Capital",
    year: "2025",
  },
  {
    title: "Multi agents | Assaf Elovic (GPT Researcher)",
    href: "https://open.spotify.com/episode/5Q7Zh6BWKUkRGiCM0FAmZK",
    source: "LangTalks",
    year: "2024",
  },
];

export const press: MediaItem[] = [
  {
    title:
      "Sequoia, Index, and Bessemer back Ora's $75M bet to make the web ready for AI agents",
    href: "https://techcrunch.com/2026/12/02/sequoia-index-and-bessemer-back-oras-75m-bet-to-make-the-web-ready-for-ai-agents/",
    source: "TechCrunch",
    year: "2026",
  },
  {
    title:
      "Just months old, Israeli AI startup Ora raises $75 million in two funding rounds",
    href: "https://www.calcalistech.com/ctechnews/article/rjwe796j7x",
    source: "Calcalist Tech",
    year: "2026",
  },
  {
    title: "Ora raises $75m to redesign Internet for AI agents",
    href: "https://en.globes.co.il/en/article-ora-raises-75m-to-redesign-internet-for-ai-agents-1001565987",
    source: "Globes",
    year: "2026",
  },
  {
    title: "Partnering with Ora: The Agentic Web",
    href: "https://sequoiacap.com/article/partnering-with-ora-the-agentic-web/",
    source: "Sequoia",
    year: "2026",
  },
  {
    title:
      "Building the Infrastructure for the Agentic Web: Our Investment in Ora",
    href: "https://www.indexventures.com/perspectives/building-the-infrastructure-for-the-agentic-web-our-investment-in-ora/",
    source: "Index Ventures",
    year: "2026",
  },
  {
    title: "Ora: building the Agent Experience layer of the internet",
    href: "https://www.bvp.com/news/ora-building-the-agent-experience-layer-of-the-internet",
    source: "Bessemer",
    year: "2026",
  },
  {
    title:
      "Companies Spent 30 Years Blocking Bots. Assaf Elovic Says AI Agents Now Outnumber Humans Online and Remember Who Locked the Door",
    href: "https://forbes.co.il/e/companies-spent-30-years-blocking-bots-assaf-elovic-says-ai-agents-now-outnumber-humans-online-and-remember-who-locked-the-door/",
    source: "Forbes Israel",
    year: "2026",
  },
  {
    title:
      "Nebius to acquire one-year-old Israeli AI startup Tavily in deal worth up to $400 million",
    href: "https://www.calcalistech.com/ctechnews/article/r168bhodbe",
    source: "Calcalist Tech",
    year: "2026",
  },
  {
    title: "How to create agents that people actually want to use",
    href: "https://stackoverflow.blog/2025/11/18/how-to-create-agents-that-people-actually-want-to-use/",
    source: "Stack Overflow",
    year: "2025",
  },
  {
    title: "Tavily raises $25M to connect AI agents to the web",
    href: "https://techcrunch.com/2025/08/06/tavily-raises-25m-to-connect-ai-agents-to-the-web/",
    source: "TechCrunch",
    year: "2025",
  },
  {
    title: "Assaf Elovic on GPT Researcher Redefining AI-Driven Research",
    href: "https://aipressroom.com/assaf-gpt-researcher-ai-interview/",
    source: "AI Press Room",
    year: "2024",
  },
  {
    title: "Our Com.unity",
    href: "https://blogs.timesofisrael.com/our-com-unity/",
    source: "The Times of Israel",
    year: "2015",
  },
];

export const investments = [
  { name: "LangChain", note: "" },
  { name: "Anthropic", note: "" },
  { name: "Engram Labs", note: "" },
  { name: "Delphi", note: "" },
  { name: "PiLabs", note: "acq. by Microsoft" },
  { name: "Runhouse", note: "acq. by Anthropic" },
];

export const investingIntro = `I’m a scout for Sequoia and invest in early-stage AI startups, including ${new Intl.ListFormat("en").format(investments.map(({ name }) => name))}.`;
