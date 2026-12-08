import { DashedLine } from "@/components/dashed-line";

const focusAreas = [
  {
    title: "Electrical projects",
    description: "Industrial installations and MSEB-related work",
  },
  {
    title: "Global sourcing",
    description: "Electrical components and decorative lighting imports",
  },
  {
    title: "Manufacturing development",
    description: "Planning for electrical insulator production in India",
  },
];

export function AboutHero() {
  return (
    <section className="">
      <div className="container flex max-w-5xl flex-col justify-between gap-8 md:gap-20 lg:flex-row lg:items-center lg:gap-24 xl:gap-24">
        <div className="flex-[1.5]">
          <h1 className="text-3xl tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            About InfyNex
          </h1>

          <p className="text-muted-foreground mt-5 text-2xl md:text-3xl lg:text-4xl">
            Building a bridge between electrical solutions, global sourcing, and future manufacturing.
          </p>

          <p className="text-muted-foreground mt-8 hidden max-w-lg space-y-6 text-lg text-balance md:block lg:mt-12">
            InfyNex Electrical Industries is an India-based company focused on electrical and industrial solutions, with a growing emphasis on global sourcing and manufacturing. Built on practical field experience, the company is now expanding into structured business operations including supplier development and product sourcing.
          </p>
        </div>

        <div
          className={`relative flex flex-1 flex-col justify-center gap-3 pt-10 lg:pt-0 lg:pl-10`}
        >
          <DashedLine
            orientation="vertical"
            className="absolute top-0 left-0 max-lg:hidden"
          />
          <DashedLine
            orientation="horizontal"
            className="absolute top-0 lg:hidden"
          />
          {focusAreas.map((area) => (
            <div key={area.title} className="flex flex-col gap-1">
              <div className="font-display text-xl font-semibold md:text-2xl">
                {area.title}
              </div>
              <div className="text-muted-foreground">{area.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
