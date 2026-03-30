import React from 'react';
import StudentList from './components/StudentList';
import AddStudent from './components/AddStudent';
import './App.css';

function App() {
  return (
    <div className="container">
      <h1>Student Management System</h1>
      <AddStudent />
      <StudentList />
    </div>
  );
}

export default App;