/**
 * Local images of each project in `src/assets/projects/` (.jpg, .png or .webp):
 * `<slug>-pitch` is the poster of its video and `<slug>-screen` a screenshot. Stored in the repo so the page makes no request to
 * YouTube before the reader presses play.
 */

import type { ImageMetadata } from "astro";

const images = import.meta.glob<ImageMetadata>("../../assets/projects/*.{jpg,png,webp}", {
  eager: true,
  import: "default",
});

function imageNamed(name: string): ImageMetadata | undefined {
  for (const [path, image] of Object.entries(images)) {
    const file = path.slice(path.lastIndexOf("/") + 1);
    if (file.slice(0, file.lastIndexOf(".")) === name) return image;
  }
  return undefined;
}

export function posterFor(slug: string): ImageMetadata | undefined {
  return imageNamed(`${slug}-pitch`);
}

export function screenFor(slug: string): ImageMetadata | undefined {
  return imageNamed(`${slug}-screen`);
}
