import StudentItem from './StudentItem.jsx';

function StudentList({ students, onDelete, emptyMessage }) {
  if (students.length === 0) {
    return <p className="no-data">{emptyMessage}</p>;
  }

  return (
    <ul className="student-list">
      {students.map((student) => (
        <StudentItem
          key={student.id}
          student={student}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default StudentList;