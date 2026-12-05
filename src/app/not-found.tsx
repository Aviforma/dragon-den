import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page tight">
      <h1 className="page-title">No dragon here</h1>
      <p>We couldn&rsquo;t find that dragon. It may be napping somewhere else.</p>
      <p><Link className="btn" href="/">See all the dragons</Link></p>
    </div>
  );
}
