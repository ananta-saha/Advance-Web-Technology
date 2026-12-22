import axios from "axios"
import RenderInfo from "@/custom_components/RenderInfo"
import { Product } from "@/types/product"

export default async function SsrPage() {

    let products: Product[] = []

    try {
        const response = await axios.get<Product[]>(
            "http://localhost:4000/products"
        )

        products = response.data

    } catch (error) {
        console.log("Failed to load products")
    }

    return (
        <div className="mx-auto max-w-7xl p-6">

            <h1 className="mb-4 text-3xl font-bold text-primary">
                SSR - Server-Side Rendering
            </h1>

            <RenderInfo label="SSR Page" />

            <h2 className="mb-4 text-xl font-bold">
                Products
            </h2>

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