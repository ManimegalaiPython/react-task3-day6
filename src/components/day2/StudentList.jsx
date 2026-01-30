import React from "react";

function StudentList() {
  const students = ["Anu", "Ravi", "Kumar", "Meena"];

  return (
    <>
      <h2>Task 18: Student List</h2>
      <ul>
        {students.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>
    </>
  );
}

export default StudentList;
