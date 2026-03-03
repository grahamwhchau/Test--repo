import Link from 'next/link'

interface PageHeaderProps {
  title: string
  subtitle?: string
  backHref?: string
  backLabel?: string
}

export function PageHeader({
  title,
  subtitle,
  backHref,
  backLabel = 'Back',
}: PageHeaderProps) {
  return (
    <header className="mb-8">
      {backHref && (
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-sky-600 font-semibold text-base hover:underline mb-4"
        >
          <span aria-hidden="true">←</span> {backLabel}
        </Link>
      )}
      <h1 className="text-3xl font-bold text-slate-800">{title}</h1>
      {subtitle && (
        <p className="text-slate-500 text-lg mt-1">{subtitle}</p>
      )}
    </header>
  )
}
