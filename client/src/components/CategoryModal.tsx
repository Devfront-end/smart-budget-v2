import { useState, useEffect } from 'react'
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react'
import { motion, AnimatePresence } from 'framer-motion'
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline'
import axios from 'axios'

interface Category {
    id: string
    name: string
    color: string
}

// Configure Axios Base URL (assuming proxy or CORS setup, running on 3001)
const api = axios.create({
    baseURL: 'http://localhost:3001/api'
});

const COLORS = [
    'bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-yellow-500',
    'bg-lime-500', 'bg-green-500', 'bg-emerald-500', 'bg-teal-500',
    'bg-cyan-500', 'bg-sky-500', 'bg-blue-500', 'bg-indigo-500',
    'bg-violet-500', 'bg-purple-500', 'bg-fuchsia-500', 'bg-pink-500',
    'bg-rose-500'
]

export default function CategoryModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [categories, setCategories] = useState<Category[]>([])
    const [newCategoryName, setNewCategoryName] = useState('')
    const [selectedColor, setSelectedColor] = useState(COLORS[0])
    const [isLoading, setIsLoading] = useState(false)

    // Fetch categories when modal opens
    useEffect(() => {
        if (isOpen) {
            fetchCategories();
        }
    }, [isOpen])

    const fetchCategories = async () => {
        try {
            const res = await api.get('/categories');
            setCategories(res.data);
        } catch (err) {
            console.error("Error fetching categories:", err);
        }
    }

    const handleAddCategory = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newCategoryName.trim()) return

        setIsLoading(true);
        try {
            const res = await api.post('/categories', {
                name: newCategoryName,
                color: selectedColor,
                type: 'EXPENSE' // Default for now
            });

            // Add to local list
            setCategories([...categories, res.data]);
            setNewCategoryName('')
            setSelectedColor(COLORS[Math.floor(Math.random() * COLORS.length)])

        } catch (err) {
            console.error("Error creating category:", err);
            alert("Erreur lors de la création");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Transition show={isOpen} as={motion.div} >
            <Dialog as="div" className="relative z-10" onClose={onClose}>
                <TransitionChild
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
                </TransitionChild>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <TransitionChild
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <DialogPanel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                                <div className="flex justify-between items-center mb-6">
                                    <DialogTitle as="h3" className="text-lg font-bold leading-6 text-gray-900">
                                        Gérer les catégories
                                    </DialogTitle>
                                    <button
                                        onClick={onClose}
                                        className="rounded-full p-1 hover:bg-gray-100 transition-colors"
                                    >
                                        <XMarkIcon className="h-6 w-6 text-gray-500" />
                                    </button>
                                </div>

                                {/* Formulaire d'ajout */}
                                <form onSubmit={handleAddCategory} className="mb-6 space-y-4">
                                    <div>
                                        <label htmlFor="categoryName" className="block text-sm font-medium text-gray-700 mb-1">
                                            Nouvelle catégorie
                                        </label>
                                        <div className="flex gap-2">
                                            <input
                                                id="categoryName"
                                                type="text"
                                                className="flex-1 rounded-lg border-gray-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm"
                                                placeholder="Ex: Factures, Resto..."
                                                value={newCategoryName}
                                                onChange={(e) => setNewCategoryName(e.target.value)}
                                            />
                                            <button
                                                type="submit"
                                                disabled={!newCategoryName.trim() || isLoading}
                                                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-95 flex items-center justify-center"
                                            >
                                                {isLoading ? (
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                ) : (
                                                    <PlusIcon className="h-5 w-5" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Sélecteur de couleur */}
                                    <div>
                                        <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">Couleur</p>
                                        <div className="flex flex-wrap gap-2">
                                            {COLORS.map((color) => (
                                                <button
                                                    key={color}
                                                    type="button"
                                                    onClick={() => setSelectedColor(color)}
                                                    className={`w-6 h-6 rounded-full ${color} ${selectedColor === color ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : 'hover:scale-110'} transition-all`}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                </form>

                                <div className="h-px bg-gray-100 w-full mb-4" />

                                {/* Liste des catégories */}
                                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    <AnimatePresence initial={false}>
                                        {categories.map((category) => (
                                            <motion.div
                                                key={category.id}
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-3 h-3 rounded-full ${category.color}`} />
                                                    <span className="font-medium text-gray-700">{category.name}</span>
                                                </div>
                                                {/* Placeholder pour bouton delete/edit futur */}
                                                {/*<button className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                            Delete
                        </button>*/}
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                    {!isLoading && categories.length === 0 && (
                                        <p className="text-center text-gray-500 text-sm py-4 italic">Aucune catégorie pour le moment</p>
                                    )}
                                </div>

                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </Transition>
    )
}
