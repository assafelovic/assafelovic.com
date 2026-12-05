import { notFoundMarkdown, renderMarkdown } from "@/lib/markdown";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> }
) {
  const { path = [] } = await params;
  const pathname = `/${path.join("/")}`;
  const body = renderMarkdown(pathname);
  return new Response(body ?? notFoundMarkdown(pathname), {
    status: body ? 200 : 404,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
    },
  });
}
