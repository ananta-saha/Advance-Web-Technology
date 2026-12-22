import Link from "next/link"

export default function RenderingPage() {

    return (
        <div className="mx-auto max-w-7xl p-6">

            <h1 className="mb-6 text-3xl font-bold text-primary">
                Rendering Methods
            </h1>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                <Link
                    href="/rendering/csr"
                    className="rounded-lg bg-white p-6 shadow-md hover:shadow-lg dark:bg-gray-800"
                >
                    <h2 className="text-xl font-bold text-primary">
                        CSR
                    </h2>
                    <p>Client-Side Rendering</p>
                </Link>

                <Link
                    href="/rendering/ssr"
                    className="rounded-lg bg-white p-6 shadow-md hover:shadow-lg dark:bg-gray-800"
                >
                    <h2 className="text-xl font-bold text-primary">
                        SSR
                    </h2>
                    <p>Server-Side Rendering</p>
                </Link>

                <Link
                    href="/rendering/ssg"
                    className="rounded-lg bg-white p-6 shadow-md hover:shadow-lg dark:bg-gray-800"
                >
                    <h2 className="text-xl font-bold text-primary">
                        SSG
                    </h2>
                    <p>Static Site Generation</p>
                </Link>

            </div>

        </div>
    )
}