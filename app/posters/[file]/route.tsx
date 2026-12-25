import { POSTERS, PosterArt } from "@/components/home/PosterArt";

/** /posters/<scene>.svg: a trip card's drawing as its own small file, fetched only when the card comes near. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTERS().map((scene) => ({ file: `${scene}.svg` }));
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const scene = POSTERS().find((s) => `${s}.svg` === file);
  if (!scene) return new Response("Not found", { status: 404 });
  const { renderToStaticMarkup } = await import("react-dom/server");
  return new Response(renderToStaticMarkup(<PosterArt scene={scene} />), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=3600, stale-while-revalidate=604800" },
  });
}
