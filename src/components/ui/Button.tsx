import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

const variantStyles: Record<string, string> = {
  primary:
    'bg-sky-500 hover:bg-sky-600 text-white shadow-md hover:shadow-lg',
  secondary:
    'bg-purple-500 hover:bg-purple-600 text-white shadow-md hover:shadow-lg',
  success:
    'bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg',
  ghost:
    'bg-transparent hover:bg-sky-50 text-sky-600 border-2 border-sky-300',
  danger:
    'bg-red-500 hover:bg-red-600 text-white shadow-md hover:shadow-lg',
}

const sizeStyles: Record<string, string> = {
  sm: 'px-4 py-2 text-base rounded-xl',
  md: 'px-6 py-3 text-lg rounded-2xl',
  lg: 'px-8 py-4 text-xl rounded-2xl font-bold',
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
