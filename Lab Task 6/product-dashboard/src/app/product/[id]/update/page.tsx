"use client"

import axios from "axios"
import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import PriceStockForm from "@/custom_components/PriceStockForm"
import { Suspense } from "react"

function UpdateProductContent() {

    const params = useParams()
    const id = params.id
    const router = useRouter()

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = (data: {
        price: number,
        stock: number
    }) => {

        setLoading(true)
        setError("")

        axios.patch("http://localhost:4000/products/" + id, data)
            .then(() => {
                alert("Product updated successfully")
                router.push("/product")
            })
            .catch((error) => {
                if (error.response) {
                    setError(JSON.stringify(error.response.data.message))
                } else {
                    setError("Failed to update product")
                }
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <div className="mx-auto max-w-7xl p-4">
            <h1 className="mb-5 text-3xl font-bold text-primary">
                Update Product Price and Stock
            </h1>

            <PriceStockForm
                onSubmit={handleSubmit}
                loading={loading}
                error={error}
            />
        </div>
    )
}

export default function UpdateProduct() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <UpdateProductContent />
        </Suspense>
    )
}
