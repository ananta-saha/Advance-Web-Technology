import { Product } from "@/types/product"
import Link from "next/link"
import styles from "./ProductCard.module.css"

export default function ProductCard({ product }: { product: Product }) {

    return (
        <div className={styles.card}>
            <h2>{product.name}</h2>
            <p>Category: {product.category}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>
                Description: {product.description == null ? "No description" : product.description}
            </p>
            <p>
                Status: {product.isActive ? "Active" : "Inactive"}
            </p>
            <Link href={`/product/${product.id}`}>
                View Details
            </Link>
        </div>
    )
}
