"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import ProductCard from "@/custom_components/ProductCard"
import { Product } from "@/types/product"
import Link from "next/link"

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


    const sortedProducts = [...products].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    if (loading) {
        return <p>Loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <div>
            <h1>All Products</h1>

            <div>
                <Link href="/product/category/Electronics">
                    Electronics
                </Link>

                <Link href="/product/category/Clothing">
                    Clothing
                </Link>

                <Link href="/product/category/Books">
                    Books
                </Link>
            </div>

            <div>
                <input
                    type="text"
                    placeholder="Search product..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />
                <button onClick={searchProducts}>
                    Search
                </button>
            </div>

            {
                products.length === 0 ? (
                    <p>No products yet</p>
                ) : (
                    sortedProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))
                )
            }
        </div>
    )
}
