import type { Metadata } from "next";
import { DragonCard } from "@/components/DragonCard";
import { listDragons } from "@/lib/dragons";

export const metadata: Metadata = { title: "Shop" };
export const revalidate = 60;

export default async function ShopPage() {
  const available = (await listDragons()).filter((d) => d.status === "available");
  return (
    <div className="page tight">
      <h1 className="page-title">Dragons looking for a home</h1>
      <p>Every dragon is one of a kind. Adoption, payment and shipping happen on Etsy.</p>
      {available.length > 0 ? (
        <ul className="card-grid" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {available.map((d) => (
            <DragonCard key={d.slug} dragon={d} />
          ))}
        </ul>
      ) : (
        <p className="empty">Every dragon has a home right now. New ones are hatching soon.</p>
      )}
    </div>
  );
}
