import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bitgard Technologies — Dreams Forged in Code",
    short_name: "Bitgard",
    description:
      "Bitgard Technologies builds commercial desktop and cloud SaaS software: Vigil Tour Management & Fleet OS, Bitgard POS + Inventory, and Bitgard HRM.",
    start_url: "/",
    display: "standalone",
    background_color: "#040504",
    theme_color: "#E8732A",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
