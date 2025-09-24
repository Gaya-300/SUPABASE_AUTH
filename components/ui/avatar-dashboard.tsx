"use client"

import type React from "react"

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

interface AvatarImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {}

interface AvatarFallbackProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function Avatar({ children, className = '', ...props }: AvatarProps) {
  return (
    <div
      className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function AvatarImage({ className = '', ...props }: AvatarImageProps) {
  return <img className={`aspect-square h-full w-full object-cover ${className}`} {...props} />
}

export function AvatarFallback({ children, className = '', ...props }: AvatarFallbackProps) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-medium ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}


