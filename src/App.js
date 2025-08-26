import React from 'react';
import './App.css';
import DepartmentSelection from './components/DepartmentSelection';
import departments from './data/departments';

function App() {
  const handleSelect = (departmentId) => {
    console.log('Selected Department ID:', departmentId);
    // You can route to a new page or open a modal here.
  };

  return (
    <div className="App">
      <DepartmentSelection departments={departments} onSelect={handleSelect} />
    </div>
  );
}

export default App;
