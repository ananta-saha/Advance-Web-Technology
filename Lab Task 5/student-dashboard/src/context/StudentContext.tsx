import { createContext, useState, useEffect } from "react"

export const StudentContext = createContext<any>(null)

export default function StudentProvider({ children }: any) {

    let [students, setStudents] = useState<any[]>(() => {
        let savedStudents = localStorage.getItem("students")
        if (savedStudents) {
            return JSON.parse(savedStudents)
        }
        else {
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(students))
    }, [students])

    let [query, setQuery] = useState<string>("")
    let [favorites, setFavorites] = useState<string[]>([])
    let [sortBy, setSortBy] = useState<string>("default")

    return (
        <StudentContext.Provider value={{
            students,
            setStudents,
            query,
            setQuery,
            favorites,
            setFavorites,
            sortBy,
            setSortBy
        }}>
            {children}
        </StudentContext.Provider>
    )
}
