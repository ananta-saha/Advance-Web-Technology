"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Product } from "@/types/product"

export default function ProductDetails() {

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
        return <p>Loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (!product) {
        return <p>Product not found</p>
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
        <div>
            <h1>Product Details</h1>

            <p>ID: {product.id}</p>
            <p>Name: {product.name}</p>
            <p>Description: {product.description || "No description"}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
            <p>Created At: {product.createdAt}</p>
            <p>Updated At: {product.updatedAt}</p>

            <Link href={`/product/${product.id}/update`}>Update Price and Stock </Link>
            <Link href={`/product/${product.id}/edit`}>
                Edit Product
            </Link>
            <Link href="/product">Back to Products </Link>

            <button onClick={toggleActive}>
                Toggle Active Status
            </button>
        </div>
    )
}
