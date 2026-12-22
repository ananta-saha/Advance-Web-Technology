import { cacheLife } from "next/cache"

export default async function RenderInfo({ label }: { label: string }) {
    "use cache"
    cacheLife("hours")

    return (
        <div className="my-4 rounded-lg bg-blue-100 p-4 text-blue-900 dark:bg-gray-800 dark:text-white">
            <h2 className="text-xl font-bold">{label}</h2>

            <p>
                Current Time: {new Date().toLocaleString()}
            </p>
        </div>
    )
}