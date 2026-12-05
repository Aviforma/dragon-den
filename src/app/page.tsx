import { Gallery } from "@/components/Gallery";
import { listDragons } from "@/lib/dragons";
import { parseStatus } from "@/lib/filter";

type Props = { searchParams: Promise<{ q?: string; status?: string }> };

export default async function GalleryPage({ searchParams }: Props) {
  const [dragons, params] = await Promise.all([listDragons(), searchParams]);
  return (
    <div className="page tight">
      <h1 className="page-title">Meet the dragons</h1>
      <Gallery
        dragons={dragons}
        initialQuery={typeof params.q === "string" ? params.q : ""}
        initialStatus={parseStatus(params.status)}
      />
    </div>
  );
}
