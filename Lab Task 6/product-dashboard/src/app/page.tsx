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
    <div className="mx-auto w-full max-w-7xl p-4 text-gray-900 dark:text-white sm:p-6 lg:p-8">

      <h1 className="mb-2 text-3xl font-bold text-primary">
        Product Inventory Dashboard
      </h1>

      <p className="mb-8 text-gray-600 dark:text-gray-300">
        Manage your products easily
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-2 text-lg font-medium text-gray-600 dark:text-gray-300">
            Total Products
          </h2>

          <p className="text-3xl font-bold text-primary">
            {totalProducts}
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-2 text-lg font-medium text-gray-600 dark:text-gray-300">
            Active Products
          </h2>

          <p className="text-3xl font-bold text-success">
            {activeProducts}
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-2 text-lg font-medium text-gray-600 dark:text-gray-300">
            Total Stock
          </h2>

          <p className="text-3xl font-bold text-primary">
            {totalStock}
          </p>
        </div>

      </div>

    </div>
  )
}
