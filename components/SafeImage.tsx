"use client"

import type { CSSProperties } from "react"

interface SafeImageProps {
  src: string
  alt: string
  className?: string
  style?: CSSProperties
  width?: number | string
  height?: number | string
}

export function SafeImage({ src, alt, className, style, width, height }: SafeImageProps) {
  return (
    <img
      src={src || "/placeholder.svg"}
      alt={alt}
      className={className}
      style={style}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onError={(e) => {
        ;(e.currentTarget as HTMLImageElement).style.display = "none"
      }}
    />
  )
}
