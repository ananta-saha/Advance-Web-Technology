"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import { Product } from "@/types/product"
import Button from "@/custom_components/Button"
import { Suspense } from "react"

function EditProductContent() {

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
    const [loading, setLoading] = useState(false)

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

        setLoading(true)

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
            .finally(() => {
                setLoading(false)
            })
    }

    if (!product) {
        return (
            <div className="p-6 text-gray-900 dark:text-white">
                Loading...
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-7xl p-4 text-gray-900 dark:text-white sm:p-6 lg:p-8">

            <h1 className="mb-5 text-3xl font-bold text-primary">
                Edit Product
            </h1>

            <form
                onSubmit={handleSubmit}
                className="max-w-md space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-md dark:border-gray-700 dark:bg-gray-800"
            >

                <div>
                    <label className="mb-1 block font-medium dark:text-white">
                        Name
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                </div>

                <div>
                    <label className="mb-1 block font-medium dark:text-white">
                        Description
                    </label>

                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                </div>

                <div>
                    <label className="mb-1 block font-medium dark:text-white">
                        Price
                    </label>

                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                </div>

                <div>
                    <label className="mb-1 block font-medium dark:text-white">
                        Stock
                    </label>

                    <input
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        required
                        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                </div>

                <div>
                    <label className="mb-1 block font-medium dark:text-white">
                        Category
                    </label>

                    <input
                        type="text"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                        className="w-full rounded-md border border-gray-300 bg-white p-2 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                </div>

                <div>
                    <label className="flex items-center gap-2 font-medium dark:text-white">
                        <input
                            type="checkbox"
                            checked={isActive}
                            onChange={(e) => setIsActive(e.target.checked)}
                            className="h-4 w-4"
                        />
                        Active
                    </label>
                </div>

                <Button
                    text={loading ? "Saving..." : "Save Changes"}
                    type="primary"
                    disabled={loading}
                />

            </form>
        </div>
    )
}

export default function EditProduct() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <EditProductContent />
        </Suspense>
    )
}
