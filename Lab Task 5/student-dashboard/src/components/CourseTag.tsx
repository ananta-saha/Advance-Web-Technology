import PropTypes from "prop-types";

interface CoureseTagProps {
    courseName: string,
    color: string
}

export default function CourseTag({ courseName, color }: CoureseTagProps) {
    return (
        <>
            <span style={{
                backgroundColor: color,
                padding: "5px 10px",
                borderRadius: "15px",
                marginRight: "8px",
                marginBottom: "8px",
                display: "inline-block"
            }}>
                {courseName}
            </span>
        </>
    )
}

CourseTag.propTypes = {
    courseName: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired
}