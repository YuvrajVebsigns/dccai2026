function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function getImageUrl(value: unknown): string | undefined {
  if (typeof value === 'string') {
    return value.trim() || undefined;
  }

  if (!isRecord(value)) return undefined;

  const imageFields = [
    value.large,
    value.original,
    value.medium,
    value.small,
    value.thumbnail,
    value.urlVariants,
    value.url,
    value.src,
    value.image,
    value.media,
    value.file,
  ];

  for (const imageField of imageFields) {
    const imageUrl = getImageUrl(imageField);
    if (imageUrl) return imageUrl;
  }

  return undefined;
}
