import { useState, useEffect } from 'react'
import CategoryModal from './components/CategoryModal'
import TransactionModal from './components/TransactionModal'
import axios from 'axios'
import './App.css'

interface Transaction {
  id: string;
  description: string;
  amount: string;
  type: 'EXPENSE' | 'INCOME';
  date: string;
  category?: { name: string; color: string };
}

const api = axios.create({ baseURL: 'http://localhost:3001/api' });

function App() {
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false)
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false)
  const [transactions, setTransactions] = useState<Transaction[]>([])

  const fetchTransactions = async () => {
    try {
      const res = await api.get('/transactions');
      setTransactions(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchTransactions();
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-20 px-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-8">
          Smart Budget V2
        </h1>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setIsTransactionModalOpen(true)}
            className="rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-all hover:scale-105 active:scale-95"
          >
            + Transaction
          </button>
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className="rounded-full bg-white text-indigo-600 border border-indigo-200 px-6 py-3.5 text-sm font-semibold shadow-sm hover:bg-indigo-50 transition-all hover:scale-105 active:scale-95"
          >
            Gérer les catégories
          </button>
        </div>

        <CategoryModal
          isOpen={isCategoryModalOpen}
          onClose={() => setIsCategoryModalOpen(false)}
        />

        <TransactionModal
          isOpen={isTransactionModalOpen}
          onClose={() => setIsTransactionModalOpen(false)}
          onSuccess={fetchTransactions}
        />
      </div>

      {/* Transactions List */}
      <div className="w-full max-w-2xl">
        <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">Récent</h2>
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
          {transactions.length === 0 ? (
            <p className="text-center p-8 text-gray-500 italic">Aucune transaction.</p>
          ) : (
            <ul>
              {transactions.map((t) => (
                <li key={t.id} className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${t.category?.color || 'bg-gray-200'}`}>
                      {/* Icon placeholder or initals */}
                      <span className="text-white font-bold text-xs">
                        {t.category?.name?.slice(0, 2).toUpperCase() || '?'}
                      </span>
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">{t.description}</p>
                      <p className="text-xs text-gray-500">{new Date(t.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className={`font-bold ${t.type === 'INCOME' ? 'text-green-600' : 'text-gray-900'}`}>
                    {t.type === 'INCOME' ? '+' : '-'} {parseFloat(t.amount).toFixed(2)} €
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

    </div>
  )
}

export default App
