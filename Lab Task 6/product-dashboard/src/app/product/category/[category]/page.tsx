"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { useParams } from "next/navigation"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"

export default function CategoryPage() {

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
        return <p>Loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <div>
            <h1>{category} Products</h1>
            {
                products.length === 0 ? (
                    <p>No products yet</p>
                ) : (
                    products.map((product) => (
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
