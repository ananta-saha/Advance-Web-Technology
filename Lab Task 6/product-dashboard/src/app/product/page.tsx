"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import ProductCard from "@/custom_components/ProductCard"
import { Product } from "@/types/product"
import Link from "next/link"
import Button from "@/custom_components/Button"

export default function Products() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [keyword, setKeyword] = useState("")

    useEffect(() => {
        axios.get<Product[]>("http://localhost:4000/products")
            .then((response) => {
                setProducts(response.data)
                setLoading(false)
            })
            .catch(() => {
                setError("Failed to load products")
                setLoading(false)
            })
    }, [])

    const searchProducts = () => {
        if (keyword === "") {
            axios.get<Product[]>("http://localhost:4000/products")
                .then((response) => {
                    setProducts(response.data)
                })
                .catch(() => {
                    setError("Failed to load products")
                })
        } else {
            axios.get<Product[]>(
                "http://localhost:4000/products/search?keyword=" + keyword
            )
                .then((response) => {
                    setProducts(response.data)
                })
                .catch(() => {
                    setError("Failed to search products")
                })
        }
    }

    const deleteProduct = (id: number) => {
        if (confirm("Are you sure you want to delete this product?")) {
            axios.delete("http://localhost:4000/products/" + id)
                .then(() => {
                    setProducts(products.filter(
                        (product) => product.id !== id
                    ))
                    alert("Product deleted successfully")
                })
                .catch((error) => {
                    if (error.response && error.response.status === 404) {
                        alert("Product not found")
                    } else {
                        alert("Failed to delete product")
                    }
                })
        }
    }

    const sortedProducts = [...products].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    if (loading) {
        return (
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3 lg:p-8">
                {[1, 2, 3, 4, 5, 6].map((item) => (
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
                All Products
            </h1>

            <div className="mb-5">
                <Link
                    href="/product/create"
                    className="inline-block rounded-md bg-primary px-4 py-2 text-white hover:opacity-80"
                >
                    Create New Product
                </Link>
            </div>

            <div className="mb-5 flex flex-wrap gap-4">
                <Link href="/product/category/Electronics" className="text-primary hover:underline">
                    Electronics
                </Link>

                <Link href="/product/category/Clothing" className="text-primary hover:underline">
                    Clothing
                </Link>

                <Link href="/product/category/Books" className="text-primary hover:underline">
                    Books
                </Link>
            </div>

            <div className="mb-5">
                <input
                    type="text"
                    placeholder="Search product..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="mr-2 rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                />

                <Button
                    text="Search"
                    type="primary"
                    onClick={searchProducts}
                />
            </div>

            {
                products.length === 0 ? (
                    <p className="text-gray-700 dark:text-gray-300">
                        No products yet
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {sortedProducts.map((product) => (
                            <div key={product.id}>
                                <ProductCard product={product} />

                                <div className="mt-2">
                                    <Button
                                        text="Delete"
                                        type="danger"
                                        onClick={() => deleteProduct(product.id)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )
            }

        </div>
    )
}
