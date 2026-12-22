"use client"

import axios from "axios"
import { useRouter } from "next/navigation"
import ProductForm from "@/custom_components/ProductForm"

export default function CreateProduct() {

    const router = useRouter()

    const handleSubmit = (data: any) => {

        axios.post("http://localhost:4000/products", data)
            .then(() => {
                alert("Product created successfully")
                router.push("/product")
            })
            .catch((error) => {
                if (error.response) {
                    alert(JSON.stringify(error.response.data.message))
                } else {
                    alert("Failed to create product")
                }
            })
    }
    return (
        <div>
            <h1>Create New Product</h1>
            <ProductForm onSubmit={handleSubmit} />
        </div>
    )
}
