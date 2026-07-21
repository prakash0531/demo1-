import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Campus OS AI - Smart Campus Management',
  description: 'Enterprise-grade campus resource and facility management platform with AI assistance',
}

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
