import type { Metadata } from "next";

export const site = {
  name: "InfyNex Electrical Industries",
  shortName: "InfyNex",
  title: "InfyNex Electrical Industries Website 2026",
  description:
    "InfyNex provides industrial electrical solutions, MSEB project execution, and global sourcing for electrical components and lighting.",
  url: "https://infynex.org",
  logo: "/favicon/android-chrome-512x512.png",
  email: "contact@infynex.org",
};

export const publicPages = {
  "/": { title: site.title, description: site.description },
  "/about": {
    title: "About Us",
    description:
      "Learn about InfyNex Electrical Industries, our leadership, and our work in industrial electrical projects, global sourcing, and manufacturing development.",
  },
  "/services": {
    title: "Industrial Electrical Services",
    description:
      "Explore InfyNex services for MSEB-related electrical projects, electrical component procurement, and decorative lighting import.",
  },
  "/sourcing": {
    title: "Electrical and Lighting Sourcing",
    description:
      "InfyNex helps businesses source electrical components, decorative lighting, chandeliers, and fixtures through a global supplier network.",
  },
  "/faq": {
    title: "Frequently Asked Questions",
    description:
      "Find answers about InfyNex electrical services, global sourcing, lighting imports, and how to request a project quote.",
  },
  "/contact": {
    title: "Contact and Request a Quote",
    description:
      "Contact InfyNex Electrical Industries in Shirwal, Satara, to discuss an electrical project, source lighting or components, or request a quote.",
  },
};

export function pageMetadata(path: keyof typeof publicPages): Metadata {
  const { title, description } = publicPages[path];
  const socialTitle = path === "/" ? title : `${title} | ${site.shortName}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.shortName,
      title: socialTitle,
      description,
      images: [{ url: site.logo, width: 512, height: 512, alt: `${site.name} logo` }],
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description,
      images: [site.logo],
    },
  };
}
