import React, { useState } from 'react';
import axios from 'axios';

function AddStudent() {
  const [student, setStudent] = useState({
    name: '',
    email: '',
    course: '',
    age: ''
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post('http://localhost:8000/api/students', student)
      .then(() => {
        alert('Student Added!');
      })
      .catch(err => console.log(err));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Student</h2>

      <input name="name" placeholder="Name" onChange={handleChange} /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br />
      <input name="course" placeholder="Course" onChange={handleChange} /><br />
      <input name="age" placeholder="Age" onChange={handleChange} /><br />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddStudent;