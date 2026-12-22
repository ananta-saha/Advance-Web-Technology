"use client"

import { useState } from "react"
import Button from "./Button"

type ProductFormProps = {
    onSubmit: (data: {
        name: string,
        description?: string,
        price: number,
        stock: number,
        category: string,
        isActive: boolean
    }) => void
    loading?: boolean
    error?: string
}

export default function ProductForm({ onSubmit, loading = false, error = "" }: ProductFormProps) {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [stock, setStock] = useState("")
    const [category, setCategory] = useState("")
    const [isActive, setIsActive] = useState(true)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        const product = {
            name,
            price: Number(price),
            stock: Number(stock),
            category,
            isActive,
            ...(description !== "" && { description })
        }

        onSubmit(product)
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-md space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-md dark:border-gray-700 dark:bg-gray-800">

            {error && (
                <p className="rounded bg-red-100 p-3 text-red-700">
                    {error}
                </p>
            )}

            <div>
                <label className="mb-1 block font-medium dark:text-white">Product Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
            </div>

            <div>
                <label className="mb-1 block font-medium dark:text-white">Description</label>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
            </div>

            <div>
                <label className="mb-1 block font-medium dark:text-white">Price</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
            </div>

            <div>
                <label className="mb-1 block font-medium dark:text-white">Stock</label>
                <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} required className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
            </div>

            <div>
                <label className="mb-1 block font-medium dark:text-white">Category</label>
                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
            </div>

            <div>
                <label className="mb-1 block font-medium dark:text-white">
                    <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
                    Active
                </label>
            </div>

            <Button
                text={loading ? "Creating..." : "Submit"}
                type="primary"
                disabled={loading}
            />
        </form>
    )
}
