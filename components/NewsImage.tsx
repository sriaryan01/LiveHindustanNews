'use client'

import Image from 'next/image'
import { useState } from 'react'

interface NewsImageProps {
  src: string | null
  alt: string
  fill?: boolean
  className?: string
  priority?: boolean
  sizes?: string
  width?: number
  height?: number
}

export default function NewsImage({
  src,
  alt,
  fill = false,
  className = '',
  priority = false,
  sizes,
  width,
  height,
}: NewsImageProps) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return (
      <div
        className={`bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center ${className}`}
        style={fill ? { width: '100%', height: '100%' } : { width, height }}
      >
        <span className="text-gray-500 text-sm">No Image</span>
      </div>
    )
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        priority={priority}
        onError={() => setHasError(true)}
        sizes={sizes}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      onError={() => setHasError(true)}
      sizes={sizes}
    />
  )
}

