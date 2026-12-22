"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Product } from "@/types/product"

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    axios.get<Product[]>("http://localhost:4000/products")
      .then((response) => {
        setProducts(response.data)
      })
  }, [])

  const totalProducts = products.length

  const activeProducts = products.filter(
    (product) => product.isActive
  ).length

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0), 0
  )

  return (
    <div>

      <h1>Product Inventory Dashboard</h1>
      <p>Manage your products easily</p>
      <h2>Total Products: {totalProducts}</h2>
      <h2>Active Products: {activeProducts}</h2>
      <h2>Total Stock: {totalStock}</h2>
    </div>
  )
}