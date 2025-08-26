import React, { useState } from 'react';
import { motion } from 'framer-motion'; // 👈 Import motion
import './DepartmentSelection.css';

function DepartmentSelection({ departments, onSelect }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDepartments = departments.filter((dept) =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="department-container">
      <h2>Departments in Apollo Hospital</h2>
      <p className="subheading">Choose a department to explore services</p>

      <input
        type="text"
        placeholder="Search departments..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />

      {filteredDepartments.length === 0 ? (
        <p className="no-results">🚫 No departments found for "{searchTerm}"</p>
      ) : (
        <div className="department-grid">
          {filteredDepartments.map((dept) => (
            <motion.div
              key={dept.id}
              className="department-card"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="department-icon">{dept.icon}</div>
              <h3>{dept.name}</h3>
              <p>{dept.description}</p>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelect(dept.id)}
              >
                {dept.action}
              </motion.button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DepartmentSelection;
