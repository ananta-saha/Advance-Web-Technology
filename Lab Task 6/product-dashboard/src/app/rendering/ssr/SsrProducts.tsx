import axios from "axios"
import { Product } from "@/types/product"

export default async function SsrProducts() {
    let products: Product[] = []

    try {
        const response = await axios.get<Product[]>(
            "http://localhost:4000/products"
        )

        products = response.data
    } catch {
        console.log("Failed to load products")
    }

    return (
        <>
            <h2 className="mb-4 text-xl font-bold">Products</h2>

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
        </>
    )
}