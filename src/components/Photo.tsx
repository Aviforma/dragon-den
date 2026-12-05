/* eslint-disable @next/next/no-img-element */
type Shape = "portrait" | "wide" | "square";

/** A photo, or a labelled placeholder tile when there's no image yet. */
export function Photo({ src, alt, shape, label }: { src: string | null; alt: string; shape: Shape; label: string }) {
  return (
    <div className={`photo ${shape}`}>
      {src ? <img src={src} alt={alt} /> : <span>{label}</span>}
    </div>
  );
}
