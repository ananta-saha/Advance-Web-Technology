
interface SortControlsProps {
    setSortBy: (value: string) => void
}

export default function SortControls({ setSortBy }: SortControlsProps) {
    return (
        <div>
            <button onClick={() => setSortBy("name")}>
                Name A-Z
            </button>

            <button onClick={() => setSortBy("gpa")}>
                GPA High-to-Low
            </button>

            <button onClick={() => setSortBy("default")}>
                Default
            </button>
        </div>
    )
}