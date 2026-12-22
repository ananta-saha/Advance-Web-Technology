"use client"

import { useState } from "react"

type PriceStockFormProps = {
    onSubmit: (data: any) => void
}

export default function PriceStockForm({ onSubmit }: PriceStockFormProps) {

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
        <form onSubmit={handleSubmit}>

            <div>
                <label>New Price</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </div>

            <div>
                <label>New Stock</label>
                <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} required />
            </div>

            <button type="submit"> Update Product </button>
        </form>
    )
}
