import { useState, useMemo } from 'react';
import './styles/lab-styles.css';
import StudentForm from './components/StudentForm.jsx';
import StudentControls from './components/StudentControls.jsx';
import StudentList from './components/StudentList.jsx';

const initialStudents = [
  { id: 1, name: 'Ali', grade: 85 },
  { id: 2, name: 'Siti', grade: 72 },
  { id: 3, name: 'Rahim', grade: 55 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [filter, setFilter] = useState('all'); 
  const [search, setSearch] = useState('');
  const [sortDir, setSortDir] = useState('desc'); 

  function handleAddStudent(newStudent) {
    setStudents((prev) => [...prev, newStudent]);
  }

  function handleDeleteStudent(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  const visibleStudents = useMemo(() => {
    let result = [...students];

    result = result.filter((s) => {
      if (filter === 'pass') return s.grade >= 60;
      if (filter === 'fail') return s.grade < 60;
      return true;
    });

    const term = search.trim().toLowerCase();
    if (term) {
      result = result.filter((s) =>
        s.name.toLowerCase().includes(term)
      );
    }

    result.sort((a, b) => {
      if (sortDir === 'desc') {
        return b.grade - a.grade;
      } else {
        return a.grade - b.grade;
      }
    });

    return result;
  }, [students, filter, search, sortDir]);

  let emptyMessage = 'No students yet — use the form above.';
  if (students.length > 0 && visibleStudents.length === 0 && search.trim()) {
    emptyMessage = `No students match “${search.trim()}”`;
  }

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>

      <StudentForm
        onAdd={handleAddStudent}
        existingStudents={students}
      />

      <StudentControls
        filter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
        sortDir={sortDir}
        onSortToggle={() =>
          setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'))
        }
      />

      <StudentList
        students={visibleStudents}
        onDelete={handleDeleteStudent}
        emptyMessage={emptyMessage}
      />
    </div>
  );
}

export default App;
