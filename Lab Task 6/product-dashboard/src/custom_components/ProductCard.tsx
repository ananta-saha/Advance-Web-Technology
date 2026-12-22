import { Product } from "@/types/product"
import Link from "next/link"

export default function ProductCard({ product }: { product: Product }) {

    return (
        <div className={`rounded-lg border border-gray-200 bg-white p-5 shadow-md hover:shadow-lg dark:border-gray-700 dark:bg-gray-800 ${!product.isActive ? "opacity-50" : ""}`}>

            <h2 className="mb-2 text-xl font-bold text-primary">
                {product.name}
            </h2>

            <p>Category: {product.category}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            {product.stock < 10 && (
                <span className="rounded bg-danger px-2 py-1 text-sm text-white">
                    Low Stock
                </span>
            )}

            <p className="my-2">
                Description: {product.description == null ? "No description" : product.description}
            </p>

            <p className={product.isActive ? "font-semibold text-success" : "font-semibold text-danger"}>
                Status: {product.isActive ? "Active" : "Inactive"}
            </p>

            <Link
                href={`/product/${product.id}`}
                className="mt-3 inline-block text-primary hover:underline"
            >
                View Details
            </Link>

        </div>
    )
}
