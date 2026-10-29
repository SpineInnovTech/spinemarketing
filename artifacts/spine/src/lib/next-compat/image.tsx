import { forwardRef, type CSSProperties, type ImgHTMLAttributes } from "react"

type StaticImport = { src: string; width?: number; height?: number }

export type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string | StaticImport
  fill?: boolean
  priority?: boolean
  quality?: number | string
  placeholder?: string
  blurDataURL?: string
  unoptimized?: boolean
  loader?: unknown
  overrideSrc?: string
}

/** Drop-in replacement for next/image (original site used images.unoptimized). */
const Image = forwardRef<HTMLImageElement, ImageProps>(function Image(
  { src, fill, priority, quality: _q, placeholder: _p, blurDataURL: _b, unoptimized: _u, loader: _l, overrideSrc: _o, style, loading, ...rest },
  ref,
) {
  const resolved = typeof src === "string" ? src : src.src
  const fillStyle: CSSProperties | undefined = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
    : undefined
  return (
    <img
      ref={ref}
      src={resolved}
      loading={loading ?? (priority ? "eager" : "lazy")}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={{ ...fillStyle, ...style }}
      {...rest}
    />
  )
})

export default Image
