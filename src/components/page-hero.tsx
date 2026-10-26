import Button from "@/components/button";
import { site } from "@/data/site";

type PageHeroProps = {
  title: string;
  subtitle?: string | null;
  actions?: boolean;
};

// Set the page's <title> with `export const metadata` in the page itself.
export default function PageHero({ title, subtitle = site.org, actions = true }: PageHeroProps) {
  return (
    <section className="bg-hero-grid pt-[calc(clamp(2.5rem,7vw,4.5rem)+4.5rem)] pb-[clamp(2.5rem,7vw,4.5rem)] text-center text-white">
      <div className="wrap-6xl">
        <h1 className="mb-[0.25em] font-head text-[clamp(2.25rem,6vw,4rem)] leading-[1.1] font-bold tracking-[-0.01em] text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto max-w-[36rem] font-head text-[clamp(1.05rem,2.5vw,1.35rem)] leading-[1.3] font-medium tracking-[0.04em] text-white/90">
            {subtitle}
          </p>
        )}
        {actions && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/donate" variant="light" size="sm">
              Donate
            </Button>
            <Button href="/contact" size="sm" className="focus-visible:outline-white">
              Contact
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
