import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container-page section-y flex flex-col items-center text-center">
      <svg viewBox="0 0 360 220" className="mb-8 w-full max-w-sm" role="img" aria-label="An empty studio with a single spotlight and an empty stool">
        <defs>
          <linearGradient id="nf-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9A75B" stopOpacity=".55" /><stop offset="1" stopColor="#E9A75B" stopOpacity="0" /></linearGradient>
        </defs>
        <rect x="10" y="176" width="340" height="6" rx="3" fill="var(--border)" />
        <polygon points="170,40 250,40 290,176 130,176" fill="url(#nf-beam)" />
        <g fill="none" stroke="var(--foreground)" strokeWidth="3" strokeLinecap="round">
          <path d="M210 8 V26" /><rect x="188" y="26" width="44" height="22" rx="6" fill="var(--surface)" /><path d="M196 48 L186 58 M224 48 L234 58" />
          <ellipse cx="210" cy="140" rx="30" ry="9" fill="var(--surface)" /><path d="M186 146 L176 176 M234 146 L244 176 M210 149 V176" />
          <path d="M60 176 L84 90 M108 176 L84 90 M84 90 L84 60" /><rect x="64" y="40" width="40" height="22" rx="5" fill="var(--surface)" /><circle cx="84" cy="51" r="6" />
        </g>
        <text x="210" y="112" textAnchor="middle" fontFamily="var(--font-display)" fontSize="34" fill="var(--foreground)">404</text>
      </svg>
      <h1>This space is not available</h1>
      <p className="mt-4 max-w-md text-muted-foreground">The page you are looking for does not exist or has been moved. Let us get you back to the studios.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild><Link href="/">Return to Home</Link></Button>
        <Button asChild variant="outline"><Link href="/studios">Explore studios</Link></Button>
      </div>
    </div>
  );
}
