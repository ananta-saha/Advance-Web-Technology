import PropTypes from "prop-types"

interface DashboardHeaderProps {
    title: string,
    tagline: string
    totalFavorites: number
}

export default function DashboardHeader({ title, tagline, totalFavorites }: DashboardHeaderProps) {
    return (
        <>

            <header>
                <h1 style={{
                    color: "#222",
                    fontSize: "36px",
                    margin: "0 0 10px"
                }}>
                    {title}
                </h1>

                <p style={{
                    color: "#666",
                    fontSize: "16px",
                    marginBottom: "20px"
                }}>
                    {tagline}
                </p>

                <p>
                    ❤️ Total Favorites: {totalFavorites}
                </p>

                <nav style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "20px"
                }}>
                    <a href="#home" style={{ color: "#aa3bff", textDecoration: "none" }}>Home</a>
                    <a href="#students" style={{ color: "#aa3bff", textDecoration: "none" }}>Students</a>
                    <a href="#courses" style={{ color: "#aa3bff", textDecoration: "none" }}>Courses</a>
                    <a href="#about" style={{ color: "#aa3bff", textDecoration: "none" }}>About</a>
                </nav>
            </header>
        </>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired
}