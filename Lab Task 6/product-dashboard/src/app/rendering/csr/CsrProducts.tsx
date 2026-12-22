"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import RenderInfo from "@/custom_components/RenderInfo"
import { Product } from "@/types/product"

export default function CsrProducts() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [fetchTime, setFetchTime] = useState("")

    useEffect(() => {

        const getProducts = async () => {

            try {
                const response = await axios.get<Product[]>(
                    "http://localhost:4000/products"
                )

                setProducts(response.data)
                setFetchTime(new Date().toLocaleString())

            } catch (error) {
                setError("Failed to load products")
            } finally {
                setLoading(false)
            }

        }

        getProducts()

    }, [])

    return (
        <div className="mx-auto max-w-7xl p-6">

            <h1 className="mb-4 text-3xl font-bold text-primary">
                CSR - Client-Side Rendering
            </h1>

            <RenderInfo label="CSR Page" />

            <h2 className="mb-3 text-xl font-bold">
                Products
            </h2>

            {loading && <p>Loading...</p>}

            {error && <p className="text-red-500">{error}</p>}

            {fetchTime && (
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
                    Browser Data Fetch Time: {fetchTime}
                </p>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                {products.map((product) => (
                    <div
                        key={product.id}
                        className="rounded-lg bg-white p-4 shadow dark:bg-gray-800"
                    >
                        <h3 className="font-bold text-primary">
                            {product.name}
                        </h3>
                    </div>
                ))}

            </div>

        </div>
    )
}
