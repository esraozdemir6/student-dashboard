import { useState } from 'react';

function StudentForm({ onAdd, existingStudents }) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedName = name.trim();
    const gradeNum = Number(grade);

    if (!trimmedName) {
      setError('Name is required.');
      return;
    }

    if (Number.isNaN(gradeNum) || gradeNum < 0 || gradeNum > 100) {
      setError('Grade must be between 0 and 100.');
      return;
    }

    const exists = existingStudents.some(
      (s) => s.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (exists) {
      setError('A student with this name already exists.');
      return;
    }

    // success
    onAdd({
      id: Date.now(),
      name: trimmedName,
      grade: gradeNum,
    });

    setName('');
    setGrade('');
    setError('');
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="input input-grade"
        placeholder="Grade"
        type="number"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button className="btn" type="submit">
        Add
      </button>
      {error ? <span className="form-error">{error}</span> : null}
    </form>
  );
}

export default StudentForm;