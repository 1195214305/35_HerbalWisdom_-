import { useState, useEffect } from 'react'

interface CategoryFilterProps {
  selected: string
  onChange: (category: string) => void
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  const [categories, setCategories] = useState<string[]>(['全部'])

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories')
      const data = await response.json()
      setCategories(['全部', ...(data.categories || [])])
    } catch (error) {
      console.error('获取分类失败:', error)
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map(category => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            selected === category
              ? 'bg-herb-green text-white shadow-md'
              : 'bg-white text-herb-brown border border-herb-green/20 hover:border-herb-green/40'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
