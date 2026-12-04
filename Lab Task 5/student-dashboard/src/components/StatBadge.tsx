import PropTypes from "prop-types";

interface StatBadgeProps {
    label: string,
    value: string | number
}

export default function StatBadge({ label, value }: StatBadgeProps) {
    return (
        <>
            <div style={{
                display: "inline-flex",
                flexDirection: "column",
                backgroundColor: "#e0f2fe",
                padding: "15px 25px",
                margin: "10px",
                borderRadius: "10px",
                textAlign: "center",
                minWidth: "130px"
            }}>
                <h3 style={{
                    fontSize: "28px",
                    color: "#0369a1",
                    margin: "0"
                }}>
                    {value}
                </h3>

                <p style={{
                    fontSize: "14px",
                    color: "#334155",
                    marginTop: "8px"
                }}>
                    {label}
                </p>
            </div>
        </>
    )
}

StatBadge.propType = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]).isRequired
}