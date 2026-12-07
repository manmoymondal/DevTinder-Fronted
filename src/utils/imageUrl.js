export const getSafeImageUrl = (value) => {
  if (typeof value !== "string" || !value.trim()) return undefined;

  const imageUrl = value.trim();

  try {
    const parsedUrl = new URL(imageUrl, "https://example.invalid");
    return ["http:", "https:"].includes(parsedUrl.protocol)
      ? imageUrl
      : undefined;
  } catch {
    return undefined;
  }
};
