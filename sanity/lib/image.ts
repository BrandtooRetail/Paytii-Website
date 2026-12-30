import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

// Asset refs look like "image-<id>-<width>x<height>-<ext>".
export function imageDimensions(source: { asset?: { _ref?: string } } | null | undefined, targetWidth: number) {
  const match = source?.asset?._ref?.match(/-(\d+)x(\d+)-[a-z0-9]+$/i)
  if (!match) return {}
  const width = Number(match[1])
  const height = Number(match[2])
  if (!width || !height) return {}
  return { width: targetWidth, height: Math.round((targetWidth * height) / width) }
}
