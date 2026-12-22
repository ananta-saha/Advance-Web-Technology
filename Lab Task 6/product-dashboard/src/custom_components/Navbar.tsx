"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function Navbar() {

    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme")

        if (savedTheme === "dark") {
            document.documentElement.classList.add("dark")
        }
    }, [])

    const toggleTheme = () => {
        const isDark = document.documentElement.classList.toggle("dark")

        if (isDark) {
            localStorage.setItem("theme", "dark")
        } else {
            localStorage.setItem("theme", "light")
        }
    }

    const linkStyle = (path: string) => {
        return pathname === path
            ? "font-bold text-primary"
            : "text-gray-700 hover:text-primary dark:text-white"
    }

    return (
        <nav className="bg-white p-4 shadow dark:bg-gray-900">

            <div className="mx-auto flex max-w-7xl items-center justify-between">

                <h1 className="text-xl font-bold text-primary">
                    Product Dashboard
                </h1>

                <div className="hidden items-center gap-6 md:flex">

                    <Link href="/" className={linkStyle("/")}>
                        Home
                    </Link>

                    <Link href="/product" className={linkStyle("/product")}>
                        Products
                    </Link>

                    <Link href="/rendering" className={linkStyle("/rendering")}>
                        Rendering
                    </Link>

                    <Link href="/about" className={linkStyle("/about")}>
                        About
                    </Link>

                    <Link href="/help" className={linkStyle("/help")}>
                        Help
                    </Link>

                    <button
                        onClick={toggleTheme}
                        className="rounded-md bg-gray-200 px-3 py-2 text-black dark:bg-gray-700 dark:text-white"
                    >
                        Toggle Theme
                    </button>

                </div>

                <div className="flex items-center gap-3 md:hidden">

                    <button
                        onClick={toggleTheme}
                        className="rounded-md bg-gray-200 px-3 py-2 text-black dark:bg-gray-700 dark:text-white"
                    >
                        Theme
                    </button>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-md bg-gray-200 px-3 py-2 text-black dark:bg-gray-700 dark:text-white"
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>

                </div>

            </div>

            {menuOpen && (
                <div className="mt-4 flex flex-col gap-4 border-t border-gray-200 pt-4 dark:border-gray-700 md:hidden">

                    <Link href="/" onClick={() => setMenuOpen(false)} className={linkStyle("/")}>
                        Home
                    </Link>

                    <Link href="/product" onClick={() => setMenuOpen(false)} className={linkStyle("/product")}>
                        Products
                    </Link>

                    <Link href="/rendering" onClick={() => setMenuOpen(false)} className={linkStyle("/rendering")}>
                        Rendering
                    </Link>

                    <Link href="/about" onClick={() => setMenuOpen(false)} className={linkStyle("/about")}>
                        About
                    </Link>

                    <Link href="/help" onClick={() => setMenuOpen(false)} className={linkStyle("/help")}>
                        Help
                    </Link>

                </div>
            )}

        </nav>
    )
}
