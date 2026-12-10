import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** Web app manifest: name, colours and icon used when the site is saved to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BnB Group",
    short_name: "BnB Group",
    description: "Stationery and office supplies wholesale and retail across Saudi Arabia.",
    start_url: "/",
    display: "browser",
    background_color: "#f3f0e9",
    theme_color: "#12154d",
    icons: [{ src: "/brand-assets/logo-80.png", sizes: "80x80", type: "image/png" }],
  };
}
