import RenderInfo from "@/custom_components/RenderInfo"
import CsrProducts from "./CsrProducts"

export default function CsrPage() {

    return (
        <div className="mx-auto max-w-7xl p-6">

            <h1 className="mb-4 text-3xl font-bold text-primary">
                CSR - Client-Side Rendering
            </h1>

            <RenderInfo label="CSR Page" />

            <CsrProducts />

        </div>
    )
}