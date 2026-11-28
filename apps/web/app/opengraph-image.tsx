import { renderSocialCardImage } from "@/components/seo/SocialCard";

export const runtime = "edge";
export const alt = "Bitgard — Commercial Business OS (Vigil Fleet & POS)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderSocialCardImage();
}
