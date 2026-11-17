import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/lib/nav";
import { siteConfig } from "@/data/site";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${siteConfig.geo.lat},${siteConfig.geo.lng}`;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-secondary-foreground">
      <div className="container grid gap-10 py-14 md:grid-cols-4">
        <div>
          <Link href="/" className="inline-block" aria-label={`${siteConfig.name} home`}>
            <Image src="/images/footerurlogo.png" alt={siteConfig.name} width={135} height={134} unoptimized className="h-28 w-auto" />
          </Link>
          <p className="mt-3 max-w-xs text-sm text-secondary-foreground/70">
            {siteConfig.description}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-secondary-foreground/80">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-accent">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-accent">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                {siteConfig.addressDisplay}
              </a>
            </li>
          </ul>
        </div>

        <FooterColumn title="Urbania Hire by City" items={footerNav.cities} />
        <FooterColumn title="Services" items={footerNav.services} />
        <FooterColumn title="Company" items={footerNav.company} />
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center gap-2 py-6 text-center text-xs text-secondary-foreground/60">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>
            Design &amp; developed by{" "}
            <a
              href="https://www.instagram.com/teja__jakhar"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="font-medium text-secondary-foreground/80 hover:text-accent"
            >
              Teja
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} prefetch={false} className="text-secondary-foreground/80 hover:text-accent">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
