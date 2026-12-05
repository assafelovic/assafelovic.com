import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const AGENT_FETCHERS = /ChatGPT-User|Claude-User|Perplexity-User/i;

function toMarkdown(pathname: string, request: NextRequest) {
  const page = pathname === "/" ? "" : pathname;
  return NextResponse.rewrite(new URL(`/markdown${page}`, request.url));
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.endsWith(".md")) {
    return toMarkdown(pathname === "/index.md" ? "/" : pathname.slice(0, -3), request);
  }

  // Files (llms.txt, sitemap.xml, images) and internal routes keep their own format.
  if (pathname.includes(".") || /^\/(_next|markdown|opengraph-image|icon)/.test(pathname)) {
    return;
  }

  const accept = request.headers.get("accept") ?? "";
  const userAgent = request.headers.get("user-agent") ?? "";
  if (
    accept.includes("text/markdown") ||
    (AGENT_FETCHERS.test(userAgent) && !accept.includes("text/html"))
  ) {
    return toMarkdown(pathname, request);
  }
}

export const config = {
  matcher: [
    "/(.*\\.md)",
    {
      source: "/:path*",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
    {
      source: "/:path*",
      has: [
        {
          type: "header",
          key: "user-agent",
          value: ".*(ChatGPT-User|Claude-User|Perplexity-User).*",
        },
      ],
    },
  ],
};
