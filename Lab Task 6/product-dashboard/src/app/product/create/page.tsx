"use client"

import axios from "axios"
import { useState } from "react"
import { useRouter } from "next/navigation"
import ProductForm from "@/custom_components/ProductForm"

export default function CreateProduct() {

    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = (data: {
        name: string,
        description?: string,
        price: number,
        stock: number,
        category: string,
        isActive: boolean
    }) => {

        setLoading(true)
        setError("")

        axios.post("http://localhost:4000/products", data)
            .then(() => {
                alert("Product created successfully")
                router.push("/product")
            })
            .catch((error) => {
                if (error.response) {
                    setError(JSON.stringify(error.response.data.message))
                } else {
                    setError("Failed to create product")
                }
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <div className="mx-auto max-w-7xl p-4">
            <h1 className="mb-5 text-3xl font-bold text-primary">
                Create New Product
            </h1>

            <ProductForm
                onSubmit={handleSubmit}
                loading={loading}
                error={error}
            />
        </div>
    )
}
