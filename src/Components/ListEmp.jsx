import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ListStudent() {
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState(false);
  const [message, setMessage] = useState('');

  // Delete a student
  function handleDelete(id) {
    axios.delete("http://localhost:3000/" + id).then((r) => {
      if (r.data.acknowledged && r.data.deletedCount === 1) {
        setMessage("Record Deleted");
      }
      setStatus(!status);
    });
  }

  // Toggle active status
  function handleStatus(id, x) {
    axios.patch("http://localhost:3000/status/" + id, { active: x }).then(() => {
      setStatus(!status);
    });
  }

  // Fetch students
  useEffect(() => {
    axios.get("http://localhost:3000/")
      .then((r) => {
        if (Array.isArray(r.data)) {
          setStudents(r.data);
        } else {
          setStudents([]);
        }
      })
      .catch(() => setStudents([]));
  }, [status]);

  return (
    <>
      <div className='text-bg-primary p-4'>
        <h2>Students</h2>
        <hr />
      </div>
      <div className='container mt-3'>
        <div className='text-end mb-3'>
          <Link to='/create' className="btn btn-sm btn-success">Add New Student</Link>
        </div>
        <div className='text-success mb-3'>{message}</div>
        <table className='table table-bordered'>
          <thead>
            <tr>
              <th>Name</th>
              <th>Date of Joining</th>
              <th>Salary</th>
              <th>Department</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {
              students.map((s) => {
                const formattedDate = new Date(s.doj).toLocaleDateString();
                return (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>{formattedDate}</td>
                    <td>{s.salary}</td>
                    <td>{s.dept}</td>
                    <td>{s.email}</td>
                    <td>{s.phone}</td>
                    <td>
                      <Link to={'view/' + s._id} className='btn btn-success btn-sm m-1'>View</Link>
                      <Link to={'update/' + s._id} className='btn btn-danger btn-sm m-1'>Update</Link>
                      <button className='btn btn-warning btn-sm m-1' onClick={() => handleDelete(s._id)}>Delete</button>
                    </td>
                    <td>
                      {s.active
                        ? <button className='btn btn-secondary btn-sm' onClick={() => handleStatus(s._id, false)}>Inactive</button>
                        : <button className='btn btn-primary btn-sm' onClick={() => handleStatus(s._id, true)}>Active</button>
                      }
                    </td>
                  </tr>
                );
              })
            }
          </tbody>
        </table>
      </div>
    </>
  );
}
