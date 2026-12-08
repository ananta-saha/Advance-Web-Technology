import { useContext } from "react"
import { StudentContext } from "../context/StudentContext"

export default function SearchBar() {

    let context = useContext(StudentContext)
    let query = context.query
    let setQuery = context.setQuery

    return (
        <div>
            <input
                type="text"
                placeholder="Search by name or major"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </div>
    )
}
