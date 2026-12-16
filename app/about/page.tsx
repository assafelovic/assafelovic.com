import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { SectionHeading } from "@/components/section-heading";
import { SocialIcons } from "@/components/social-icons";
import { aboutStory, site, thinkingAbout } from "@/lib/data";

const description =
  "How trying to get AutoGPT to do research led me to build GPT Researcher, co-found Tavily, and eventually start Ora.";

export const metadata: Metadata = {
  title: "About",
  description,
  openGraph: {
    title: `About · ${site.name}`,
    description,
    url: "/about",
    siteName: site.name,
    type: "website",
  },
  alternates: { canonical: "/about", types: { "text/markdown": "/about.md" } },
};

export default function About() {
  return (
    <>
      <h1>How I got here</h1>
      <div className="space-y-5 text-pretty text-[19px] leading-relaxed text-foreground/90">
        <ReactMarkdown
          components={{
            a: ({ href, children }) => (
              <a className="inline-link" href={href}>
                {children}
              </a>
            ),
          }}
        >
          {aboutStory}
        </ReactMarkdown>
      </div>

      <SectionHeading>thinking about</SectionHeading>
      <p className="mb-4 text-[18px] leading-relaxed text-foreground/85">
        {thinkingAbout.lead}
      </p>
      <ul className="space-y-3 text-[18px] leading-relaxed text-foreground/85">
        {thinkingAbout.questions.map((question) => (
          <li key={question} className="flex gap-4">
            <span className="shrink-0 font-mono text-[15px] text-muted">?</span>
            {question}
          </li>
        ))}
      </ul>

      <SectionHeading>Get in touch</SectionHeading>
      <p className="text-pretty text-[18px] leading-relaxed text-foreground/85">
        I’m also a scout for Sequoia and invest in early-stage AI startups.
        If you’re building agents, I’d love to hear from you. Send me an{" "}
        <a href={`mailto:${site.email}`} className="inline-link">
          email
        </a>{" "}
        or a DM on{" "}
        <a
          href="https://x.com/assaf_elovic"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-link"
        >
          X
        </a>
        .
      </p>
      <SocialIcons />
    </>
  );
}
