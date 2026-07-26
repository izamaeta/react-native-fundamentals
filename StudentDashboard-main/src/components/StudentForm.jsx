function StudentForm() {
  return (
    <form className="student-form">
      <input className="input" type="text" />
      <input className="input input-grade" type="number" />
      <button className="btn" type="submit">Add Student</button>
    </form>
  );
}

export default StudentForm;
