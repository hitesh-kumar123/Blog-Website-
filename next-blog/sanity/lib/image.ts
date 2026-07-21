import { createImageUrlBuilder } from "@sanity/image-url";

const builder = createImageUrlBuilder({
  projectId: "yortnlki",
  dataset: "production",
});

export function urlFor(source: any) {
  return builder.image(source);
}