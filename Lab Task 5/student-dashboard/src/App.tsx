
import StudentCard from "./components/StudentCard"
import StatBadge from "./components/StatBadge"
import DashboardHeader from "./components/DashboardHeader"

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
  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Manage Your Academic Journey"
      />

      <div style={{ display: "flex", gap: "10px" }}>
        <StatBadge label="Total Credits" value={148} />
        <StatBadge label="Average GPA" value={3.95} />
      </div>

      <StudentCard
        name={stu1.name}
        id={stu1.id}
        avatar={stu1.avatar}
        gpa={stu1.gpa}
        major={stu1.major}
        courses={stu1.courses} />
      <StudentCard
        name={stu2.name}
        id={stu2.id}
        avatar={stu2.avatar}
        gpa={stu2.gpa}
        major={stu2.major}
        courses={stu2.courses} />
      <StudentCard
        name={stu3.name}
        id={stu3.id}
        avatar={stu3.avatar}
        gpa={stu3.gpa}
        major={stu3.major}
        courses={stu3.courses} />
      <StudentCard
        name={stu4.name}
        id={stu4.id}
        avatar={stu4.avatar}
        gpa={stu4.gpa}
        major={stu4.major}
        courses={stu4.courses} />
    </>
  )
}
