import { createFileRoute, notFound } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { CTABand, FaqSection, FareCalculator, PageHero, ReviewsSlider } from "@/components/site/blocks";
import { Reveal, SectionHeading } from "@/components/site/motion";
import { faqSchema, getSeoPage, localBusinessSchema } from "@/lib/site";

export const Route = createFileRoute("/taxi/$slug")({
  loader: ({ params }) => {
    const page = getSeoPage(params.slug);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Unavailable" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.page;
    return {
      meta: [
        { title: p.title },
        { name: "description", content: p.description },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.description },
        { property: "og:url", content: `/taxi/${params.slug}` },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: `/taxi/${params.slug}` }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(faqSchema(p.faqs)) },
        {
          type: "application/ld+json",
          children: JSON.stringify({ ...localBusinessSchema, name: `${localBusinessSchema.name} — ${p.h1}` }),
        },
      ],
    };
  },
  component: SeoLanding,
});

function SeoLanding() {
  const { page } = Route.useLoaderData();

  return (
    <>
      <PageHero eyebrow="KRR CABS Chennai" title={page.h1} subtitle={page.description} />

      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading align="left" eyebrow="Overview" title={`${page.h1} with KRR CABS`} />
            <p className="mt-6 leading-relaxed text-muted-foreground">{page.intro}</p>
            <ul className="mt-8 space-y-4">
              {page.highlights.map((h: string, i: number) => (
                <Reveal key={h} delay={i * 0.05}>
                  <li className="flex gap-3 rounded-2xl border border-border bg-card p-5 text-sm font-medium">
                    <CheckCircle2 className="size-5 shrink-0 text-gold" />
                    {h}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <FareCalculator />
          </div>
        </div>
      </section>

      <ReviewsSlider />
      <FaqSection faqs={page.faqs} />
      <CTABand title={`Book your ${page.h1.toLowerCase()} now`} />
    </>
  );
}
