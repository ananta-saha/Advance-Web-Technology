import { products } from "@/data/products"

export default function Home() {

  const totalProducts = products.length

  const activeProducts = products.filter(
    (product) => product.isActive
  ).length

  const totalStock = products.reduce(
    (total, product) => total + product.stock, 0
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