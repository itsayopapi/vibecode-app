'use client'
import { usePathname } from 'next/navigation'
import { UserButton, SignedIn, SignedOut } from '@clerk/nextjs'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

const NAV_LINKS = [
  { href: '/dashboard', label: 'Dashboard', authRequired: true },
  { href: '/editor', label: 'Editor', authRequired: true },
  { href: '/pricing', label: 'Pricing', authRequired: false },
  { href: '/community', label: 'Community', authRequired: false },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-14 border-b border-white/[0.07] bg-bg/80 backdrop-blur-xl">
      {/* Logo */}
      <Link href="/" className="font-syne font-extrabold text-[1.2rem] tracking-tight">
        vibe<span className="text-lime">code</span>
      </Link>

      {/* Links */}
      <div className="hidden md:flex items-center gap-1">
        <SignedIn>
          {NAV_LINKS.filter(l => l.authRequired).map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'font-mono text-sm px-3 py-1.5 rounded-lg transition-colors',
                pathname === link.href
                  ? 'text-white bg-white/6'
                  : 'text-muted hover:text-white hover:bg-white/4'
              )}
            >
              {link.label}
            </Link>
          ))}
        </SignedIn>
        {NAV_LINKS.filter(l => !l.authRequired).map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'font-mono text-sm px-3 py-1.5 rounded-lg transition-colors',
              pathname === link.href
                ? 'text-white bg-white/6'
                : 'text-muted hover:text-white hover:bg-white/4'
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Auth */}
      <div className="flex items-center gap-3">
        <SignedOut>
          <Link href="/auth/login">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link href="/auth/signup">
            <Button size="sm">Start free →</Button>
          </Link>
        </SignedOut>
        <SignedIn>
          <UserButton
            appearance={{
              elements: {
                avatarBox: 'w-8 h-8 ring-1 ring-lime/20',
              }
            }}
          />
        </SignedIn>
      </div>
    </nav>
  )
}
