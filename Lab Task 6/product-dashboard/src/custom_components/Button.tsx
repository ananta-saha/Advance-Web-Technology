
type ButtonProps = {
    text: string,
    type?: "primary" | "secondary" | "danger",
    onClick?: () => void,
    disabled?: boolean
}

export default function Button({
    text,
    type = "primary",
    onClick,
    disabled = false
}: ButtonProps) {

    let buttonStyle = "bg-primary text-white"

    if (type == "secondary") {
        buttonStyle = "bg-secondary text-white"
    }

    if (type == "danger") {
        buttonStyle = "bg-danger text-white"
    }

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`rounded-md px-4 py-2 hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50 ${buttonStyle}`}
        >
            {text}
        </button>
    )
}
