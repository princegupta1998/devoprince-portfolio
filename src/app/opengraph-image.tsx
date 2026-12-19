import { renderOg, ogSize } from "@/lib/og";

export const alt = "Prince Gupta — Freelance Web Developer in India";
export const size = ogSize;
export const contentType = "image/png";

export default function OgImage() {
  return renderOg({ eyebrow: "Freelance Web Developer · India", title: "Super-fast websites, stores & web apps that grow your business.", chips: ["WordPress", "Shopify", "Next.js", "SEO"] });
}
