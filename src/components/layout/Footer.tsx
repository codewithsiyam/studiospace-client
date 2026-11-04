import Link from "next/link";
import { Logo } from "@/components/common/Logo";
import { InstagramIcon, XLogo, YouTubeIcon } from "@/components/common/Icons";
import { CATEGORIES, NAV_LINKS } from "@/lib/constants";
import { NewsletterForm } from "./NewsletterForm";

const SOCIAL = [
  { href: "https://x.com", label: "StudioSpace on X", Icon: XLogo },
  { href: "https://www.instagram.com", label: "StudioSpace on Instagram", Icon: InstagramIcon },
  { href: "https://www.youtube.com", label: "StudioSpace on YouTube", Icon: YouTubeIcon },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            StudioSpace connects creators with studio owners. Our mission is to make professional creative space easy to find, fairly priced and simple to book.
          </p>
          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold">Studio news in your inbox</p>
            <NewsletterForm id="footer-newsletter" />
          </div>
        </div>
        <nav aria-label="Quick links" className="md:col-span-3 md:col-start-7">
          <h3 className="mb-4 font-sans text-sm font-semibold">Quick links</h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {NAV_LINKS.map((l) => <li key={l.href}><Link className="hover:text-foreground" href={l.href}>{l.label}</Link></li>)}
            <li><Link className="hover:text-foreground" href="/add-studio">Host your space</Link></li>
          </ul>
        </nav>
        <nav aria-label="Popular categories" className="md:col-span-3">
          <h3 className="mb-4 font-sans text-sm font-semibold">Popular categories</h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {CATEGORIES.map((c) => <li key={c.slug}><Link className="hover:text-foreground" href={`/studios?category=${c.slug}`}>{c.label}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="border-t">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} StudioSpace. Built for the Programming Hero Batch 14 assignment. Booking requests are free to send and no payments are collected on this site.
          </p>
          <ul className="flex items-center gap-4">
            {SOCIAL.map(({ href, label, Icon }) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-foreground transition-opacity hover:opacity-70"><Icon /></a></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
