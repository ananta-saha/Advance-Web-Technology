"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
    const pathname = usePathname()
    return (
        <nav>

            <Link href="/" style={{ color: pathname === "/" ? "red" : "black" }}>
                Home
            </Link>

            <Link href="/product" style={{ color: pathname.startsWith("/product") ? "red" : "black" }}>
                Products
            </Link>

            <Link href="/about" style={{ color: pathname === "/about" ? "red" : "black" }}>
                About
            </Link>

            <Link href="/help" style={{ color: pathname === "/help" ? "red" : "black" }}>
                Help
            </Link>

        </nav>
    )
}