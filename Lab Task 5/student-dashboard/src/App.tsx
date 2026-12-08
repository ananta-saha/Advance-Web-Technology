
import StudentCard from "./components/StudentCard"
import StatBadge from "./components/StatBadge"
import DashboardHeader from "./components/DashboardHeader"
import { useEffect, useState } from "react"
import SearchBar from "./components/SearchBar"
import SortControls from "./components/SortControls"
import { useContext } from "react"
import { ThemeContext } from "./context/ThemeContext"


const stu1 = {
  name: "ANANTA SAHA",
  id: "23-54171-3.",
  avatar: "/ananta.jpg",
  gpa: 3.75,
  major: "Software Engineer",

  courses: ["React", "TypeScript", "Database"]
}

const stu2 = {
  name: "MR. SAM",
  id: "23-99890-1",
  avatar: "https://i.pravatar.cc/150?img=12",
  gpa: 4.00,
  major: "Computer Science",

  courses: ["Java", "Python", "Data Structure"]
}

const stu3 = {
  name: "MR. BUG",
  id: "23-993889-2",
  avatar: "https://i.pravatar.cc/150?img=13",
  gpa: 3.50,
  major: "Software Engineering",

  courses: ["C++", "HTML", "CSS"]
}

const stu4 = {
  name: "RAHIM AHMED",
  id: "23-54172-3",
  avatar: "https://i.pravatar.cc/150?img=14",
  gpa: 3.60,
  major: "Information Technology",

  courses: ["Networking", "Operating System", "Linux"]
}

export default function App() {

  let context = useContext(ThemeContext)
  let theme = context.theme

  let [students, setStudents] = useState<any[]>([])
  let [loading, setLoading] = useState<boolean>(true)
  let [query, setQuery] = useState<string>("")
  let [favorites, setFavorites] = useState<string[]>([])
  let [sortBy, setSortBy] = useState<string>("default")

  useEffect(() => {
    setTimeout(() => {
      setStudents([stu1, stu2, stu3, stu4])
      setLoading(false)
    }, 1500)
  }, [])

  let filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(query.toLowerCase()) ||
    student.major.toLowerCase().includes(query.toLowerCase()) ||
    student.id.toLowerCase().includes(query.toLowerCase()))

  let sortedStudents = [...filteredStudents]
  if (sortBy === "name") {
    sortedStudents.sort((a, b) => a.name.localeCompare(b.name))
  }
  else if (sortBy === "gpa") {
    sortedStudents.sort((a, b) => b.gpa - a.gpa)
  }

  useEffect(() => {
    document.title = `Dashboard - ${filteredStudents.length} 
    ${filteredStudents.length === 1 ? "Student" : "Students"}`
  }, [filteredStudents.length])

  if (loading) {
    return (
      <div>
        <div className="loader"></div>
        <h2>Loading Students...</h2>
      </div>
    )
  }

  return (

    <div style={{
      backgroundColor: theme === "light" ? "white" : "#222",
      color: theme === "light" ? "black" : "white",
      minHeight: "100vh",
      padding: "20px"
    }}>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Manage Your Academic Journey"
        totalFavorites={favorites.length}
      />

      <SearchBar
        query={query}
        setQuery={setQuery}
      />

      <SortControls setSortBy={setSortBy} />

      <div style={{ display: "flex", gap: "10px" }}>
        <StatBadge label="Total Credits" value={148} />
        <StatBadge label="Average GPA" value={3.95} />
      </div>

      {sortedStudents.map((student, index) => (
        <StudentCard
          key={index}
          name={student.name}
          id={student.id}
          avatar={student.avatar}
          gpa={student.gpa}
          major={student.major}
          courses={student.courses}

          isFavorite={favorites.includes(student.id)}
          onToggleFavorite={() => {
            if (favorites.includes(student.id)) {
              setFavorites(favorites.filter((id) => id !== student.id))
            } else {
              setFavorites([...favorites, student.id])
            }
          }}
        />
      ))}

    </div>
  )
}
