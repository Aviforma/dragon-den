import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { paletteStyle } from "@/components/paletteStyle";
import { getDragon, listDragons } from "@/lib/dragons";
import { MAX_OWNER_PHOTOS } from "@/lib/types";

// Each dragon's URL is just its slug (e.g. /ember) so it fits on an NFC tag.
// Pages are rebuilt at most once a minute when data comes from Supabase.
export const revalidate = 60;

export async function generateStaticParams() {
  return (await listDragons()).map((d) => ({ slug: d.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dragon = await getDragon((await params).slug);
  if (!dragon) return {};
  return { title: dragon.name, description: `${dragon.name}: ${dragon.personality}.` };
}

export default async function DragonPage({ params }: Props) {
  const dragon = await getDragon((await params).slug);
  if (!dragon) notFound();
  const { name, palette, owner } = dragon;

  return (
    <article className="page dragon" style={paletteStyle(palette)}>
      <div className="two-col">
        <Photo src={dragon.portraitUrl} alt={`${name}, a crocheted dragon`} shape="portrait" label="Portrait photo" />
        <div className="facts">
          <h1>{name}</h1>
          <p className="fact">Favorite snack: {dragon.favoriteSnack}</p>
          <p className="fact">Personality: {dragon.personality}</p>
          <p className="description">{dragon.description}</p>
          <ul className="swatches" aria-label={`${name}'s colors`}>
            <li><span className="swatch" style={{ background: palette.primary }} />Primary</li>
            <li><span className="swatch" style={{ background: palette.secondary }} />Secondary</li>
            <li><span className="swatch" style={{ background: palette.detail }} />Detail</li>
          </ul>
          {dragon.status === "available" && dragon.etsyUrl && (
            <p>
              <a className="btn solid" href={dragon.etsyUrl} target="_blank" rel="noopener noreferrer">
                Adopt {name} on Etsy
              </a>
            </p>
          )}
        </div>
      </div>

      <div className="two-col center">
        <Photo src={dragon.secondPhotoUrl} alt={`Another photo of ${name}`} shape="wide" label="Second photo" />
        <section className="owner-section" aria-labelledby="human-heading">
          <h2 id="human-heading">Meet {name}&rsquo;s human</h2>
          {owner ? (
            <>
              <span className="owner-name">{owner.displayName}</span>
              <p>{owner.bio}</p>
            </>
          ) : dragon.status === "adopted" ? (
            <p>{name} has found a home. Their human hasn&rsquo;t shared a story yet.</p>
          ) : (
            <p>{name} is still waiting for a human. Could it be you?</p>
          )}
          {/* "Edit my bio" (owner only) arrives with login and the claim flow. */}
        </section>
      </div>

      {owner && owner.photos.length > 0 && (
        <section aria-labelledby="adventures-heading">
          <h2 id="adventures-heading">{name}&rsquo;s adventures</h2>
          <div className="photo-grid">
            {owner.photos.slice(0, MAX_OWNER_PHOTOS).map((photo) => (
              <figure key={photo.id}>
                <Photo src={photo.url} alt={photo.caption ?? `${name} with their human`} shape="square" label="Photo" />
                {photo.caption && <figcaption>{photo.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
