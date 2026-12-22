"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { useParams } from "next/navigation"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import { Suspense } from "react"

function CategoryPageContent() {

    const params = useParams()
    const category = params.category

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        axios.get<Product[]>(
            "http://localhost:4000/products/category/" + encodeURIComponent(category as string)
        )
            .then((response) => {
                setProducts(response.data)
                setLoading(false)
            })
            .catch(() => {
                setError("Failed to load products")
                setLoading(false)
            })
    }, [category])

    if (loading) {
        return (
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3 lg:p-8">
                {[1, 2, 3].map((item) => (
                    <div key={item} className="animate-pulse rounded-lg border border-gray-200 bg-white p-5 shadow dark:border-gray-700 dark:bg-gray-800">
                        <div className="mb-3 h-6 w-1/2 rounded bg-gray-300 dark:bg-gray-600"></div>
                        <div className="mb-2 h-4 rounded bg-gray-200 dark:bg-gray-700"></div>
                        <div className="mb-2 h-4 rounded bg-gray-200 dark:bg-gray-700"></div>
                        <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-gray-700"></div>
                    </div>
                ))}
            </div>
        )
    }

    if (error) {
        return (
            <div className="m-4 rounded-md border border-red-300 bg-red-100 p-4 text-red-700 dark:border-red-700 dark:bg-red-950 dark:text-red-300">
                {error}
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-7xl p-4 text-gray-900 dark:text-white sm:p-6 lg:p-8">

            <h1 className="mb-5 text-3xl font-bold text-primary">
                {category} Products
            </h1>

            {
                products.length === 0 ? (
                    <p className="text-gray-700 dark:text-gray-300">
                        No products yet
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>
                )
            }

        </div>
    )
}

export default function CategoryPage() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <CategoryPageContent />
        </Suspense>
    )
}