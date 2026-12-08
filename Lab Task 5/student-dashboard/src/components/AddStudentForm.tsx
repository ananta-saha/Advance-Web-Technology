import { useState, useEffect } from "react"
import { useContext } from "react"
import { StudentContext } from "../context/StudentContext"

export default function AddStudentForm() {
    let [name, setName] = useState<string>("")
    let [id, setId] = useState<string>("")
    let [major, setMajor] = useState<string>("")
    let [gpa, setGpa] = useState<string>("")
    let [courses, setCourses] = useState<string>("")

    let context = useContext(StudentContext)
    let students = context.students
    let setStudents = context.setStudents

    let [errors, setErrors] = useState<any>({})
    let [success, setSuccess] = useState<boolean>(false)

    function validateForm() {
        let newErrors: any = {}
        if (name.trim() === "") {
            newErrors.name = "Name is required"
        }
        if (id.trim() === "") {
            newErrors.id = "Student ID is required"
        }
        else if (!/^[0-9]+$/.test(id)) {
            newErrors.id = "Student ID must contain only numbers"
        }
        else if (students.some((student: any) => student.id === id)) {
            newErrors.id = "Student ID already exists"
        }

        if (major.trim() === "") {
            newErrors.major = "Major is required"
        }
        if (gpa === "" || Number(gpa) < 0 || Number(gpa) > 4) {
            newErrors.gpa = "GPA must be between 0 and 4.0"
        }
        if (courses.trim() === "") {
            newErrors.courses = "At least one course is required"
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    useEffect(() => {
        if (success) {
            setTimeout(() => {
                setSuccess(false)
            }, 3000)
        }
    }, [success])


    function handleSubmit() {
        if (validateForm()) {
            let newStudent = {
                name: name,
                id: id,
                avatar: "/ananta.jpg",
                gpa: Number(gpa),
                major: major,
                courses: courses.split(",").map((course) => course.trim())
            }
            setStudents([...students, newStudent])
            setSuccess(true)
            setName("")
            setId("")
            setMajor("")
            setGpa("")
            setCourses("")
            setErrors({})
        }
    }

    return (
        <div>
            <h2>Add New Student</h2>

            {success && (
                <p style={{ color: "green" }}>
                    Student added successfully!
                </p>
            )}
            <form onSubmit={(e) => {
                e.preventDefault()
                handleSubmit()
            }}>
                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}

                <input
                    type="text"
                    placeholder="Student ID"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                />
                {errors.id && <p style={{ color: "red" }}>{errors.id}</p>}

                <input
                    type="text"
                    placeholder="Major"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                />
                {errors.major && <p style={{ color: "red" }}>{errors.major}</p>}

                <input
                    type="number"
                    placeholder="GPA"
                    value={gpa}
                    onChange={(e) => setGpa(e.target.value)}
                />
                {errors.gpa && <p style={{ color: "red" }}>{errors.gpa}</p>}

                <input
                    type="text"
                    placeholder="Courses (comma separated)"
                    value={courses}
                    onChange={(e) => setCourses(e.target.value)}
                />
                {errors.courses && <p style={{ color: "red" }}>{errors.courses}</p>}

                <button type="submit">Add Student</button>

            </form>
        </div>
    )
}
