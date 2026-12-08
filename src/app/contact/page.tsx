import React from "react";

import { Background } from "@/components/background";
import Contact from "@/components/blocks/contact";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/contact");

const Page = () => {
  return (
    <Background>
      <Contact />
    </Background>
  );
};

export default Page;
