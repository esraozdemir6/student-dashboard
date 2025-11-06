function StudentItem({ student, onDelete }) {
  const passed = student.grade >= 60;
  const itemClass = `student-item ${passed ? 'student-pass' : 'student-fail'}`;

  return (
    <li className={itemClass}>
      <span className="student-name">{student.name}</span>
      <span>
        <span className="student-grade">{student.grade}</span>
        <span className="student-status">
          {passed ? 'Pass' : 'Fail'}
        </span>
      </span>
      <button
        className="delete-btn"
        type="button"
        onClick={() => onDelete(student.id)}
      >
        Delete
      </button>
    </li>
  );
}

export default StudentItem;