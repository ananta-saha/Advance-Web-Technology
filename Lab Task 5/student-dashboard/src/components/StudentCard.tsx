import PropTypes from "prop-types";

interface StudentCardProps {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string
}

export default function StudentCard({ name, id, avatar, gpa, major }: StudentCardProps) {
    return (
        <>
            <div className="student-card">
                <img src={avatar} alt={name} width="80" height="120" />
                <p>Student Name: {name}</p>
                <p>Student ID: {id}</p>
                <p>GPA: {gpa}</p>
                <p>Major: {major}</p>
            </div>
        </>
    )
}

StudentCard.proptypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,

}