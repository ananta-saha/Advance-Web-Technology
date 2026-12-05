import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge"

interface StudentCardProps {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,

    courses: string[]

    isFavorite: boolean,
    onToggleFavorite: () => void
}

export default function StudentCard({ name, id, avatar, gpa, major, courses, isFavorite, onToggleFavorite }: StudentCardProps) {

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