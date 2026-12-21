import { Product } from "@/types/product"

export const products: Product[] =
    [
        {
            id: 1,
            name: "Laptop",
            description: "Dell Laptop",
            price: 75000,
            stock: 10,
            category: "Electronics",
            isActive: true,
            createdAt: "2026-12-21",
            updatedAt: "2026-12-21"
        },
        {
            id: 2,
            name: "Mobile",
            description: "Samsung Smartphone",
            price: 35000,
            stock: 15,
            category: "Electronics",
            isActive: true,
            createdAt: "2026-12-21",
            updatedAt: "2026-12-21"
        },
        {
            id: 3,
            name: "Chair",
            description: "Office Chair",
            price: 5000,
            stock: 20,
            category: "Furniture",
            isActive: true,
            createdAt: "2026-12-21",
            updatedAt: "2026-12-21"
        },
        {
            id: 4,
            name: "Table",
            description: "Wooden Table",
            price: 8000,
            stock: 5,
            category: "Furniture",
            isActive: false,
            createdAt: "2026-12-21",
            updatedAt: "2026-12-21"
        },
        {
            id: 5,
            name: "Book",
            description: null,
            price: 500,
            stock: 30,
            category: "Education",
            isActive: true,
            createdAt: "2026-12-21",
            updatedAt: "2026-12-21"
        },
        {
            id: 6,
            name: "Pen",
            description: "Blue Ballpoint Pen",
            price: 20,
            stock: 100,
            category: "Education",
            isActive: true,
            createdAt: "2026-12-21",
            updatedAt: "2026-12-21"
        }
    ]
