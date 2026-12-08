import Link from "next/link";

import { Background } from "@/components/background";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/sourcing");

export default function SourcingPage() {
  return (
    <Background>
      <section className="container max-w-5xl py-28 lg:pt-44 lg:pb-32">
        <h1 className="text-3xl tracking-tight text-balance md:text-5xl">
          Electrical and Lighting Sourcing
        </h1>
        <p className="text-muted-foreground mt-4 max-w-2xl text-lg">
          InfyNex helps businesses source electrical components and lighting
          products through its global supplier network.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <section id="electrical-components" className="bg-background scroll-mt-10 rounded-2xl border p-6">
            <h2 className="text-xl font-semibold">Electrical components</h2>
            <p className="text-muted-foreground mt-3">
              We support supplier development and procurement for industrial
              electrical components. Include part numbers, technical
              specifications, or drawings with your inquiry when available.
            </p>
          </section>
          <section id="lighting" className="bg-background scroll-mt-10 rounded-2xl border p-6">
            <h2 className="text-xl font-semibold">Decorative lighting</h2>
            <p className="text-muted-foreground mt-3">
              We source chandeliers, decorative lighting, and fixtures for
              industrial and commercial needs. Share your preferred style,
              dimensions, and quantity to help us understand the requirement.
            </p>
          </section>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild>
            <Link href="/contact">Discuss Your Sourcing Needs</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/services">Explore Services</Link>
          </Button>
        </div>
      </section>
    </Background>
  );
}
