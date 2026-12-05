import Link from "next/link";
import { Photo } from "./Photo";
import { paletteStyle } from "./paletteStyle";
import type { Dragon } from "@/lib/types";

export function DragonCard({ dragon }: { dragon: Dragon }) {
  return (
    <li className="card" style={paletteStyle(dragon.palette)}>
      <Photo src={dragon.portraitUrl} alt="" shape="square" label="Photo" />
      <Link className="name" href={`/${dragon.slug}`}>
        {dragon.name}
      </Link>
      <span className="personality">{dragon.personality}</span>
      <span className="status">
        {dragon.status === "adopted" ? (
          "Adopted"
        ) : dragon.etsyUrl ? (
          <>
            Available:{" "}
            <a href={dragon.etsyUrl} target="_blank" rel="noopener noreferrer">
              view {dragon.name} on Etsy
            </a>
          </>
        ) : (
          "Available"
        )}
      </span>
    </li>
  );
}
