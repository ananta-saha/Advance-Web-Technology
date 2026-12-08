import { useContext } from "react"
import { StudentContext } from "../context/StudentContext"

export default function SortControls() {

    let context = useContext(StudentContext)

    let setSortBy = context.setSortBy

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
