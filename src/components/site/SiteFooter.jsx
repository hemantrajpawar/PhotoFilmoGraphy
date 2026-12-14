import FilmLink from "@/components/site/FilmLink";
import { configuredChannels, siteConfig } from "@/lib/siteConfig";
import { outsourceService, studioServices } from "@/lib/servicesData";

export default function SiteFooter() {
  const channels = configuredChannels();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1600px] px-5 py-14 md:px-8 md:py-16 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="font-heading text-3xl leading-none">Feelora</p>
            <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
              Films and Photography
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-foreground/70">
              {siteConfig.studio.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow">Explore</p>
            <ul className="mt-4 space-y-2 text-sm text-foreground/75">
              <li><FilmLink to="/" className="link-underline">Home</FilmLink></li>
              <li><FilmLink to="/about" className="link-underline">About Us</FilmLink></li>
              <li><FilmLink to="/gallery" className="link-underline">Our Gallery</FilmLink></li>
              <li><FilmLink to="/testimonials" className="link-underline">Testimonials</FilmLink></li>
              <li><FilmLink to="/contact" className="link-underline">Contact Us</FilmLink></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow">Services</p>
            <ul className="mt-4 space-y-2 text-sm text-foreground/75">
              {studioServices.map((service) => (
                <li key={service.id}>
                  <FilmLink to="/services" hash={service.id} className="link-underline">
                    {service.label}
                  </FilmLink>
                </li>
              ))}
              <li>
                <FilmLink to="/services" hash={outsourceService.id} className="link-underline">
                  Outsource
                </FilmLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow">Studio</p>
            <ul className="mt-4 space-y-2 text-sm text-foreground/75">
              {channels.map((channel) => (
                <li key={channel.key}>
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="link-underline"
                  >
                    {channel.label}
                  </a>
                </li>
              ))}
              <li>
                <FilmLink to="/contact" className="link-underline">
                  Enquire
                </FilmLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-[11px] text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 Feelora Films and Photography</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em]">
            {siteConfig.studio.travel}
          </p>
        </div>
      </div>
    </footer>
  );
}