"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import { Product } from "@/types/product"

export default function EditProduct() {

    const params = useParams()
    const id = params.id
    const router = useRouter()

    const [product, setProduct] = useState<Product | null>(null)

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [stock, setStock] = useState("")
    const [category, setCategory] = useState("")
    const [isActive, setIsActive] = useState(true)

    useEffect(() => {
        axios.get<Product>("http://localhost:4000/products/" + id)
            .then((response) => {
                setProduct(response.data)

                setName(response.data.name)
                setDescription(response.data.description || "")
                setPrice(String(response.data.price))
                setStock(String(response.data.stock))
                setCategory(response.data.category)
                setIsActive(response.data.isActive)
            })
            .catch(() => {
                alert("Failed to load product")
            })
    }, [id])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        const data = {
            name,
            description,
            price: Number(price),
            stock: Number(stock),
            category,
            isActive
        }

        axios.put("http://localhost:4000/products/" + id, data)
            .then(() => {
                alert("Product replaced successfully")
                router.push("/product")
            })
            .catch((error) => {
                if (error.response) {
                    alert(JSON.stringify(error.response.data.message))
                } else {
                    alert("Failed to update product")
                }
            })
    }

    if (!product) {
        return <p>Loading...</p>
    }

    return (
        <div>
            <h1>Edit Product</h1>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Description</label>
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div>
                    <label>Price</label>
                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Stock</label>
                    <input
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Category</label>
                    <input
                        type="text"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={isActive}
                            onChange={(e) => setIsActive(e.target.checked)}
                        />
                        Active
                    </label>
                </div>

                <button type="submit">
                    Save Changes
                </button>

            </form>
        </div>
    )
}
