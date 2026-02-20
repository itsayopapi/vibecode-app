'use client'
import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  children,
  ...props
}, ref) => {
  const base = 'inline-flex items-center justify-center font-syne font-bold rounded-full transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-lime text-bg hover:scale-105 hover:shadow-[0_0_30px_rgba(198,241,53,0.3)]',
    ghost: 'bg-transparent text-white border border-white/10 hover:bg-white/5 hover:border-white/20',
    outline: 'bg-transparent text-lime border border-lime/30 hover:bg-lime/10',
    danger: 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20',
  }

  const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-6 py-2.5',
    lg: 'text-base px-8 py-3',
  }

  return (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
          Loading...
        </span>
      ) : children}
    </button>
  )
})

Button.displayName = 'Button'
export default Button
