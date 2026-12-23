function StudentCard({ student }) {
  const initials = student.name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <article className="student-card">
      <div className="student-avatar">
        {initials}
      </div>

      <div className="student-details">
        <h3>{student.name}</h3>

        <p className="student-email">
          {student.email}
        </p>

        <span className="student-course">
          {student.course}
        </span>

        <p className="student-id">
          ID: {student.id}
        </p>
      </div>
    </article>
  );
}

export default StudentCard;