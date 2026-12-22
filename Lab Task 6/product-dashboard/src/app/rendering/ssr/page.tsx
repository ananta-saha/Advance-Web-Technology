import { Suspense } from "react"
import RenderInfo from "@/custom_components/RenderInfo"
import SsrProducts from "./SsrProducts"

export default function SsrPage() {
    return (
        <div className="mx-auto max-w-7xl p-6">
            <h1 className="mb-4 text-3xl font-bold text-primary">
                SSR - Server-Side Rendering
            </h1>

            <RenderInfo label="SSR Page" />

            <Suspense fallback={<p>Loading products...</p>}>
                <SsrProducts />
            </Suspense>
        </div>
    )
}