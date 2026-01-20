import { useState, useEffect } from 'react'
import { Leaf, Search, BookOpen, Sparkles } from 'lucide-react'
import HerbCard from './components/HerbCard'
import HerbDetail from './components/HerbDetail'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import AIChat from './components/AIChat'

interface Herb {
  id: number
  name: string
  latinName: string
  category: string
  nature: string
  flavor: string
  effects: string[]
  image: string
  season: string
}

function App() {
  const [herbs, setHerbs] = useState<Herb[]>([])
  const [filteredHerbs, setFilteredHerbs] = useState<Herb[]>([])
  const [selectedHerb, setSelectedHerb] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('全部')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAIChat, setShowAIChat] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHerbs()
  }, [])

  useEffect(() => {
    filterHerbs()
  }, [herbs, selectedCategory, searchQuery])

  const fetchHerbs = async () => {
    try {
      const response = await fetch('/api/herbs')
      const data = await response.json()
      setHerbs(data.herbs || [])
      setFilteredHerbs(data.herbs || [])
    } catch (error) {
      console.error('获取花卉数据失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterHerbs = () => {
    let filtered = herbs

    if (selectedCategory !== '全部') {
      filtered = filtered.filter(herb => herb.category === selectedCategory)
    }

    if (searchQuery) {
      filtered = filtered.filter(herb =>
        herb.name.includes(searchQuery) ||
        herb.latinName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        herb.effects.some(effect => effect.includes(searchQuery))
      )
    }

    setFilteredHerbs(filtered)
  }

  return (
    <div className="min-h-screen bg-herb-cream">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-herb-green/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Leaf className="w-8 h-8 text-herb-green" />
              <div>
                <h1 className="text-2xl font-bold text-herb-brown">草木有灵</h1>
                <p className="text-sm text-herb-green">中医花卉的智慧图谱</p>
              </div>
            </div>
            <button
              onClick={() => setShowAIChat(!showAIChat)}
              className="flex items-center space-x-2 px-4 py-2 bg-herb-green text-white rounded-lg hover:bg-herb-green/90 transition-colors"
            >
              <Sparkles className="w-5 h-5" />
              <span>AI问答</span>
            </button>
          </div>
        </div>
      </header>

      {/* 主要内容区 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 搜索和筛选 */}
        <div className="mb-8 space-y-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <CategoryFilter
            selected={selectedCategory}
            onChange={setSelectedCategory}
          />
        </div>

        {/* 花卉网格 */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-herb-green">加载中...</div>
          </div>
        ) : filteredHerbs.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 text-herb-green/30 mx-auto mb-4" />
            <p className="text-herb-brown/60">未找到相关花卉</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHerbs.map(herb => (
              <HerbCard
                key={herb.id}
                herb={herb}
                onClick={() => setSelectedHerb(herb.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* 花卉详情弹窗 */}
      {selectedHerb && (
        <HerbDetail
          herbId={selectedHerb}
          onClose={() => setSelectedHerb(null)}
        />
      )}

      {/* AI问答弹窗 */}
      {showAIChat && (
        <AIChat onClose={() => setShowAIChat(false)} />
      )}

      {/* 页脚 */}
      <footer className="mt-20 py-8 border-t border-herb-green/20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-herb-brown/60 text-sm mb-4">
            本项目由<a href="https://www.aliyun.com/product/esa" target="_blank" rel="noopener noreferrer" className="text-herb-green hover:underline">阿里云ESA</a>提供加速、计算和保护
          </p>
          <img
            src="https://img.alicdn.com/imgextra/i3/O1CN01H1UU3i1Cti9lYtFrs_!!6000000000139-2-tps-7534-844.png"
            alt="阿里云ESA"
            className="h-8 mx-auto opacity-60"
          />
        </div>
      </footer>
    </div>
  )
}

export default App
