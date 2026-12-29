import { Search, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'

interface DebounceInputProps {
  value: string
  handleChange: (val: string) => void
  label: string
  delay?: number
}

export const DebounceInput: React.FC<DebounceInputProps> = ({
  value = '',
  handleChange,
  label,
  delay = 400,
}: DebounceInputProps) => {
  const [debouncedValue, setDebouncedValue] = useState<string>(value)

  // Follow changes made outside, such as a cleared filter
  useEffect(() => setDebouncedValue(value), [value])

  useEffect(() => {
    const timeout = setTimeout(() => {
      handleChange(debouncedValue)
    }, delay)

    return () => clearTimeout(timeout)
  }, [debouncedValue, delay, handleChange])

  return (
    <div className="relative">
      <Search aria-hidden size={20} className="absolute top-[15px] left-3.5 text-muted" />
      <input
        type="text"
        aria-label={label}
        placeholder={label}
        className="field px-11"
        value={debouncedValue}
        onChange={(e) => setDebouncedValue(e.target.value)}
      />
      {debouncedValue.length > 0 && (
        <button
          type="button"
          aria-label="Vymazať hľadanie"
          className="absolute top-[3px] right-0 flex size-11 items-center justify-center text-muted"
          onClick={() => setDebouncedValue('')}
        >
          <X aria-hidden size={18} />
        </button>
      )}
    </div>
  )
}
