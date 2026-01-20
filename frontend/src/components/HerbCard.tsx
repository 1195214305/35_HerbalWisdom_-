import { Leaf } from 'lucide-react'

interface HerbCardProps {
  herb: {
    id: number
    name: string
    latinName: string
    category: string
    nature: string
    effects: string[]
    image: string
    season: string
  }
  onClick: () => void
}

export default function HerbCard({ herb, onClick }: HerbCardProps) {
  const getNatureColor = (nature: string) => {
    if (nature.includes('寒')) return 'text-blue-600'
    if (nature.includes('热') || nature.includes('温')) return 'text-herb-red'
    return 'text-herb-green'
  }

  return (
    <div
      onClick={onClick}
      className="herb-card rounded-lg overflow-hidden cursor-pointer group"
    >
      {/* 图片区域 */}
      <div className="relative h-48 bg-herb-lightgreen overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <Leaf className="w-20 h-20 text-herb-green/20" />
        </div>
        <div className="absolute top-2 right-2 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs text-herb-brown">
          {herb.season}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-herb-brown mb-1">{herb.name}</h3>
            <p className="text-sm text-herb-brown/60 italic">{herb.latinName}</p>
          </div>
          <span className={`text-sm font-medium ${getNatureColor(herb.nature)}`}>
            {herb.nature}
          </span>
        </div>

        <div className="mb-3">
          <span className="inline-block px-3 py-1 bg-herb-lightgreen text-herb-green text-xs rounded-full">
            {herb.category}
          </span>
        </div>

        <div className="space-y-1">
          {herb.effects.slice(0, 3).map((effect, index) => (
            <div key={index} className="flex items-center text-sm text-herb-brown/80">
              <span className="w-1.5 h-1.5 bg-herb-green rounded-full mr-2"></span>
              {effect}
            </div>
          ))}
        </div>

        <div className="mt-4 text-herb-green text-sm font-medium group-hover:translate-x-1 transition-transform">
          查看详情 →
        </div>
      </div>
    </div>
  )
}
