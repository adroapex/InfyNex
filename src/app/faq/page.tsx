import React from "react";

import { Background } from "@/components/background";
import { FAQ } from "@/components/blocks/faq";
import { Testimonials } from "@/components/blocks/testimonials";
import { DashedLine } from "@/components/dashed-line";

const Page = () => {
  return (
    <Background>
      <div className="mx-auto w-[min(90%,700px)] lg:w-[min(90%,880px)]">
        <FAQ
          className="py-28 text-center lg:pt-44 lg:pb-32"
          className2="lg:grid-cols-1"
          containerClassName="w-full"
          headerTag="h1"
        />
        <DashedLine />
      </div>
      <Testimonials dashedLineClassName="hidden" />
    </Background>
  );
};

export default Page;
