'use client'

interface WritingBoxProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  label?: string
  minRows?: number
  id?: string
}

export function WritingBox({
  value,
  onChange,
  placeholder = 'Write here…',
  label,
  minRows = 6,
  id,
}: WritingBoxProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-lg font-semibold text-slate-700 mb-2"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        className="writing-box w-full"
        style={{ minHeight: `${minRows * 2.5}rem` }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}
