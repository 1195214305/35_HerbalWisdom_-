/**
 * ESA Pages 边缘函数统一入口
 * 根据请求路径分发到对应的处理函数
 */

import { herbsData, getHerbById, getHerbsByCategory, searchHerbs, getAllCategories } from './data/herbs.js'

async function fetch(request) {
  const url = new URL(request.url)
  const path = url.pathname

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  }

  // 处理 CORS 预检请求
  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    // 获取所有花卉
    if (path === '/api/herbs') {
      return new Response(JSON.stringify({ herbs: herbsData }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 获取单个花卉详情
    if (path.startsWith('/api/herbs/')) {
      const id = parseInt(path.split('/').pop())
      const herb = getHerbById(id)

      if (!herb) {
        return new Response(JSON.stringify({ error: '花卉不存在' }), {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }

      return new Response(JSON.stringify({ herb }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 获取所有分类
    if (path === '/api/categories') {
      const categories = getAllCategories()
      return new Response(JSON.stringify({ categories }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 搜索花卉
    if (path === '/api/search') {
      const keyword = url.searchParams.get('q') || ''
      const results = searchHerbs(keyword)

      return new Response(JSON.stringify({ results }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // AI聊天接口
    if (path === '/api/chat' && request.method === 'POST') {
      const body = await request.json()
      const { messages, apiKey } = body

      if (!apiKey) {
        return new Response(JSON.stringify({ error: '缺少API Key' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }

      // 调用千问API
      const qianwenResponse = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'qwen-turbo',
          input: {
            messages: [
              {
                role: 'system',
                content: '你是一个中医花卉知识专家，精通中药材的功效、用法和文化内涵。请用简洁、专业的语言回答用户关于中医花卉的问题。'
              },
              ...messages
            ]
          },
          parameters: {
            result_format: 'message'
          }
        })
      })

      const qianwenData = await qianwenResponse.json()

      if (qianwenData.output && qianwenData.output.choices && qianwenData.output.choices[0]) {
        const reply = qianwenData.output.choices[0].message.content
        return new Response(JSON.stringify({ reply }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      } else {
        return new Response(JSON.stringify({ error: 'AI回复失败' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }
    }

    // 404 - 让 ESA 处理静态资源
    return new Response(null, { status: 404 })

  } catch (error) {
    console.error('边缘函数错误:', error)
    return new Response(JSON.stringify({ error: '服务器错误' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
}

export default { fetch }
