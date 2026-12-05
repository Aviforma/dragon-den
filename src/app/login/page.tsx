import type { Metadata } from "next";

export const metadata: Metadata = { title: "Log in" };

// Placeholder. Email magic-link login and the claim flow are the next build step.
export default function LoginPage() {
  return (
    <div className="page tight">
      <h1 className="page-title">Log in</h1>
      <p>Owner login is coming soon. You&rsquo;ll enter your email and we&rsquo;ll send you a sign-in link.</p>
    </div>
  );
}
