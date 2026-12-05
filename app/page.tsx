import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { posts, postUrl, investments, site } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <p className="mb-5 font-mono text-[15px] text-muted">$ whoami</p>
      <h1 className="mb-6 text-[30px] font-semibold leading-snug tracking-tight sm:text-[32px]">
        I like building things that think.
      </h1>
      <div className="space-y-4 text-[19px] leading-relaxed text-foreground/85">
        <p>
          I built my first agent in 2015 at ServiceFriend, which Meta
          acquired. Then I founded Tiv.ai, a WhatsApp assistant that grew to
          over 5 million users. Later I built Wix&apos;s first AI agent and
          led AI at monday.com.
        </p>
        <p>
          In 2023 I created GPT Researcher, the first open source deep
          research agent, then co-founded Tavily, the search engine for AI
          agents, which Nebius acquired.
        </p>
        <p>
          Most of my work comes down to one idea: making machines useful to
          people. Now I&apos;m building Ora, which is the reverse: making the
          world usable by machines. We came out of stealth in December 2026
          with $75M from Sequoia, Index and Bessemer.
        </p>
      </div>
      <Link
        href="/about"
        className="mt-6 inline-block font-mono text-[15px] text-muted transition-colors hover:text-foreground"
      >
        the full story →
      </Link>

      <SectionHeading>investing</SectionHeading>
      <p className="text-[18px] leading-relaxed text-foreground/85">
        I&apos;m also a scout for Sequoia, angel investing in early stage AI
        startups. Some investments:{" "}
        {investments.map((inv, i) => (
          <span key={inv.name}>
            {inv.name}
            {inv.note && (
              <span className="font-mono text-[14px] text-muted">
                {" "}
                ({inv.note})
              </span>
            )}
            {i < investments.length - 1 ? ", " : "."}
          </span>
        ))}{" "}
        If you&apos;re working on something exciting,{" "}
        <a
          href={`mailto:${site.email}`}
          className="font-medium text-foreground underline decoration-muted/60 underline-offset-3 transition-colors hover:decoration-foreground"
        >
          reach out
        </a>
        .
      </p>

      <SectionHeading>writing</SectionHeading>
      <ul>
        {posts.filter((post) => post.featured).map((post) => (
          <li key={postUrl(post)} className="border-b border-line">
            <a
              href={postUrl(post)}
              {...("href" in post && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              className="group flex items-baseline gap-4 py-2.5"
            >
              <span className="w-[4ch] shrink-0 font-mono text-[15px] text-muted">
                {post.year}
              </span>
              <span className="text-[18px] font-[450] decoration-muted/60 underline-offset-3 group-hover:underline">
                {post.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <Link
        href="/writing"
        className="mt-4 inline-block font-mono text-[15px] text-muted transition-colors hover:text-foreground"
      >
        all writing →
      </Link>
    </>
  );
}
