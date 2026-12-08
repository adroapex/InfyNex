import Link from "next/link";

import { Background } from "@/components/background";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/services");

const services = [
  {
    id: "industrial-electrical",
    title: "Industrial electrical work",
    description:
      "InfyNex carries out industrial electrical installations and MSEB-related projects. Tell us about your site, electrical requirements, and project timeline so we can discuss the scope of work.",
  },
  {
    id: "electrical-procurement",
    title: "Electrical component procurement",
    description:
      "We help businesses find suppliers and procure electrical components through our global sourcing network. Share your specifications and quantities so we can understand what you need.",
    link: { href: "/sourcing#electrical-components", label: "Explore component sourcing" },
  },
  {
    id: "lighting-imports",
    title: "Decorative lighting imports",
    description:
      "We source decorative lighting, chandeliers, and fixtures for industrial and commercial projects. Tell us which fixtures you need and how they will be used.",
    link: { href: "/sourcing#lighting", label: "Explore lighting sourcing" },
  },
];

export default function ServicesPage() {
  return (
    <Background>
      <section className="container max-w-5xl py-28 lg:pt-44 lg:pb-32">
        <h1 className="text-3xl tracking-tight text-balance md:text-5xl">
          Industrial Electrical Services
        </h1>
        <p className="text-muted-foreground mt-4 max-w-2xl text-lg">
          InfyNex Electrical Industries supports industrial and commercial
          projects with electrical installations, component procurement, and
          lighting imports.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <section
              key={service.id}
              id={service.id}
              className="bg-background scroll-mt-10 rounded-2xl border p-6"
            >
              <h2 className="text-xl font-semibold">{service.title}</h2>
              <p className="text-muted-foreground mt-3">{service.description}</p>
              {service.link && (
                <Link
                  href={service.link.href}
                  className="mt-4 inline-block font-medium underline underline-offset-4"
                >
                  {service.link.label}
                </Link>
              )}
            </section>
          ))}
        </div>

        <Button asChild className="mt-8">
          <Link href="/contact">Get a Quote</Link>
        </Button>
      </section>
    </Background>
  );
}
