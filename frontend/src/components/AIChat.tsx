import { useState, useRef, useEffect } from 'react'
import { X, Send, Sparkles, Loader2 } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface AIChatProps {
  onClose: () => void
}

export default function AIChat({ onClose }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '您好！我是草木有灵的AI助手，可以为您解答中医花卉相关的问题。请问有什么可以帮助您的？'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiKey, setApiKey] = useState('')
  const [showSettings, setShowSettings] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const savedKey = localStorage.getItem('qianwen_api_key')
    if (savedKey) {
      setApiKey(savedKey)
    } else {
      setShowSettings(true)
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading) return

    if (!apiKey) {
      alert('请先在设置中配置千问API Key')
      setShowSettings(true)
      return
    }

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          apiKey
        })
      })

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.reply
      }])
    } catch (error) {
      console.error('AI回复失败:', error)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '抱歉，我暂时无法回答您的问题。请稍后再试。'
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleSaveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('qianwen_api_key', apiKey.trim())
      setShowSettings(false)
      alert('API Key已保存')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col">
        {/* 头部 */}
        <div className="flex items-center justify-between p-4 border-b border-herb-green/20">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-herb-green" />
            <h3 className="text-lg font-bold text-herb-brown">AI问答助手</h3>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="px-3 py-1 text-sm text-herb-green hover:bg-herb-lightgreen rounded-lg transition-colors"
            >
              设置
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-herb-brown" />
            </button>
          </div>
        </div>

        {/* 设置面板 */}
        {showSettings && (
          <div className="p-4 bg-herb-lightgreen/30 border-b border-herb-green/20">
            <label className="block text-sm font-medium text-herb-brown mb-2">
              千问API Key
            </label>
            <div className="flex space-x-2">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="请输入您的千问API Key"
                className="flex-1 px-3 py-2 border border-herb-green/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-herb-green/30"
              />
              <button
                onClick={handleSaveApiKey}
                className="px-4 py-2 bg-herb-green text-white rounded-lg hover:bg-herb-green/90 transition-colors"
              >
                保存
              </button>
            </div>
            <p className="text-xs text-herb-brown/60 mt-2">
              API Key将保存在浏览器本地，不会上传到服务器
            </p>
          </div>
        )}

        {/* 消息列表 */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-lg ${
                  message.role === 'user'
                    ? 'bg-herb-green text-white'
                    : 'bg-herb-lightgreen/50 text-herb-brown'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-herb-lightgreen/50 px-4 py-3 rounded-lg">
                <Loader2 className="w-5 h-5 text-herb-green animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* 输入框 */}
        <div className="p-4 border-t border-herb-green/20">
          <div className="flex space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="请输入您的问题..."
              className="flex-1 px-4 py-2 border border-herb-green/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-herb-green/30"
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="px-4 py-2 bg-herb-green text-white rounded-lg hover:bg-herb-green/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
