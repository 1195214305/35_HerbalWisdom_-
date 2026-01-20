import { Search } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-herb-green/60" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="搜索花卉名称、功效..."
        className="w-full pl-12 pr-4 py-3 bg-white border border-herb-green/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-herb-green/30 focus:border-herb-green transition-all"
      />
    </div>
  )
}
