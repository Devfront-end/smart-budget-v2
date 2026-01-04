import { useState } from 'react'
import CategoryModal from './components/CategoryModal'
import './App.css'

function App() {
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-8">
          Smart Budget V2
        </h1>

        <button
          onClick={() => setIsCategoryModalOpen(true)}
          className="rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all hover:scale-105 active:scale-95"
        >
          Gérer les catégories
        </button>

        <CategoryModal
          isOpen={isCategoryModalOpen}
          onClose={() => setIsCategoryModalOpen(false)}
        />
      </div>
    </div>
  )
}

export default App
