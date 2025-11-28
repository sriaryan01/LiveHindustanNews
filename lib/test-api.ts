// Test script to verify NewsAPI connection
// Run with: npx tsx lib/test-api.ts (or node --loader tsx lib/test-api.ts)

const API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY || ''
const BASE_URL = 'https://newsapi.org/v2'

async function testAPI() {
  console.log('Testing NewsAPI connection...')
  console.log('API Key present:', API_KEY ? 'Yes (length: ' + API_KEY.length + ')' : 'No')
  
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    console.error('❌ API key is not set!')
    return
  }

  try {
    const url = `${BASE_URL}/top-headlines?country=in&pageSize=5&apiKey=${API_KEY}`
    console.log('Fetching from:', url.replace(API_KEY, '***'))
    
    const response = await fetch(url, {
      cache: 'no-store',
    })

    const data = await response.json()
    
    console.log('Response status:', response.status)
    console.log('Response data:', JSON.stringify(data, null, 2))
    
    if (data.status === 'error') {
      console.error('❌ API Error:', data.message)
      console.error('Code:', data.code)
    } else if (data.articles && data.articles.length > 0) {
      console.log('✅ Success! Found', data.articles.length, 'articles')
    } else {
      console.warn('⚠️ No articles returned')
    }
  } catch (error) {
    console.error('❌ Fetch error:', error)
  }
}

testAPI()

