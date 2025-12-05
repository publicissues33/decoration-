import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-8">
          WETOP 對毛孩家庭的價值
        </h1>
        
        <p className="text-xl text-gray-600 mb-8">
          從日常陪伴到終極守護
        </p>

        <div className="bg-blue-50 p-8 rounded-2xl mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            我們給不了他一生的時間，但能給他一生中最好的空氣。
          </h2>
          
          <Button 
            onClick={() => setCount(count + 1)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full"
          >
            點擊測試 ({count})
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-500">
            <h3 className="text-xl font-bold text-gray-900 mb-3">室內空氣潔淨守護</h3>
            <p className="text-gray-600">24小時主動淨化，守護毛孩呼吸健康</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-purple-500">
            <h3 className="text-xl font-bold text-gray-900 mb-3">異味分解不掩蓋</h3>
            <p className="text-gray-600">真正分解異味源，不使用香精掩蓋</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-500">
            <h3 className="text-xl font-bold text-gray-900 mb-3">科學對抗銷話術</h3>
            <p className="text-gray-600">第三方檢驗認證，科學數據說話</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-orange-500">
            <h3 className="text-xl font-bold text-gray-900 mb-3">跨物種防疫保護</h3>
            <p className="text-gray-600">人寵共同防護，阻斷交叉感染</p>
          </div>
        </div>

        <div className="mt-12 p-8 bg-gradient-to-r from-purple-600 to-orange-500 text-white rounded-2xl">
          <h2 className="text-3xl font-bold mb-4">WETOP，陪伴的圓滿</h2>
          <p className="text-lg mb-6">
            WETOP 環境淨化器賣的不是空氣淨化，而是一份承諾。
          </p>
          <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 rounded-full">
            立即選購 WETOP
          </Button>
        </div>
      </div>
    </div>
  )
}

export default App
