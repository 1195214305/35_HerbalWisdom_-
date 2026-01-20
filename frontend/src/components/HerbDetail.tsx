import { useState, useEffect } from 'react'
import { X, Leaf, MapPin, Calendar, AlertCircle, BookOpen } from 'lucide-react'

interface HerbDetailProps {
  herbId: number
  onClose: () => void
}

interface HerbData {
  id: number
  name: string
  latinName: string
  category: string
  nature: string
  flavor: string
  meridians: string[]
  effects: string[]
  indications: string
  dosage: string
  cautions: string
  season: string
  origin: string
  story: string
  recipes: Array<{
    name: string
    ingredients: string[]
    method: string
  }>
  relatedHerbs: number[]
}

export default function HerbDetail({ herbId, onClose }: HerbDetailProps) {
  const [herb, setHerb] = useState<HerbData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHerbDetail()
  }, [herbId])

  const fetchHerbDetail = async () => {
    try {
      const response = await fetch(`/api/herbs/${herbId}`)
      const data = await response.json()
      setHerb(data.herb)
    } catch (error) {
      console.error('获取花卉详情失败:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="text-white">加载中...</div>
      </div>
    )
  }

  if (!herb) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm">
      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* 关闭按钮 */}
          <button
            onClick={onClose}
            className="sticky top-4 right-4 float-right z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-6 h-6 text-herb-brown" />
          </button>

          {/* 头部 */}
          <div className="p-8 pb-6 border-b border-herb-green/20">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-20 h-20 bg-herb-lightgreen rounded-full flex items-center justify-center">
                <Leaf className="w-10 h-10 text-herb-green" />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-herb-brown mb-2">{herb.name}</h2>
                <p className="text-herb-brown/60 italic mb-3">{herb.latinName}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-herb-lightgreen text-herb-green text-sm rounded-full">
                    {herb.category}
                  </span>
                  <span className="px-3 py-1 bg-herb-cream text-herb-brown text-sm rounded-full">
                    性{herb.nature}
                  </span>
                  <span className="px-3 py-1 bg-herb-cream text-herb-brown text-sm rounded-full">
                    味{herb.flavor}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 内容区 */}
          <div className="p-8 space-y-6">
            {/* 归经 */}
            <div className="ink-brush p-4 rounded-lg">
              <h3 className="text-lg font-bold text-herb-brown mb-2">归经</h3>
              <div className="flex flex-wrap gap-2">
                {herb.meridians.map((meridian, index) => (
                  <span key={index} className="px-3 py-1 bg-white text-herb-green text-sm rounded-full border border-herb-green/30">
                    {meridian}经
                  </span>
                ))}
              </div>
            </div>

            {/* 功效 */}
            <div>
              <h3 className="text-lg font-bold text-herb-brown mb-3 flex items-center">
                <Leaf className="w-5 h-5 mr-2 text-herb-green" />
                功效
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {herb.effects.map((effect, index) => (
                  <div key={index} className="flex items-center text-herb-brown">
                    <span className="w-2 h-2 bg-herb-green rounded-full mr-2"></span>
                    {effect}
                  </div>
                ))}
              </div>
            </div>

            {/* 主治 */}
            <div>
              <h3 className="text-lg font-bold text-herb-brown mb-2">主治</h3>
              <p className="text-herb-brown/80 leading-relaxed">{herb.indications}</p>
            </div>

            {/* 用法用量 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="ink-brush p-4 rounded-lg">
                <div className="flex items-center text-herb-green mb-2">
                  <BookOpen className="w-4 h-4 mr-2" />
                  <span className="font-medium">用量</span>
                </div>
                <p className="text-herb-brown">{herb.dosage}</p>
              </div>
              <div className="ink-brush p-4 rounded-lg">
                <div className="flex items-center text-herb-green mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="font-medium">采收季节</span>
                </div>
                <p className="text-herb-brown">{herb.season}</p>
              </div>
              <div className="ink-brush p-4 rounded-lg">
                <div className="flex items-center text-herb-green mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="font-medium">产地</span>
                </div>
                <p className="text-herb-brown">{herb.origin}</p>
              </div>
            </div>

            {/* 注意事项 */}
            <div className="bg-herb-yellow/10 border border-herb-yellow/30 rounded-lg p-4">
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-herb-yellow mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-herb-brown mb-1">注意事项</h3>
                  <p className="text-herb-brown/80">{herb.cautions}</p>
                </div>
              </div>
            </div>

            {/* 文化故事 */}
            <div className="bg-herb-lightgreen/30 rounded-lg p-6">
              <h3 className="text-lg font-bold text-herb-brown mb-3">文化故事</h3>
              <p className="text-herb-brown/80 leading-relaxed">{herb.story}</p>
            </div>

            {/* 食疗方 */}
            {herb.recipes && herb.recipes.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-herb-brown mb-4">食疗方</h3>
                <div className="space-y-4">
                  {herb.recipes.map((recipe, index) => (
                    <div key={index} className="border border-herb-green/20 rounded-lg p-4">
                      <h4 className="font-bold text-herb-brown mb-2">{recipe.name}</h4>
                      <div className="mb-2">
                        <span className="text-sm text-herb-green font-medium">材料：</span>
                        <span className="text-sm text-herb-brown/80">{recipe.ingredients.join('、')}</span>
                      </div>
                      <div>
                        <span className="text-sm text-herb-green font-medium">做法：</span>
                        <span className="text-sm text-herb-brown/80">{recipe.method}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
