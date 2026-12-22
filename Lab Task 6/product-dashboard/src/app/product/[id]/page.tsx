"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Product } from "@/types/product"
import { Suspense } from "react"

function ProductDetailsContent() {

    const params = useParams()
    const id = params.id

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        axios.get<Product>("http://localhost:4000/products/" + id)
            .then((response) => {
                setProduct(response.data)
                setLoading(false)
            })
            .catch((err) => {
                if (err.response && err.response.status === 404) {
                    setError(err.response.data.message)
                } else {
                    setError("Failed to load product")
                }

                setLoading(false)
            })
    }, [id])

    if (loading) {
        return (
            <div className="p-6 text-gray-900 dark:text-white">
                Loading...
            </div>
        )
    }

    if (error) {
        return (
            <div className="m-4 rounded-md bg-red-100 p-4 text-red-700 dark:bg-red-950 dark:text-red-300">
                {error}
            </div>
        )
    }

    if (!product) {
        return (
            <div className="p-6 text-gray-900 dark:text-white">
                Product not found
            </div>
        )
    }

    const toggleActive = () => {

        axios.patch("http://localhost:4000/products/" + id + "/toggle")
            .then((response) => {
                setProduct(response.data)
            })
            .catch(() => {
                alert("Failed to update status")
            })
    }

    return (
        <div className="mx-auto max-w-4xl p-4 text-gray-900 dark:text-white sm:p-6 lg:p-8">

            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md dark:border-gray-700 dark:bg-gray-800">

                <h1 className="mb-6 text-3xl font-bold text-primary">
                    Product Details
                </h1>

                <div className="space-y-3">

                    <p>ID: {product.id}</p>

                    <p>Name: {product.name}</p>

                    <p>Description: {product.description || "No description"}</p>

                    <p>Price: {product.price}</p>

                    <p>Stock: {product.stock}</p>

                    <p>Category: {product.category}</p>

                    <p>
                        Status:
                        <span className={product.isActive ? "ml-2 font-semibold text-success" : "ml-2 font-semibold text-danger"}>
                            {product.isActive ? "Active" : "Inactive"}
                        </span>
                    </p>

                    <p>Created At: {product.createdAt}</p>

                    <p>Updated At: {product.updatedAt}</p>

                </div>

                <div className="mt-6 flex flex-wrap gap-3">

                    <Link
                        href={`/product/${product.id}/update`}
                        className="rounded-md bg-primary px-4 py-2 text-white hover:opacity-80"
                    >
                        Update Price and Stock
                    </Link>

                    <Link
                        href={`/product/${product.id}/edit`}
                        className="rounded-md bg-secondary px-4 py-2 text-white hover:opacity-80"
                    >
                        Edit Product
                    </Link>

                    <button
                        onClick={toggleActive}
                        className="rounded-md bg-danger px-4 py-2 text-white hover:opacity-80"
                    >
                        Toggle Active Status
                    </button>

                    <Link
                        href="/product"
                        className="rounded-md border border-gray-300 px-4 py-2 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
                    >
                        Back to Products
                    </Link>

                </div>

            </div>

        </div>
    )
}

export default function ProductDetails() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <ProductDetailsContent />
        </Suspense>
    )
}
