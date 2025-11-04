import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  width?: number
  height?: number
  withLink?: boolean
}

// Centralized site logo component. Points to an image in /public.
// Update /public/placeholder-logo.svg with your provided logo to change sitewide.
export function Logo({ className, width = 160, height = 72, withLink = true }: LogoProps) {
  const img = (
    <picture>
      <source srcSet="/2.png" type="image/png" />
      <img
        src="/2.png"
        alt="Waste Wise logo"
        style={{ height }}
        className={cn("object-contain w-auto", className)}
      />
    </picture>
  )

  if (withLink) {
    return (
      <Link href="/" className={cn("inline-flex items-center", className)}>
        {img}
      </Link>
    )
  }

  return img
}

export default Logo