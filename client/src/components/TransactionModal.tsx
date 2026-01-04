import { useState, useEffect } from 'react'
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react'
import { motion } from 'framer-motion'
import { XMarkIcon, CheckIcon } from '@heroicons/react/24/outline'
import axios from 'axios'
import clsx from 'clsx'

interface Category {
    id: string
    name: string
    color: string
}

// Reuse API instance if possible, or create new one
const api = axios.create({
    baseURL: 'http://localhost:3001/api'
});

export default function TransactionModal({
    isOpen,
    onClose,
    onSuccess
}: {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}) {
    const [amount, setAmount] = useState('')
    const [description, setDescription] = useState('')
    const [type, setType] = useState<'EXPENSE' | 'INCOME'>('EXPENSE')
    const [categoryId, setCategoryId] = useState('')
    const [categories, setCategories] = useState<Category[]>([])
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        if (isOpen) {
            fetchCategories();
            // Reset form
            setAmount('');
            setDescription('');
            setType('EXPENSE');
            setCategoryId('');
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!amount || !description) return

        setIsLoading(true);
        try {
            await api.post('/transactions', {
                amount,
                description,
                date: new Date().toISOString(),
                type,
                categoryId: categoryId || undefined
            });

            onSuccess();
            onClose();

        } catch (err) {
            console.error("Error creating transaction:", err);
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
                                        Ajouter une transaction
                                    </DialogTitle>
                                    <button
                                        onClick={onClose}
                                        className="rounded-full p-1 hover:bg-gray-100 transition-colors"
                                    >
                                        <XMarkIcon className="h-6 w-6 text-gray-500" />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">

                                    {/* Type Toggle */}
                                    <div className="flex bg-gray-100 p-1 rounded-lg">
                                        <button
                                            type="button"
                                            onClick={() => setType('EXPENSE')}
                                            className={clsx(
                                                "flex-1 py-1.5 text-sm font-medium rounded-md transition-all",
                                                type === 'EXPENSE' ? "bg-white text-red-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
                                            )}
                                        >
                                            Dépense
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setType('INCOME')}
                                            className={clsx(
                                                "flex-1 py-1.5 text-sm font-medium rounded-md transition-all",
                                                type === 'INCOME' ? "bg-white text-green-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
                                            )}
                                        >
                                            Revenu
                                        </button>
                                    </div>

                                    {/* Amount */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Montant</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-2 text-gray-500">€</span>
                                            <input
                                                type="number"
                                                step="0.01"
                                                required
                                                className="w-full pl-8 rounded-lg border-gray-300 border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                                                placeholder="0.00"
                                                value={amount}
                                                onChange={(e) => setAmount(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full rounded-lg border-gray-300 border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                                            placeholder="Ex: Courses, Salaire..."
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                        />
                                    </div>

                                    {/* Category */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                                        <select
                                            className="w-full rounded-lg border-gray-300 border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                                            value={categoryId}
                                            onChange={(e) => setCategoryId(e.target.value)}
                                        >
                                            <option value="">Sans catégorie</option>
                                            {categories.map(c => (
                                                <option key={c.id} value={c.id}>{c.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full mt-4 bg-indigo-600 text-white px-4 py-3 rounded-lg text-sm font-bold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 flex justify-center items-center gap-2"
                                    >
                                        {isLoading ? "Envoi..." : (
                                            <>
                                                <CheckIcon className="h-5 w-5" />
                                                Valider
                                            </>
                                        )}
                                    </button>

                                </form>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </Transition>
    )
}
