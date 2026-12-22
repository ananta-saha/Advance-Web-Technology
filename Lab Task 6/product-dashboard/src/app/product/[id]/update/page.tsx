"use client"

import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import PriceStockForm from "@/custom_components/PriceStockForm"

export default function UpdateProduct() {

    const params = useParams()
    const id = params.id
    const router = useRouter()

    const handleSubmit = (data: any) => {

        axios.patch("http://localhost:4000/products/" + id, data)
            .then(() => {
                alert("Product updated successfully")
                router.push("/product")
            })
            .catch((error) => {
                if (error.response) {
                    alert(JSON.stringify(error.response.data.message))
                } else {
                    alert("Failed to update product")
                }
            })
    }

    return (
        <div>
            <h1>Update Product Price and Stock</h1>

            <PriceStockForm onSubmit={handleSubmit} />
        </div>
    )
}