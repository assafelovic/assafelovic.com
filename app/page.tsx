import type { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { Portrait } from "@/components/portrait";
import { SectionHeading } from "@/components/section-heading";
import { headline, intro, investingIntro, posts, postUrl, site } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
};

export default function Home() {
  return (
    <>
      <Portrait size={88} />
      <h1>{headline}</h1>
      <div className="space-y-4 text-pretty text-[19px] leading-relaxed text-foreground/85">
        <ReactMarkdown
          components={{
            a: ({ href, children }) => (
              <a className="inline-link" href={href}>
                {children}
              </a>
            ),
          }}
        >
          {intro}
        </ReactMarkdown>
      </div>
      <Link
        href="/about"
        className="mt-6 inline-block font-mono text-[15px] text-muted transition-colors hover:text-foreground"
      >
        more about me →
      </Link>

      <SectionHeading>Selected writing</SectionHeading>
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

      <SectionHeading>Investing</SectionHeading>
      <p className="text-pretty text-[18px] leading-relaxed text-foreground/85">
        {investingIntro} If you’re building something,{" "}
        <a className="inline-link" href={`mailto:${site.email}`}>
          reach out
        </a>
        .
      </p>
    </>
  );
}
