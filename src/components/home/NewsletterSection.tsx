import { NewsletterForm } from "@/components/layout/NewsletterForm";

export function NewsletterSection() {
  return (
    <section className="section-y pt-0" aria-labelledby="news-heading">
      <div className="container-page flex flex-col items-start justify-between gap-6 rounded-3xl bg-muted p-8 sm:p-12 lg:flex-row lg:items-center">
        <div className="max-w-lg">
          <h2 id="news-heading">New studios, once a month</h2>
          <p className="mt-3 text-muted-foreground">One short email with newly listed spaces and tips for hosts and creators. Leave any time.</p>
        </div>
        <NewsletterForm id="home-newsletter" />
      </div>
    </section>
  );
}
