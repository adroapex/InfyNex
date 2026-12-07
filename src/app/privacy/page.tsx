"use client";

import Privacy from "./privacy.mdx";

const Page = () => {
  return (
    <section className="mx-auto w-[min(90%,700px)] py-28 lg:w-[min(90%,880px)] lg:pt-44 lg:pb-32">
      <article className="prose prose-lg dark:prose-invert max-w-none">
        <Privacy />
      </article>
    </section>
  );
};

export default Page;
