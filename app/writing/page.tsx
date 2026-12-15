import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { posts, postUrl } from "@/lib/data";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Essays on building AI agents and AI products people actually use.",
  alternates: {
    canonical: "/writing",
    types: { "text/markdown": "/writing.md" },
  },
};

export default function Writing() {
  const years = [...new Set(posts.map((p) => p.year))];

  return (
    <>
      <h1>Writing</h1>
      <p className="text-pretty text-[19px] leading-relaxed text-foreground/85">
        I write about building AI products and agents. I&apos;ve been doing it
        since the chatbot days, so some of these have aged better than others.
        Every word here is mine, not AI&apos;s.
      </p>

      {years.map((year) => (
        <section key={year}>
          <SectionHeading className="mb-2 mt-10">{year}</SectionHeading>
          <ul>
            {posts
              .filter((p) => p.year === year)
              .map((post) => (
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
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                      })}
                    </span>
                    <span className="text-[18px] font-[450] decoration-muted/60 underline-offset-3 group-hover:underline">
                      {post.title}
                    </span>
                  </a>
                </li>
              ))}
          </ul>
        </section>
      ))}

    </>
  );
}
