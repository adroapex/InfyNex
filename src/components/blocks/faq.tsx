import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const categories = [
  {
    title: "Electrical services",
    questions: [
      {
        question: "What electrical services does InfyNex offer?",
        answer:
          "InfyNex works on industrial electrical installations and MSEB-related projects. We also help businesses procure electrical components and source lighting for industrial and commercial projects.",
      },
      {
        question: "Can InfyNex help with an MSEB-related project?",
        answer:
          "Yes. We have experience executing MSEB-related electrical projects. Share your site location and project requirements so we can discuss the scope.",
      },
    ],
  },
  {
    title: "Sourcing and lighting",
    questions: [
      {
        question: "Can InfyNex source electrical components from overseas?",
        answer:
          "Yes. We work with a global supplier network to source electrical components. Include specifications, quantities, and any preferred brands in your inquiry.",
      },
      {
        question: "What types of lighting can InfyNex source?",
        answer:
          "We source decorative lighting, chandeliers, and fixtures for industrial and commercial projects. Share your preferred style, dimensions, and quantity when you contact us.",
      },
    ],
  },
  {
    title: "Quotes and contact",
    questions: [
      {
        question: "How do I request a quote?",
        answer:
          "Use the contact form to describe your project or sourcing request. Include the location, required quantities or scope, and any target dates you have.",
      },
      {
        question: "Where is InfyNex based?",
        answer:
          "InfyNex Electrical Industries is based in Shirwal, Satara, Maharashtra, India.",
      },
    ],
  },
];

export const FAQ = ({
  headerTag = "h2",
  className,
  className2,
  containerClassName = "container max-w-5xl",
}: {
  headerTag?: "h1" | "h2";
  className?: string;
  className2?: string;
  containerClassName?: string;
}) => {
  return (
    <section className={cn("py-28 lg:py-32", className)}>
      <div className={containerClassName}>
        <div className={cn("mx-auto grid gap-16 lg:grid-cols-2", className2)}>
          <div className="space-y-4">
            {headerTag === "h1" ? (
              <h1 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
                Got Questions?
              </h1>
            ) : (
              <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
                Got Questions?
              </h2>
            )}
            <p className="text-muted-foreground max-w-md leading-snug lg:mx-auto">
              If you can't find what you're looking for,{" "}
              <Link href="/contact" className="underline underline-offset-4">
                get in touch
              </Link>
              .
            </p>
          </div>

          <div className="grid gap-6 text-start">
            {categories.map((category, categoryIndex) => (
              <div key={category.title} className="">
                <h3 className="text-muted-foreground border-b py-4">
                  {category.title}
                </h3>
                <Accordion
                  type="single"
                  collapsible
                  className="w-full [&_[role=region][data-state=closed]]:hidden"
                >
                  {category.questions.map((item, i) => (
                    <AccordionItem key={i} value={`${categoryIndex}-${i}`}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent forceMount className="text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
