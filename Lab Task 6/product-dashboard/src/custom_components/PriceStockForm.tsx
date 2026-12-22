"use client"

import { useState } from "react"
import Button from "./Button"

type PriceStockFormProps = {
    onSubmit: (data: {
        price: number,
        stock: number
    }) => void
    loading?: boolean
    error?: string
}

export default function PriceStockForm({ onSubmit, loading = false, error = "" }: PriceStockFormProps) {

    const [price, setPrice] = useState("")
    const [stock, setStock] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        const data = {
            price: Number(price),
            stock: Number(stock)
        }

        onSubmit(data)
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-md space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-md dark:border-gray-700 dark:bg-gray-800">

            {error && (
                <p className="rounded bg-red-100 p-3 text-red-700">
                    {error}
                </p>
            )}

            <div>
                <label className="mb-1 block font-medium dark:text-white">New Price</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required
                    className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
            </div>

            <div>
                <label className="mb-1 block font-medium dark:text-white">New Stock</label>
                <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} required
                    className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white" />
            </div>

            <Button
                text={loading ? "Updating..." : "Update Product"}
                type="primary"
                disabled={loading}
            />
        </form>
    )
}
