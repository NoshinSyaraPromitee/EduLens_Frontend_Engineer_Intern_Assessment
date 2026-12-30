import type { ReactNode } from 'react'

type Props = {
  name: string
  checked: boolean
  onSelect: () => void
  children: ReactNode
}

export default function OptionRadio({ name, checked, onSelect, children }: Props) {
  return (
    <label className="cursor-pointer rounded-lg border border-line bg-white px-3 py-2.5 text-sm font-semibold transition-colors hover:not-has-checked:border-hover hover:not-has-checked:bg-hover hover:not-has-checked:text-white has-checked:border-route has-checked:bg-route-soft has-checked:text-route has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-route">
      <input type="radio" name={name} className="sr-only" checked={checked} onChange={onSelect} />
      {children}
    </label>
  )
}
