import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge"
import { useContext } from "react"
import { StudentContext } from "../context/StudentContext"

interface StudentCardProps {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: string[]
}

export default function StudentCard({ name, id, avatar, gpa, major, courses }: StudentCardProps) {

    let context = useContext(StudentContext)
    let favorites = context.favorites
    let setFavorites = context.setFavorites
    let isFavorite = favorites.includes(id)

    let students = context.students
    let setStudents = context.setStudents

    function onToggleFavorite() {
        if (isFavorite) {
            setFavorites(favorites.filter((studentId: string) => studentId !== id))
        }
        else {
            setFavorites([...favorites, id])
        }
    }

    function removeStudent() {
        setStudents(students.filter((student: any) => student.id !== id))
    }

    return (
        <>
            <div className="student-card">
                <img src={avatar} alt={name} width="80" height="120" />
                <p>Student Name: {name}</p>
                <p>Student ID: {id}</p>
                <StatBadge label="GPA" value={gpa} />
                <p>Major: {major}</p>

                <button onClick={onToggleFavorite}>
                    {isFavorite ? "❤️ Favorite" : "♡ Add Favorite"}
                </button>

                <button onClick={removeStudent}>
                    Remove Student
                </button>

                <h4>Enrolled Courses:</h4>
                {courses.map((course, index) => (
                    <CourseTag
                        key={index}
                        courseName={course}
                        color="pink"
                    />
                ))}
            </div>
        </>
    )
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    courses: PropTypes.arrayOf(PropTypes.string).isRequired
}
