const images = import.meta.glob("/src/images/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
});

export const imageMap = Object.fromEntries(
  Object.entries(images).map(([path, image]) => [path.split("/").pop(), image]),
);

export function getProductImage(imagePath: string) {
  const filename = imagePath.split("/").pop();
  if (!filename) return undefined

  return imageMap[filename] as string | undefined;
}
