import {
  aboutIntro,
  intro,
  investments,
  podcasts,
  postUrl,
  posts,
  press,
  projects,
  site,
  socials,
  thinkingAbout,
  timeline,
  videos,
} from "@/lib/data";
import type { MediaItem, Post } from "@/lib/data";
import { getPost } from "@/lib/posts";

function absolute(path: string): string {
  return path.startsWith("http") ? path : `${site.url}${path}`;
}

function postLink(post: Post): string {
  const url = "href" in post ? post.href : `${postUrl(post)}.md`;
  return `- [${post.title}](${absolute(url)}) (${post.date})`;
}

function mediaList(items: MediaItem[]): string {
  return items
    .map((item) => `- [${item.title}](${item.href}) (${item.source}, ${item.year})`)
    .join("\n");
}

function investmentsLine(): string {
  return investments
    .map((inv) => (inv.note ? `${inv.name} (${inv.note})` : inv.name))
    .join(", ");
}

const pagesSection = `## Pages

- [Home](${site.url}/index.md): intro, investing, and selected writing
- [About](${site.url}/about.md): the full story, timeline, investing, and contact
- [Writing](${site.url}/writing.md): every essay, newest first
- [Media](${site.url}/media.md): talks, podcasts, and press`;

const contactSection = `## Contact

- Email: ${site.email}
${socials.map((s) => `- ${s.label}: ${s.href}`).join("\n")}`;

function home(): string {
  return `# ${site.name}

> ${site.description}

${intro.join("\n\n")}

## Investing

Scout for Sequoia, angel investing in early stage AI startups. Some investments: ${investmentsLine()}. Founders can reach out at ${site.email}.

## Selected writing

${posts.filter((p) => p.featured).map(postLink).join("\n")}

${pagesSection}

${contactSection}
`;
}

function about(): string {
  const story = timeline
    .map((entry) => {
      const links = entry.links?.map((l) => `[${l.label}](${l.href})`).join(", ");
      return `### ${entry.title} (${entry.period})\n\n${entry.body}${links ? `\n\nLinks: ${links}` : ""}`;
    })
    .join("\n\n");

  return `# About ${site.name}

${aboutIntro.join("\n\n")}

## Thinking about

${thinkingAbout.lead}

${thinkingAbout.questions.map((q) => `- ${q}`).join("\n")}

## The story so far

${story}

## Investing

Scout for Sequoia, investing in early stage AI startups. Some investments: ${investmentsLine()}.

${contactSection}
`;
}

function writing(): string {
  const years = [...new Set(posts.map((p) => p.year))];
  const sections = years
    .map(
      (year) =>
        `## ${year}\n\n${posts.filter((p) => p.year === year).map(postLink).join("\n")}`
    )
    .join("\n\n");

  return `# Writing

Essays by ${site.name} on building AI products and agents.

${sections}
`;
}

function media(): string {
  return `# Media

Talks, podcasts, and press about ${site.name} and the things he has built.

## Videos

${mediaList(videos)}

## Podcasts

${mediaList(podcasts)}

## Press

${mediaList(press)}
`;
}

function article(slug: string): string | null {
  const post = getPost(slug);
  if (!post) return null;
  const body = post.content.replace(/\]\(\//g, `](${site.url}/`);
  return `# ${post.title}

${post.description ? `> ${post.description}\n\n` : ""}By ${site.name}, published ${post.date}. Canonical: ${site.url}/writing/${slug}

${body.trim()}
`;
}

export function renderMarkdown(pathname: string): string | null {
  switch (pathname) {
    case "/":
      return home();
    case "/about":
      return about();
    case "/writing":
      return writing();
    case "/media":
      return media();
  }
  const match = pathname.match(/^\/writing\/([^/]+)$/);
  return match ? article(match[1]) : null;
}

export function notFoundMarkdown(pathname: string): string {
  return `# Not found

There is no page at \`${pathname}\` on ${site.url}.

${pagesSection}

Full index: ${site.url}/llms.txt
`;
}

export function llmsTxt(): string {
  const background = timeline
    .map((entry) => {
      const period = entry.period === "then" ? "" : ` (${entry.period})`;
      return `- ${entry.title}${period}: ${entry.body}`;
    })
    .join("\n");
  const links = projects.map((p) => `- [${p.name}](${p.href}): ${p.description}`).join("\n");

  return `# ${site.name}

> ${site.description}

This is ${site.name}'s personal site. Every page is also available as markdown: append \`.md\` to the URL (the homepage is \`/index.md\`) or send \`Accept: text/markdown\`.

## When to use this site

- Questions about ${site.name}: who he is, what he has built, what he is working on now, and how to reach him.
- First-party background on Ora, GPT Researcher, Tavily, Tiv.ai, and ServiceFriend, and his role in each.
- His essays on AI agents and AI products, and his talks, podcasts, and press coverage.
- Not for product documentation, pricing, or support. Use each project's own site: Ora at https://ora.ai, GPT Researcher at https://gptr.dev, Tavily at https://tavily.com.

${pagesSection}

## Background

${background}

## Projects

${links}

## Writing

${posts.map(postLink).join("\n")}

## Recent press

${mediaList(press.slice(0, 8))}

## Investing

Scout for Sequoia. Investments include ${investmentsLine()}.

${contactSection}
`;
}
