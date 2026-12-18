import { OG_SIZE, renderOgImage } from "@/lib/ogImage";

export const alt = "Waris Azeez, Full-Stack Developer and QA Specialist";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}
