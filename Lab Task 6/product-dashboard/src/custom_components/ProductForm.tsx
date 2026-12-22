"use client"

import { useState } from "react"

type ProductFormProps = {
    onSubmit: (data: any) => void
}

export default function ProductForm({ onSubmit }: ProductFormProps) {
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
        <form onSubmit={handleSubmit}>

            <div>
                <label>Product Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div>
                <label>Description</label>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <div>
                <label>Price</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </div>

            <div>
                <label>Stock</label>
                <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} required />
            </div>

            <div>
                <label>Category</label>
                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required />
            </div>

            <div>
                <label>
                    <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} /> Active
                </label>
            </div>

            <button type="submit">Submit</button>
        </form>
    )
}
