import { Background } from "@/components/background";
import { FAQ } from "@/components/blocks/faq";
import { Features } from "@/components/blocks/features";
import { Hero } from "@/components/blocks/hero";
import { Logos } from "@/components/blocks/logos";
import { ResourceAllocation } from "@/components/blocks/resource-allocation";
import { Testimonials } from "@/components/blocks/testimonials";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata("/");

const homeUrl = new URL("/", site.url).href;
const organizationId = `${homeUrl}#organization`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      alternateName: site.shortName,
      url: homeUrl,
      description: site.description,
      logo: new URL(site.logo, site.url).href,
      email: site.email,
    },
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name: site.shortName,
      alternateName: site.name,
      url: homeUrl,
      publisher: { "@id": organizationId },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Background className="via-muted to-muted/80">
        <Hero />
        <Logos />
        <Features />
        <ResourceAllocation />
      </Background>
      <Testimonials />
      <Background variant="bottom">
        <FAQ />
      </Background>
    </>
  );
}
